# ניר חוגג 60! — משחק הממים המשפחתי

React, Vite, Socket.IO and Express. A single Node.js server, no external database or host access key. Hebrew-first RTL interface.

## הפעלה מקומית
Node.js 22 ומעלה. בתוך תיקיית הפרויקט:

```sh
npm install
npm run build
npm start
```

פתחו http://localhost:3000. הזינו שם ובחרו פתיחת משחק חדש. אפשר לבדוק את המשחק עם שני חלונות דפדפן ושמות שונים.

## הכנת התמונות — פעם אחת
1. פתחו משחק חדש במכשיר של מארגן המשחק.
2. לחצו **ייבוא חבילת התמונות** ובחרו `nir60-personal-photo-pack.json` (קובץ נפרד הכולל את עשר התמונות של ניר). לחלופין, לחצו **הוספת תמונות** כדי לבחור קבצים מהמכשיר.
3. כל תמונה חדשה תיפתח להגדרה. בחרו 1–4 כיתובים. בחרו כיתוב ולחצו על מיקומו בתמונה, או הזיזו את המחוונים. התצוגה משתמשת באותו מנגנון ציור כמו המשחק.
4. לחצו **שמירה והמשך**. ההגדרה נשמרת בספריית התמונות המקומית לפני שליחת התמונה לחדר. התמונה הבאה תיפתח אוטומטית. אם ההעלאה נכשלה, תוכלו להוסיף את התמונה השמורה שוב בלי להגדיר אותה מחדש.
5. במשחק הבא באותו דפדפן ובאותה כתובת אתר, לחצו **הוספת תמונות שמורות למשחק**. אין צורך לייבא או להגדיר מחדש. תמונה זהה מזוהה לפי תוכן התמונה המעובד; עיבוד שונה של אותו צילום עשוי להיחשב תמונה חדשה.
6. אפשר לשנות הגדרות בכל עת בחדר ההמתנה דרך עריכה, או דרך ספריית התמונות. בחרו **גיבוי הספרייה לקובץ** כדי להעביר הגדרות למכשיר אחר או לשחזר אותן אחרי מחיקת נתוני הדפדפן.
7. הזמינו משתתפים דרך קישור ההזמנה. שלושה סיבובים כברירת מחדל, עם מונה סיבוב 1/3 וכו׳. לפחות שני משתתפים ותמונה אחת דרושים להתחלה.

## פריסה חינמית ב-Render
Upload only this source project to your GitHub repository, not the private JSON photo pack or any exported backups. Create a Render Web Service connected to the repo. Use free plan, build command `npm install --include=dev && npm run build`, start `npm start`, health check `/health`. The included render.yaml is also usable for a new Blueprint. For an existing Render service, update that service rather than creating a second one. Remove any previous HOST_ACCESS_KEY environment variable; it is no longer used. Use the HTTPS address from Render, then import photos once on that address. Localhost and Render have separate browser storage.

## פרטיות ומגבלות
The local library uses IndexedDB (same browser profile and site origin; requires HTTPS or localhost for image hashing). It is not shared with other participants and may be removed by clearing site data, private browsing, or browser eviction. Keep an exported backup privately. Room creation does not ask for a host password. Only the room host can upload and edit; room members can see their assigned images and save memes. The personal pack is not served publicly. Do not commit it to GitHub. Room state is in memory and is lost when the server restarts; the local library is separate. This is designed for a small private event, not a hardened public platform. 

## Tests
`npm test`: 13 automated game, permission, duplicate-upload and canvas-position tests. JSX syntax checked. Full dependency installation/build, browser storage integration and end-to-end multiplayer deployment were not verified in the authoring environment.

## Birthday illustrations
14 selected original AI-generated PNG stickers are bundled unchanged in `src/assets`. The original purple-and-gold running sticker was retained exactly, including its existing wording and earbuds. The rejected souk, collage and new photo-style running images are not included. Contextual stickers, playful fictional logos and jokes appear on every game phase; the decorative images rotate on relaxed screens and change by round or vote in active play. The images are public site assets, including illustrated family likenesses: only deploy with their permission. The separate real photo pack stays private and is imported by the host. No runtime AI service is needed.

### Animated birthday surprises
Five local SVG character scenes use cropped faces from the existing approved stickers and articulated illustrated bodies. The original stickers remain unchanged. A scene starts after 7–13 seconds, then another after a random 20–40-second gap following its end. The bread timer is decorative and unrelated to round timers. No text in the moving scenes except the oven timer. The bottom-left animation toggle remembers its setting; reduced-motion preference and hidden tabs pause the effects. No additional dependencies or server changes.
