# Gourmet — Premium elektron restoran menyusi

Premium, sotiladigan elektron restoran menyusi. 3 tilda (o'zbek, rus, ingliz) to'liq tarjima, chiroyli kartochka dizayni, cooking animatsiyasi va Uzum Tezkor yetkazib berish integratsiyasi.

## Imkoniyatlar

- 3 tilda interfeys (O'zbek, Русский, English)
- Premium dizayn bilan kartochkali menyu
- Kategoriyalar bo'yicha taomlar
- Modal oynada taom tafsilotlari
- "Tayyorlanmoqda" cooking animatsiyasi (bug', uchqun, taymer)
- Zarrachalar portlash effekti
- Uzum Tezkor orqali buyurtma berish
- Mobil uchun moslashuvchan dizayn
- Splash screen

## Ishga tushirish

Hech qanday dependency kerak emas. Faqat `index.html` ni brauzerda oching:

```
start index.html
```

Yoki server bilan:

```bash
python -m http.server 8000
```

## Tuzilma

```
mm/
├── index.html          # Asosiy sahifa
├── css/
│   └── style.css       # Barcha stillar
├── js/
│   ├── data.js         # Menyu ma'lumotlari va tarjimalar
│   └── app.js          # App logikasi
├── assets/             # Aktivlar (bo'sh)
├── .gitignore
└── README.md
```

## Sozlash

1. `js/data.js` — menyu taomlari, narxlar, tarjimalar
2. `index.html` — restoran nomi, telefon, manzil, Uzum Tezkor linki
3. `css/style.css` — ranglar va dizayn sozlamalari (`:root` o'zgaruvchilari)

## Litsenziya

MIT
