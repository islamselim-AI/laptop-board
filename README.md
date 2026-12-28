# بورد اللابتوبات

**لوحة أسعار اللابتوبات في مصر والسعودية والإمارات: وركستشن وأعمال وجيمنج، بأسعار البائعين وتاريخ الفحص ولينك كل إعلان.**

Laptop price board for Egypt, Saudi Arabia and the UAE: workstations, business and gaming machines, with seller prices, the date each price was checked, and a link to every listing.

## الرابط الحي / Live site

https://islamselim-ai.github.io/laptop-board/

## شكل المجلدات / Folder structure

```
├── css/
│   ├── laptops.css
│   └── styles.css
├── images/
│   ├── apple-touch-icon.png
│   ├── favicon.ico
│   └── favicon.svg
├── js/
│   ├── app.js
│   └── data.js
└── index.html
```

## قاعدة إضافة أي ملف جديد / Where a new file goes

| النوع / Type | المكان / Folder |
|---|---|
| الصفحة الرئيسية / Main page | `index.html` في جذر المستودع — لازم يفضل في الجذر عشان GitHub Pages يفتحه |
| صفحات HTML تانية / Other HTML pages | `html/` |
| ملفات التنسيق / Stylesheets | `css/` |
| ملفات JavaScript | `js/` (مكتبات خارجية في `js/vendor/`) |
| صور / Images | `images/` |
| فيديو / Videos | `videos/` |
| ملفات PDF ومستندات / Documents | `docs/` |
| خطوط / Fonts | `fonts/` |

> كل ملف جديد لازم يتحط في مجلده، وكل رابط في الصفحات يشاور على المسار الجديد.

> Every new file goes in its folder, and every reference in the pages must point at the new path.


## ملاحظات / Notes

الأسعار والبيانات في `js/data.js` — أي إضافة جديدة تتحط فيه بنفس الشكل.
