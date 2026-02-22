# Deployment Guide for Render

Ji haan, aap is project ko **Render** par deploy kar sakte hain. Render par PHP + MySQL chalane ke liye aapko ye steps follow karne honge:

## 1. Preparation
Maine aapke project mein 2 important files add kar di hain:
- **`Dockerfile`**: Ye Render ko batayega ki PHP environment kaise set up karna hai.
- **`composer.json`**: Ye cloud platforms ke liye PHP detection mein help karta hai.
- **`config/db.php`**: Isko maine update kar diya hai taaki ye environment variables use kare.

## 2. MySQL Database
Render ke paas free MySQL nahi hota (PostgreSQL hota hai). Isliye aapko MySQL ke liye ek external provider choose karna hoga:
- **Aiven.io** (Free MySQL)
- **Clever Cloud** (Free MySQL)
- **Tidbcloud.com** (Free MySQL)

Database banne ke baad aapko `hostname`, `database name`, `username`, aur `pass` mil jayega.

## 3. Render Deployment Steps
1. Apne code ko **GitHub** par push karein.
2. Render.com par login karein.
3. **New +** -> **Web Service** par click karein.
4. Apna GitHub Repo select karein.
5. **Runtime** mein `Docker` select karein (kyunki maine Dockerfile di hai).
6. **Environment Variables** section mein ye values add karein:
   - `DB_HOST`: (Aapke database ka host)
   - `DB_NAME`: `hospital_db`
   - `DB_USER`: (Aapke database ka username)
   - `DB_PASS`: (Aapke database ka password)

## 4. Database Import
Deployment ke baad, aapko apne external database (Aiven/Clever Cloud) mein `database.sql` ko import karna hoga (PHPMyAdmin ya kisi SQL client se).

---

**Note**: Agar aapko Render thoda mushkil lag raha hai, toh aap **InfinityFree** ya **000webhost** try kar sakte hain, wahan PHP + MySQL ka setup bahut simple hota hai.
