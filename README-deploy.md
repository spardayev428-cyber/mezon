# Mezon — bepul serverga joylash

Ilova bitta fayldan iborat: `index.html`. Unga server kodi yoki ma'lumotlar bazasi kerak emas.
U kompyuterda brauzerda ham, Telegram ichida (Mini App) ham ishlaydi.

## 1-qadam. GitHub Pages'ga yuklash (bepul)

1. github.com saytida hisobingizga kiring.
2. O'ng yuqoridagi **+** → **New repository** ni bosing. Nomi: `mezon`. **Public** ni tanlang → **Create repository**.
3. Ochilgan sahifada **uploading an existing file** havolasini bosing va `index.html` faylini tashlang → **Commit changes**.
4. Repozitoriyada **Settings** → chapda **Pages** ni oching.
5. **Source**: `Deploy from a branch`, **Branch**: `main`, papka: `/ (root)` → **Save**.
6. 1–2 daqiqadan keyin sahifa tepasida manzil chiqadi:
   `https://SIZNING-LOGIN.github.io/mezon/`
   Shu manzilni kompyuterda oching — sayt ishlaydi.

## 2-qadam. Telegram botga ulash (kod yozmasdan)

1. Telegramda **@BotFather** ga yozing → `/newbot` → bot nomi va username kiriting (masalan, `mezon_uz_bot`).
2. Keyin `/mybots` → botingizni tanlang → **Bot Settings** → **Menu Button** → **Configure menu button**.
3. 1-qadamdagi manzilni yuboring, tugma nomini yozing: `Mezon`.
4. Tayyor. Botni ochganingizda pastda **Mezon** tugmasi chiqadi va ilova Telegram ichida ochiladi.

Ixtiyoriy: `/newapp` buyrug'i bilan xuddi shu manzilni ulab, `t.me/botingiz/app` ko'rinishidagi to'g'ridan-to'g'ri havola olish mumkin.

## Yangilash

`index.html` ni o'zgartirsangiz, GitHub'dagi faylni yangisi bilan almashtiring (**Add file** → **Upload files**). 1–2 daqiqada sayt va Telegramdagi ilova yangilanadi.


## Ustozlar ovozi (audio papka)

Ilova har bir slayd uchun avval `audio/` papkasidan ovozli faylni qidiradi. Fayl bo'lsa, ustoz o'sha ovoz bilan gapiradi; bo'lmasa, subtitr bilan tushuntiradi.

1. `tools/ovoz-matnlari.json` faylida har bir jumla uchun fayl nomi va o'qiladigan matn bor (66 ta).
2. Eng oson yo'l: `python tools/ovoz_yarat.py` — hammasini avtomatik yaratadi. Yoki har bir matnni boshqa xizmatda (masalan, voicelab.uz) ovozga aylantirib, MP3 qilib aynan ko'rsatilgan nom bilan saqlang, masalan: `foizlar-0-0-1.mp3`.
3. GitHub'dagi repozitoriyada `audio` nomli papka oching va barcha MP3 fayllarni shu papkaga yuklang (Add file → Upload files, fayl nomi oldiga `audio/` yozing).
4. 1–2 daqiqadan keyin ilovada ustozlar ovoz bilan gapira boshlaydi.

Barcha ustozlar uchun bitta ovoz ishlatsangiz ham bo'ladi; har bir fanga alohida ovoz tanlasangiz, yanada jonli chiqadi.

## Hozircha nima ishlaydi

- Ro'yxatdan o'tish va sozlash, bosh sahifa, kutilgan ball
- Darslar: Foizlar, Logarifmlar, Kinematika (slayd → hayotda → 3 misol → test)
- Mavzu testlari va har bir xato bo'yicha qadam-baqadam tushuntirish
- Test simulyatori (19 savol, 25 daqiqa) va xatolar tahlili
- Natijalar, haftalik reyting (namuna ishtirokchilar bilan), profil, Pro tarif sahifasi
- Natijalar shu qurilmaning brauzerida saqlanadi. Ilovani ochish uchun internet kerak (oflayn rejim hali yo'q)

## Keyingi bosqichda (server kerak bo'ladi)

- AI bilan erkin savol-javob, haqiqiy liga reytingi, ota-onaga hisobot, Click/Payme to'lovi
- Bular uchun ham bepul variantlar bor; tayyor bo'lganda alohida ko'rsatiladi.
