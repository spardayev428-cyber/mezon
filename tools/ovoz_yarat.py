"""Mezon ustozlari uchun ovoz fayllarini yaratadi (tekin, Microsoft Edge neyron ovozi).

Ishlatish:
  1) node tools/ovoz_matnlari_yangila.js     — darslardagi matnlarni yig'adi
  2) python tools/ovoz_yarat.py              — yo'q fayllarni yaratadi (borlarini o'tkazib yuboradi)
     python tools/ovoz_yarat.py --force      — hammasini qaytadan
     python tools/ovoz_yarat.py --only mol-  — faqat nomida "mol-" bor fayllar

Har bir ustozning o'z ovozi bor (tezlik va ohang farqi bilan). O'zbekcha neyron ovoz faqat ikkita:
Sardor (erkak) va Madina (ayol). Ingliz tili darsida inglizcha so'zlar ingliz ovozida o'qiladi
(buning uchun ffmpeg kerak — bo'laklarni bitta faylga ulaydi).
Yanada jonli ovoz kerak bo'lsa: tools/ovoz_gemini.py (Google AI Studio kaliti bilan).
"""
import asyncio, json, os, re, argparse, subprocess, tempfile, shutil, edge_tts

# fan → (ovoz, tezlik, ohang) — har bir ustoz o'zgacha eshitilsin
VOICE = {
    "m": ("uz-UZ-SardorNeural", "-4%", "+0Hz"),   # Akmal ustoz
    "f": ("uz-UZ-SardorNeural", "+0%", "+5Hz"),   # Timur ustoz — yoshroq, tezroq
    "t": ("uz-UZ-SardorNeural", "-10%", "-7Hz"),  # Bobur ustoz — keksaroq, salmoqli
    "k": ("uz-UZ-SardorNeural", "-3%", "-2Hz"),   # Sardor ustoz
    "o": ("uz-UZ-MadinaNeural", "-6%", "+0Hz"),   # Nodira ustoz
    "i": ("uz-UZ-MadinaNeural", "-3%", "+5Hz"),   # Malika ustoz
    "b": ("uz-UZ-MadinaNeural", "-6%", "-4Hz"),   # Dilfuza ustoz
}
EN_VOICE = ("en-US-JennyNeural", "-12%", "+0Hz")
# Ingliz tili darslarida shu so'zlar ingliz ovozida o'qiladi
EN_WORDS = set("""i you he she it we they my your his her our their the a an present simple continuous past perfect
play plays football every day evening usually always often never sometimes sun rises in on at east west brother sister
watch watches tv like likes coffee tea live lives tashkent do does doesn't don't not is am are was were go goes work works
school book books read reads study studies english""".split())

ap = argparse.ArgumentParser()
ap.add_argument("--only", default="", help="faqat nomida shu matn bor fayllar")
ap.add_argument("--force", action="store_true", help="bor fayllarni ham qaytadan yaratish")
a = ap.parse_args()
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = json.load(open(os.path.join(root, "tools", "ovoz-matnlari.json"), encoding="utf-8"))
FF = shutil.which("ffmpeg")

def parts(text, s):
    """Matnni o'zbekcha va inglizcha bo'laklarga ajratadi (faqat ingliz tili darsida)."""
    if s != "i" or not FF:
        return [("uz", text)]
    toks = re.findall(r"[A-Za-z']+|[^A-Za-z']+", text)
    out = []
    for tk in toks:
        lang = "en" if tk.lower() in EN_WORDS else ("uz" if re.search(r"[A-Za-z]", tk) else None)
        if lang is None:  # bo'shliq va tinish belgisi — oldingi bo'lakka qo'shiladi
            if out: out[-1][1].append(tk)
            else: out.append(["uz", [tk]])
            continue
        if out and out[-1][0] == lang: out[-1][1].append(tk)
        else: out.append([lang, [tk]])
    res = []
    for lang, ts in out:
        t = "".join(ts).strip(" ,—-")
        if re.search(r"[A-Za-z0-9]", t): res.append((lang, t))
    return res or [("uz", text)]

async def say(text, v, out):
    for t in range(3):
        try:
            await edge_tts.Communicate(text, v[0], rate=v[1], pitch=v[2]).save(out); return True
        except Exception as e:
            print("  qayta urinish:", e); await asyncio.sleep(2)
    return False

async def main():
    made = skip = fail = 0
    for i, it in enumerate(items, 1):
        if a.only and a.only not in it["file"]: continue
        out = os.path.join(root, it["file"]); os.makedirs(os.path.dirname(out), exist_ok=True)
        if os.path.exists(out) and not a.force: skip += 1; continue
        v = VOICE.get(it.get("s", "m"), VOICE["m"])
        ps = parts(it["text"], it.get("s"))
        ok = True
        if len(ps) == 1:
            ok = await say(ps[0][1], EN_VOICE if ps[0][0] == "en" else v, out)
        else:
            tmp = tempfile.mkdtemp()
            files = []
            for k, (lang, t) in enumerate(ps):
                f = os.path.join(tmp, f"{k}.mp3")
                if not await say(t, EN_VOICE if lang == "en" else v, f): ok = False; break
                files.append(f)
            if ok:
                lst = os.path.join(tmp, "list.txt")
                open(lst, "w", encoding="utf-8").write("".join(f"file '{f}'\n" for f in files))
                r = subprocess.run([FF, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "libmp3lame", "-b:a", "64k", "-ar", "24000", "-ac", "1", out])
                ok = r.returncode == 0
            shutil.rmtree(tmp, ignore_errors=True)
        if ok: made += 1; print(f"{i}/{len(items)}  {it['file']}")
        else: fail += 1; print(f"XATO  {it['file']}")
    print(f"Tayyor: yangi {made}, bor edi {skip}, xato {fail}. audio/ papkasini index.html bilan birga yuklang.")

asyncio.run(main())
