# Mezon

O'zbek tilidagi o'quv ilovasi: darslar, testlar va har bir xatoni qadam-baqadam tushuntirish.
Maqsad: o'quv markazidagi sifat va tartibni arzon narxda berish.

**Sinab ko'rish:** https://spardayev428-cyber.github.io/mezon/

> Holati: **erta prototip**. Ko'p qismlari hali sinov bosqichida.

## Nega
O'zbekistonda repetitor bilan o'qish oyiga taxminan 400–500 ming so'm turadi. Ko'p darslarda esa mavzu hayotda qayerda ishlatilishi tushuntirilmaydi. Men bu muammoga o'zim duch kelganman.

## Hozir nima ishlaydi
- Fanlar bo'yicha darslar: matematika, fizika, kimyo, biologiya, ona tili, tarix, ingliz tili (slayd → hayotda → misollar → test)
- Mavzu testlari va har bir xato bo'yicha qadam-baqadam tushuntirish
- Vaqtli test simulyatori va natijalar tahlili
- Ayrim darslarda ustoz ovozi (edge-tts bilan yaratilgan)
- Brauzerda va Telegram Mini App sifatida ochiladi; natijalar qurilmaning o'zida saqlanadi

## Hali yo'q
- To'lov (Click/Payme), haqiqiy reyting va referal tizimi
- AI bilan erkin savol-javob
- Oflayn rejim

## Tuzilma
- `index.html` — butun ilova (vanilla JS)
- `darslar/`, `test/` — dars va test ma'lumotlari
- `audio/` — ustoz ovozlari
- `tools/` — ovoz yaratish skriptlari

## Ishga tushirish
`index.html` ni brauzerda oching yoki papkada `python -m http.server` bilan ishga tushiring.

Muallif: Samandar. Loyiha davom etmoqda — fikr va takliflar uchun issue oching.
