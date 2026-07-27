# مستر بلس — صفحة الهبوط التسويقية

مجلد `www/` هو الـ landing page العامة للمنظومة (بيع الاشتراكات للمدرسين).

## التشغيل محلياً

افتح `index.html` مباشرة، أو من جذر المشروع:

```bash
npx --yes serve www -p 5500
```

ثم افتح `http://localhost:5500`.

## النشر على Firebase Hosting

1. اربط الـ target مرة واحدة (استبدل `HOSTING_SITE_ID` بمعرّف الموقع في Firebase Console، مثلاً `mister-plus-www`):

```bash
firebase target:apply hosting www HOSTING_SITE_ID
```

2. انشر:

```bash
firebase deploy --only hosting:www
```

يُفضّل ربط الدومين `www.mister-plus.com` أو الجذر `mister-plus.com` بهذا الـ target.
