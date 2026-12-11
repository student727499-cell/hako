# Hako

Hako — Mac, Android va iPhone uchun fayl qutisi. Sayt: **https://student727499-cell.github.io/hako/**

Faylni sudrab turib sichqonchani silkitsangiz, kursor ostida quti chiqadi: narsalarni tashlab qoʻyasiz, kerakli joyga
borasiz va olib ketasiz. Androidda quti ekran chetida kutib turadi, iPhone’da «Ulashish → Hako» orqali ishlaydi.

- `index.html` — ilova haqida, yuklab olish va oʻrnatish yoʻriqnomasi (oʻzbek, rus, ingliz tillarida).
- `download/` — ilovalar: `Hako-mac.zip` (Mac), `Hako.apk` (Android), `Hako.ipa` (iPhone va iPad).
  SHA‑256 yigʻindilari `download/SHA256SUMS.txt`’da va saytning oʻzida.
- `altstore.json` — AltStore manbasi: iPhone’da AltStore → Sources → + → `https://student727499-cell.github.io/hako/altstore.json`.
  AltStore yangi versiyalarni shu yerdan oladi.
- `assets/release.json` — saytda koʻrinadigan versiyalar, fayl hajmlari va yigʻindilar.
- Sayt hech qanday tashqi skript, shrift, analitika yoki cookie ishlatmaydi. Ilovalarning oʻzi ham internetga chiqmaydi.

Xato topsangiz yoki taklifingiz boʻlsa: [Issues](https://github.com/student727499-cell/hako/issues).

## Yangi versiya chiqarish

1. Mac’da loyiha papkasidagi `release.command`’ni ikki marta bosing: u `build/release/` ichiga
   `Hako-mac.zip`, `Hako.ipa`, `Hako.apk`, `SHA256SUMS.txt` va `versions.txt`’ni yigʻadi.
2. Fayllarni `download/` ga qoʻying. iPhone uchun `Hako-<versiya>.ipa` nusxasini ham qoʻshing.
3. `assets/release.json`, `download/SHA256SUMS.txt` va `altstore.json`’ni yangilang: AltStore’da yangi versiya
   roʻyxatning **boshiga** yoziladi (`version`, `buildVersion`, `date`, `downloadURL`, `size`, `sha256`).

---

The website of Hako, a little drag-and-drop shelf for Mac, Android and iPhone. App downloads are in `download/`
with their SHA-256 sums, and `altstore.json` is the AltStore source for the iPhone app.
