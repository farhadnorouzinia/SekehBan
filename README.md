# وب‌سایت هوشمند سازه فراسیم (HSF)

وب‌سایت شرکتی هوشمند سازه فراسیم برای معرفی دو محصول:
1. **سیستم هوشمند روشنایی (HSF لایت)** - کنترل نور و صرفه‌جویی در مصرف برق
2. **دستگاه تشخیص سکه اصل (سکه بان)** - تشخیص سکه‌های اصل با روش غیرتماسی و بدون صدمه به سکه

## مشخصات فنی

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Font:** Vazirmatn (فارسی، RTL)
- **Animations:** Framer Motion
- **Icons:** Lucide React

## ساختار صفحات

| مسیر | توضیح |
|------|-------|
| `/` | صفحه اصلی |
| `/products` | لیست محصولات |
| `/smart-lighting` | معرفی سیستم هوشمند روشنایی |
| `/coin-detector` | معرفی دستگاه تشخیص سکه اصل سکه بان |
| `/contact` | تماس با ما |

## افزودن عکس محصولات

عکس‌ها را در پوشه `public/images` با نام‌های زیر قرار دهید:

- `smart-lighting.jpg` — عکس سیستم روشنایی هوشمند
- `coin-detector.jpg` — عکس دستگاه سکه بان

فرمت مجاز: jpg، jpeg، png یا webp. سایت به‌صورت خودکار عکس را در صفحه اصلی،
صفحه محصولات و صفحه هر محصول نشان می‌دهد و تا قبل از آپلود، جانگهدار
«عکس محصول به‌زودی اضافه می‌شود» نمایش داده می‌شود. جزئیات بیشتر در
`public/images/README.txt`.

## اجرای محلی

```bash
# نصب پکیج‌ها
npm install

# اجرای سرور توسعه
npm run dev
```

سپس مرورگر را روی [http://localhost:3000](http://localhost:3000) باز کنید.

## ساخت نسخه production

```bash
npm run build
npm start
```

## راهنمای آپلود به GitHub و Vercel

### مرحله 1: آپلود به GitHub

1. در [github.com](https://github.com) حساب بسازید (اگر ندارید)
2. روی **«New repository»** کلیک کنید
3. نام repository را وارد کنید (مثلاً `hsf-website`)
4. روی **«Create repository»** کلیک کنید

#### روش A: آپلود از طریق وب‌سایت GitHub (ساده‌ترین)

1. فایل ZIP این پروژه را استخراج کنید
2. در صفحه repository که ساختید، روی **«uploading an existing file»** کلیک کنید
3. تمام فایل‌ها و پوشه‌ها را drag & drop کنید
4. در پایین صفحه روی **«Commit changes»** کلیک کنید

#### روش B: استفاده از Git (پیشرفته‌تر)

```bash
# در پوشه پروژه
git init
git add .
git commit -m "Initial commit: HSF website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

### مرحله 2: Deploy روی Vercel (رایگان)

1. به [vercel.com](https://vercel.com) بروید
2. با حساب GitHub خود وارد شوید (Sign in with GitHub)
3. روی **«Add New...»** → **«Project»** کلیک کنید
4. repository خود را پیدا و **«Import»** کنید
5. تنظیمات به‌صورت خودکار تشخیص داده می‌شود (Framework Preset: Next.js)
6. روی **«Deploy»** کلیک کنید
7. پس از ۱-۲ دقیقه سایت شما با آدرسی مثل `hsf-website.vercel.app` آنلاین می‌شود

### مرحله 3 (اختیاری): اتصال دامنه اختصاصی

پس از deploy در Vercel:
1. در داشبورد Vercel روی پروژه کلیک کنید
2. به تب **«Settings»** → **«Domains»** بروید
3. دامنه خود را وارد کنید و تنظیمات DNS را طبق راهنما انجام دهید

## اطلاعات تماس شرکت

- **نام:** هوشمند سازه فراسیم (HSF)
- **تلفن:** ۰۲۱-۲۲۸۷۷۹۷۰
- **آدرس:** تهران، خیابان شریعتی، بالاتر از سیدخندان، خیابان خواجه عبدالله انصاری، پلاک ۱۷۴، بلوک ۲، واحد ۱۴
