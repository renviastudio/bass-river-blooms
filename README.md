# Bass River Blooms

صفحهٔ معرفی یک گل‌فروشی سیار در Cape Cod، ساخته‌شده با Tailwind CSS.

## ساختار

```
index.html              صفحهٔ سایت
src/input.css           منبع Tailwind (رنگ‌ها، فونت‌ها، انیمیشن)
assets/css/styles.css   خروجی ساخته‌شده؛ همین فایل در صفحه لینک شده
assets/js/main.js       منو، فرم‌ها و گالری
assets/images/          عکس‌ها
```

## اجرا

```bash
npm install
npm run dev
```

`npm run dev` استایل را می‌سازد و با هر تغییر دوباره تولید می‌کند. برای یک بار ساختن بدون watch:

```bash
npm run build
```

بعد `index.html` را در مرورگر باز کنید. استایل از قبل داخل `assets/css/styles.css` هست، پس بدون دستور build هم صفحه دیده می‌شود.

فرم تماس و خبرنامه فقط روی خود صفحه کار می‌کنند و ایمیلی ارسال نمی‌شود.
