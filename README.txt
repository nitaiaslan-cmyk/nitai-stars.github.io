NITAI STARS V2 — התקנה
1. העלו ל-GitHub את index.html, style.css, script.js והחליפו את הקבצים הישנים.
2. Commit changes. GitHub Pages יפרסם את העדכון.
3. האזור האישי דורש פרויקט Supabase נפרד: הריצו את supabase_setup.sql ב-SQL Editor.
4. ב-script.js החליפו YOUR_SUPABASE_URL ואת YOUR_SUPABASE_ANON_KEY בערכי הפרויקט (Publishable/anon key בלבד).
5. צרו חשבון מנהל ב-Supabase Auth, ואז הריצו את פקודת קידום החשבון למנהל שבסוף קובץ SQL עם כתובת המייל שלכם.
6. צרו חשבונות ליוצרים דרך Supabase Auth > Users > Invite user. משתמש חדש יקבל אוטומטית תפקיד creator.
7. הגדירו Site URL ו-Redirect URL לכתובת GitHub Pages שלכם.
אבטחה: לעולם אל תכניסו service_role key או סיסמת מנהל לקובצי האתר. אל תאפשרו הרשמה פתוחה אם אין בכך צורך. תפקיד admin מוגדר רק דרך SQL על ידי בעל הפרויקט. יש לבדוק הרשאות ופרטיות לפני הכנסת מידע אמיתי.
