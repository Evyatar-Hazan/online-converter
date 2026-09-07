# מעקב אישור Google AdSense

עודכן: 19 באוגוסט 2026

## תמונת מצב מאומתת

- סטטוס AdSense האחרון שנצפה: `נדרש טיפול`.
- הבעלות על `evyatarhazan.com` אומתה.
- הסיבה היחידה ש־Google הציגה היא `תוכן בעל ערך נמוך`.
- לא הוצגו URL בעייתי, כלל פנימי מדויק או אבחנה מפורטת יותר.
- לפי הממשק שנצפה, אי אפשר לבקש בדיקה נוספת לפני 24 באוגוסט 2026.
- לכן אין לייחס את הדחייה לפער מסוים בלי ראיה. כל פער פרויקטואלי במסמך מסומן בנפרד מהסיבה הרשמית.
- remediation commits `f9c16c7` ו־`512cd27` נמצאים ב־`origin/main`; GitHub Actions CI run `32170892848` עבר, ו־Cloudflare Pages production deployment `5bea41a7` פעיל על `512cd27`.

## מקרא סטטוסים

- `PASS` — אומת ישירות בקוד, ב־build או באתר החי.
- `FIXED` — היה פער מוכח ותוקן בקוד הנוכחי.
- `UNVERIFIED` — דורש נתוני חשבון, תנועה או ממשק Google שאין בריפו.
- `N/A` — לא חל על המימוש הנוכחי.
- `GOOGLE RESULT` — עובדה שהוצגה ישירות ב־AdSense.

## מטריצת הסיבות הרשמית והבדיקה בפרויקט

| תחום רשמי | עובדה מתוך תיעוד Google | בדיקת הפרויקט | סטטוס | פעולה או ראיה |
| --- | --- | --- | --- | --- |
| קוד מודעה | קוד חסר או לא שלם יכול למנוע בדיקת אתר | loader ושני slots קיימים בכל אחד מ־32 עמודי הכלים | PASS | `npm run adsense:readiness` |
| נגישות לסורק | URL שגוי, login, חסימת crawler, SSL או אתר לא זמין מונעים בדיקה | HTTPS, apex/www redirect, robots, sitemap ונתיבי כלים החזירו תגובה תקינה; Google crawlers קיבלו `200` | PASS | בדיקת HTTP חיה מ־18.08.2026 |
| מעט תוכן | מעט טקסט, template לא גמור או אתר בבנייה אינם מספיקים | 32 עמודי הכלים עוברים סף תוכן, FAQ, דוגמאות ומקטעי שימוש; 124 כלים פנימיים לא מפורסמים אוטומטית | PASS | gate סטטי וכלל public registry |
| ערך ייחודי | Google דורשת תוכן מקורי ורלוונטי עם ערך נוסף | לכל כלי ציבורי יש תוכן ייחודי ממופה; קיימים גם מקטעים משותפים | PASS עם סיכון מנוטר | חותמת ביקורת גלויה; תוכן template לבדו אינו מספיק לפרסום |
| תוכן משוכפל/מיוצר | העתקה, שכתוב או יצירה אוטומטית ללא ביקורת וערך נוסף אינם מותרים | אין פרסום אוטומטי לכל registry; מדיניות עריכה מתעדת בדיקה אנושית | FIXED | `/en/editorial/`, `/he/editorial/` |
| תוכן בקנה מידה לצורכי חיפוש | הרבה עמודים שנועדו בעיקר לדירוג, עם מעט ערך, נחשבים abuse | טקסט פומבי דיבר על search demand, authority ו־internal linking | FIXED | הניסוחים הוסרו; gate נכשל אם הם חוזרים |
| ניווט וחוויית משתמש | קישורים שבורים, redirect, login, popup או אתר לא גמור הם בעיה | build בודק קישורים פנימיים, canonical, hreflang ו־sitemap | PASS | `npm run seo:check` |
| מודעות במסכי ניווט | אסור להציב מודעות במסכים בלי תוכן, עם תוכן בעל ערך נמוך או המשמשים לניווט/התנהגות | הבית והקטגוריות היו ממומנטים למרות שתפקידם העיקרי ניווט וגילוי כלים | FIXED | מודעות הוסרו מ־16 עמודי בית/קטגוריה |
| מודעה ליד פעולות | מודעות אינן יכולות להיצמד לניווט, download או controls באופן שמעודד קליק שגוי | placement עליון הופיע ליד חיפוש/quick navigation; בכלי נשארו רק inline ו־bottom אחרי תוכן | FIXED | gate מאשר אפס מודעות בדפי ניווט ושתי מודעות בדף כלי |
| יותר מודעות מתוכן | אסור שיהיו יותר מודעות מתוכן publisher; ניווט ו־footer אינם תוכן | בכל עמוד כלי יש שתי מודעות בלבד אחרי תוכן משמעותי | PASS | סף תוכן + ספירת slots |
| תוכן אסור | תוכן מסוכן, מטעה, מיני, מפר זכויות או illegal מפר Publisher Policies | לא זוהה תוכן כזה בדפי הכלים שנבדקו; Policy Center נבדק ב־19.08.2026 | PASS | Policy Center מציג `אין בעיות כרגע` |
| fake functionality | אתר שמבטיח פעולה שאינה עובדת מפר Search spam policies | בדיקות יחידה ו־E2E מפעילות ממירים מייצגים; נתיבי backlog אינם נבנים | PASS | Vitest, Playwright, readiness gate |
| שפה נתמכת | תוכן בשפה שאינה נתמכת עלול להיפסל | אנגלית ועברית מופיעות ברשימת השפות הנתמכות של AdSense | PASS | תיעוד Google |
| מדיניות פרטיות | נדרשת מדיניות שמסבירה cookies, web beacons, IP ושימוש צד שלישי | לא היה עמוד פרטיות בדומיין הממיר; `/en/privacy/` החזיר `404` | FIXED | נוספו עמודי פרטיות מלאים בעברית ובאנגלית וקישור קבוע ב־footer |
| זהות ואחריות | תוכן people-first צריך להבהיר מי יצר אותו ומה תהליך הבדיקה | לא היו עמודי אודות, עריכה או יצירת קשר בדומיין הממיר | FIXED | נוספו שמונה עמודי מידע בשתי שפות |
| תנועה | מקורות תנועה מסוימים או תנועה לא תקינה עלולים לפגוע בזכאות | אין נתוני Acquisition או Invalid Traffic בריפו | UNVERIFIED | לבדוק בדוחות Google/Cloudflare לפני הגשה |
| Policy Center | הפרה ברמת החשבון או URL יכולה לחסום אישור | נבדק בחשבון המחובר ב־19.08.2026 | PASS | `אין בעיות כרגע` |
| Consent/CMP | ב־EEA, בריטניה ושווייץ נדרש CMP מאושר עבור מודעות מותאמות | Privacy & messaging נבדק בחשבון ב־19.08.2026 ומציג `1 הודעות פעילות` באזור התקנות באירופה | PASS | לשמר readback לפני ההגשה בפועל |
| יחס מודעות אוטומטיות | Auto ads עלולים ליצור placement שלא מופיע ב־HTML המקורי | אין ראיה מה־repo אם Auto ads מופעלים בחשבון | UNVERIFIED | לבדוק AdSense > Ads > By site; להשאיר כבוי עד אישור placement |

## מטריצת 30+ סיבות דחייה אפשריות לפי Google

הטבלה הזו אינה טוענת ש־Google אישרה כל אחת מהסיבות האלה אצלנו. העובדה המאומתת היחידה מ־AdSense היא `תוכן בעל ערך נמוך`. המטרה כאן היא למנוע חזרה על אותה טעות: לפני ההגשה הבאה עוברים על כל וקטור דחייה רשמי, מסמנים מה תוקן, מה עבר, ומה עדיין דורש בדיקת חשבון.

| # | וקטור דחייה רשמי | מקור עובדתי | מצב אצלנו | החלטה לפני הגשה |
| --- | --- | --- | --- | --- |
| 1 | מעט מדי טקסט בעמודים | AdSense account wasn't approved: insufficient content | PASS | `adsense:readiness` מאמת ספי תוכן בעמודי כלי. |
| 2 | אתר בבנייה או לא מושלם | AdSense account wasn't approved; Complete setup | PASS | ה־site static build ו־production smoke עוברים. |
| 3 | עמודי template בלבד | AdSense account wasn't approved | FIXED | נוספו About/Editorial/Privacy/Contact, footer וקופי ייעודי. |
| 4 | עמודי בדיקה ריקים עם קוד מודעה בלבד | AdSense account wasn't approved | PASS | אין test pages ממונטזים ב־sitemap. |
| 5 | אין מספיק תוכן מקורי ועשיר | AdSense content quality issues | RISK MONITORED | כלי reviewed עוברים gate; Google עדיין דחתה כ־low value. |
| 6 | עמודים auto-generated עם מעט ערך | AdSense quality issues; Publisher inventory value | FIXED | public surface מוגבל ל־32 כלי reviewed בלבד. |
| 7 | תוכן affiliate בלי ערך נוסף | AdSense content quality issues | N/A | אין affiliate content בפרויקט. |
| 8 | תוכן מועתק מאתרים אחרים | Replicated content policy | PASS | לא נמצאה העתקה; נדרש לשמר ביקורת עריכה. |
| 9 | תוכן משוכתב קלות ממקור אחר | Replicated content policy | PASS | אין ראיה כזו בריפו; להמשיך לא לפרסם קופי גנרי. |
| 10 | embedding/framing בלי ערך משמעותי | Replicated content policy | PASS | אין iframes של תוכן צד שלישי בכלי reviewed. |
| 11 | ניווט לא ברור | AdSense site navigation issues | PASS | footer, category hubs, breadcrumbs וקישורים פנימיים נבדקים. |
| 12 | redirects שמקשים על ביקורת | AdSense site navigation issues | PASS | canonical production routes מחזירים 200/404 צפוי. |
| 13 | עמודים מאחורי login/restricted access | AdSense site navigation issues | PASS | public pages אינם דורשים login. |
| 14 | קישורים שבורים | AdSense site navigation issues | PASS | `seo:check` בודק internal links ב־dist. |
| 15 | popups מוגזמים | AdSense site navigation issues | PASS | אין popup flow בפרויקט הסטטי. |
| 16 | עמודים שלא הושקו או לא נטענים | AdSense site navigation issues | PASS | `smoke:prod` עובר על production. |
| 17 | traffic מ־paid-to-click | AdSense traffic source issues | UNVERIFIED | דורש בדיקת Acquisition/traffic בחשבון. |
| 18 | traffic מאימיילים לא רצויים | AdSense traffic source issues | UNVERIFIED | דורש בדיקת מקורות תנועה; לא ניתן להוכחה מהריפו. |
| 19 | ads כתוצאה מפעולת software application | AdSense traffic source issues | UNVERIFIED | דורש בדיקת traffic/referrers/account. |
| 20 | שפה לא נתמכת | AdSense unsupported language | PASS | English ו־Hebrew נתמכות ב־AdSense. |
| 21 | קוד AdSense חסר או לא הועתק בדיוק | Complete setup / site readiness | PASS | loader ו־client מופיעים רק בכלי reviewed. |
| 22 | קוד מודעה לא בעמוד live | AdSense account wasn't approved | PASS | production reviewed tool pages טוענים AdSense. |
| 23 | URL שגוי בהגשת האתר | Complete setup | PASS | AdSense בודק `evyatarhazan.com`; ads.txt וקישורי converter חיים. |
| 24 | אתר לא live / לא נטען / SSL בעייתי | Complete setup | PASS | HTTPS ו־production smoke עברו. |
| 25 | הפרת Program policies בתוכן אסור | AdSense content policy violations; Publisher Policies | PASS | לא נמצאו קטגוריות תוכן אסורות; Policy Center מציג `אין בעיות כרגע`. |
| 26 | מודעות על מסכים בלי publisher-content | Publisher inventory value | FIXED | home/category/info/analytics/404 ללא AdSense. |
| 27 | מודעות על מסכי navigation/behavioral purpose | Publisher inventory value | FIXED | מודעות הוסרו מדפי בית וקטגוריות. |
| 28 | מודעות על error/dead-end/login/thank-you pages | Publisher inventory value | PASS | 404 ו־analytics ללא AdSense. |
| 29 | תוכן automatically generated בלי manual review | Publisher inventory value | FIXED | נדרשת חותמת editorial review לכל כלי ציבורי. |
| 30 | out-of-context ads | Publisher inventory value | PASS | אין widgets/background/pop-under/ad outside display. |
| 31 | מודעות סמוכות מדי לניווט או controls | Ads interfering policy | FIXED | placements נשארו `inline` ו־`bottom`, לא top/sidebar. |
| 32 | מודעות שמכסות או דוחפות תוכן | Ads interfering policy | PASS בגבולות HTML סטטי | נדרש לוודא Auto ads כבוי/לא עוקף. |
| 33 | יותר מודעות/paid promo מתוכן publisher | More ads than publisher-content policy | FIXED | שתי מודעות בלבד בכל עמוד כלי reviewed. |
| 34 | חוסר Privacy Policy מתאים ל־AdSense | Required privacy content | FIXED | נוספו privacy pages בשתי שפות עם cookies/web beacons/IP. |
| 35 | CMP לא מאושר למודעות מותאמות ב־EEA/UK/Switzerland | Google-certified CMP requirement | PASS | Privacy & messaging מציג `1 הודעות פעילות` תחת התקנות באירופה. |
| 36 | crawler חסום ב־robots/login | AdSense crawler docs | PASS | public pages ו־ads.txt נגישים; אין login. |
| 37 | חשבון קודם נסגר בגלל invalid traffic/policy | AdSense account wasn't approved | UNVERIFIED | דורש בדיקת חשבון; אין ראיה מהריפו. |
| 38 | חסרות משימות account setup לפני review | AdSense site status docs | UNVERIFIED | AdSense UI הציג צורך בפרטי תשלום/קישור אתר; לבדוק לפני הגשה. |
| 39 | Better Ads / חוויית מודעות מטעה או מציקה | AdSense account wasn't approved מפנה ל־Better Ads Standards | UNVERIFIED חלקית | HTML סטטי מצומצם; Auto ads וחוויית חשבון לא אומתו. |
| 40 | scaled content abuse: הרבה עמודים שנוצרו בעיקר לדירוג | Google Search spam policies | FIXED/RISK MONITORED | public surface צומצם; להסיר תמיד ניסוחי SEO-first ולפרסם רק reviewed. |

## תיקונים שבוצעו בקוד

1. מודעות הוגבלו ל־32 עמודי כלים שעברו ביקורת; 24 עמודי בית, קטגוריה ומידע נטענים ללא AdSense.
2. נוספו עמודי About, Editorial, Privacy ו־Contact באנגלית ובעברית, כולל קישורי footer בכל עמוד ציבורי.
3. מדיניות הפרטיות מפרטת עיבוד מקומי, local storage, Cloudflare, Google AdSense, cookies, web beacons, כתובות IP, Google partner sites ו־Ads Settings.
4. לכל עמוד כלי נוספה ראיית ביקורת עריכה גלויה עם תאריך וקישור למדיניות.
5. הוסרו ניסוחים פומביים שמציגים את האתר כמוצר שנבנה עבור search demand, authority או internal linking.
6. הוסר `SearchAction` לא מדויק: האתר לא קרא את `?q=` בזמן טעינת עמוד.
7. הוחלפו מדדי אמון לא מבוססים (`100%`, `0`, `<1s`) בניסוחים טכניים מדויקים.
8. בדיקת AdSense שונתה מהנחת "כל עמוד ציבורי חייב מודעה" למדיניות "רק עמוד כלי שנבדק רשאי להיטען עם מודעה".
9. ה־sitemap הורחב לעמודי הבעלות והמדיניות, ובדיקות metadata ו־E2E עודכנו בהתאם.

## שער חובה לפני בקשת בדיקה מחדש

- [x] build מלא עובר ב־Node 22.
- [x] 56 עמודים ציבוריים indexable נמצאים ב־sitemap.
- [x] רק 32 עמודי כלים ממומנטים.
- [x] דפי ניווט, מידע, analytics ו־404 ללא מודעות.
- [x] privacy/about/editorial/contact זמינים בשתי השפות ב־build.
- [x] הקוד הנוכחי נפרס ל־production ונבדק ישירות בכל הנתיבים החדשים.
- [x] Cloudflare production deployment `5bea41a7` פעיל על `512cd27`, ו־CI run `32170892848` ירוק על אותו commit.
- [x] Policy Center נבדק ואין בו פריט פתוח נוסף.
- [x] Privacy & messaging/CMP נבדק בחשבון.
- [ ] מקורות התנועה נבדקו ולא נמצאה תנועה לא תקינה או קנויה.
- [ ] Auto ads נבדק כדי שלא יעקוף את גבול ה־placement.
- [ ] תאריך 24.08.2026 הגיע וממשק AdSense מאפשר הגשה.

אין לבקש בדיקה מחדש לפני שכל הסעיפים מסומנים. גם אחרי השלמתם אין הבטחת אישור: ההחלטה והאבחנה הפנימית נשארות בידי Google.

## צ'קליסט הגשה אחרונה לפני Review

היעד של הצ'קליסט הוא להוריד את הסיכון למינימום לפי מדיניות Google והראיות המקומיות. אין התחייבות ל־100% אישור, כי Google שומרת את החלטת הבדיקה והסיגנלים הפנימיים אצלה.

### כלל עצירה

אם סעיף אחד מהרשימה הזו נכשל או נשאר `UNVERIFIED`, לא מבקשים בדיקה מחדש.

### 1. סטטוס Google לפני הגשה

- [ ] התאריך הוא 24 באוגוסט 2026 או מאוחר יותר, והממשק מאפשר `Request review`.
- [ ] ב־AdSense Sites עבור `evyatarhazan.com` הסטטוס עדיין נקרא ידנית לפני פעולה.
- [ ] הסיבה האחרונה המוצגת עדיין מתועדת במילים המדויקות של Google.
- [ ] אין הודעת Gmail חדשה מ־AdSense שמחליפה את הסטטוס האחרון.
- [ ] אם Google מציגה blocker חדש שאינו `תוכן בעל ערך נמוך`, עוצרים ומעדכנים את המטריצה לפני כל שינוי.

### 2. חשבון AdSense

- [ ] `Policy Center` נפתח בחשבון המחובר ונבדק שאין issue פתוח.
- [ ] אם יש issue, הוא מתועד עם הטקסט המדויק וה־URL, ולא ממשיכים להגשה.
- [ ] `Privacy & messaging` נבדק.
- [ ] CMP/consent מוגדר לפי דרישת Google לאזורי EEA, UK ו־Switzerland, או מתועד בבירור למה אינו נדרש במצב החשבון הנוכחי.
- [ ] `Ads > By site > evyatarhazan.com` נבדק.
- [ ] `Auto ads` כבוי או מוגבל כך שלא יוצר placements מעבר למה שאושר בקוד.
- [ ] אין anchor, vignette, popup, sidebar אוטומטי או placement שנוצר מחשבון בלי התאמה למדיניות.
- [ ] פרטי חשבון ותשלומים אינם מסומנים כחסרים.
- [ ] אין אינדיקציה לחשבון כפול, חשבון ישן שנסגר, invalid traffic או policy enforcement ברמת account.

### 3. מקורות תנועה

- [ ] Cloudflare Web Analytics נבדק ל־30 הימים האחרונים.
- [ ] אין spike לא מוסבר מתנועה חשודה.
- [ ] אין paid-to-click, traffic exchange, bot traffic, קמפיין קניית תנועה או referral לא אמין.
- [ ] אין קמפיין אימייל/הפצה שעלול להיחשב unwanted email.
- [ ] אם יש תנועה ממקור לא ברור, ההגשה נדחית עד בירור.

### 4. דומיין מלא ולא רק Online Converter

- [ ] `https://evyatarhazan.com/` חי, תקין, לא שבור, ולא טוען AdSense אם אינו חלק מה־reviewed converter surface.
- [ ] `https://www.evyatarhazan.com/` חי או מפנה בצורה תקינה.
- [ ] `https://online-converter.evyatarhazan.com/` חי ותקין.
- [ ] אין עמודים ציבוריים חלשים בדומיין apex שמציגים AdSense.
- [ ] `ads.txt` תקין בשלושת היעדים: apex, www ו־Online Converter.
- [ ] אין redirect loop, mixed content, SSL warning או canonical שמצביע ליעד שגוי.

### 5. Public surface ו־indexing

- [ ] `sitemap.xml` כולל רק עמודים מוכנים, מלאים ואינדקסביליים.
- [ ] אין backlog/unreviewed converters ב־sitemap.
- [ ] אין internal links לעמודי backlog.
- [ ] כל URL ב־sitemap מחזיר HTTP 200.
- [ ] כל URL שלא אמור להתפרסם מחזיר 404 או noindex ללא AdSense.
- [ ] `robots.txt` לא חוסם עמודים ש־AdSense צריך לסרוק.
- [ ] canonical ו־hreflang תקינים לכל עמוד indexable.
- [ ] אין duplicate title או duplicate meta description בעמודי public.

### 6. תוכן וערך ייחודי

- [ ] כל עמוד כלי ציבורי כולל תיאור ייחודי שאינו template בלבד.
- [ ] כל עמוד כלי כולל לפחות שתי דוגמאות שימוש מעשיות.
- [ ] כל עמוד כלי כולל FAQ ייעודי או תוכן עזר ספציפי לכלי.
- [ ] כל עמוד כלי מסביר מתי להשתמש בכלי, מה הקלט, מה הפלט ומה מגבלות השימוש.
- [ ] אין ניסוחים כמו `SEO demand`, `authority`, `rank`, `traffic` או ניסוח שמציג את מטרת העמוד כמשיכת חיפוש.
- [ ] אין טענות אמון לא מבוססות כגון `100%`, `0 errors`, `instant`, או הבטחות שאינן ניתנות להוכחה.
- [ ] עמודי About, Editorial, Privacy ו־Contact קיימים באנגלית ובעברית ומקושרים מה־footer.
- [ ] תהליך העריכה והביקורת האנושית גלוי למשתמש.
- [ ] אין תוכן מועתק, משוכתב קלות, scraped, framed או embedded בלי ערך נוסף.
- [ ] אם נעשה שימוש באוטומציה/AI בתוכן, האתר עדיין מציג ביקורת, עריכה וערך אנושי ברור.

### 7. מיקומי מודעות

- [ ] AdSense נטען רק בעמודי כלי שעברו review.
- [ ] דפי בית, קטגוריה, מידע, privacy, contact, editorial, analytics ו־404 אינם טוענים AdSense.
- [ ] בכל עמוד כלי יש לכל היותר שני placements: `inline` ו־`bottom`.
- [ ] אין מודעה מעל ה־tool controls.
- [ ] אין מודעה צמודה לכפתורי copy/download/convert באופן שיכול לגרום לקליק שגוי.
- [ ] אין יותר מודעות מתוכן publisher משמעותי.
- [ ] HTML production בפועל תואם את מה שה־repo בונה.

### 8. איכות UX וטכנית

- [ ] אין broken internal links.
- [ ] אין עמודים עם שגיאת client-side שמונעת שימוש בכלי.
- [ ] כלים מייצגים עובדים בפועל באנגלית ובעברית.
- [ ] האתר שימושי ללא login.
- [ ] אין popup או overlay שמפריע לקריאה.
- [ ] ביצועים בסיסיים עוברים `perf:check`.
- [ ] build, lint, unit, E2E, SEO, audit ו־production smoke עוברים לפני הגשה.

### 9. ראיות חובה לפני לחיצה על Request review

```bash
fnm exec --using=22.23.2 npm run adsense:readiness
fnm exec --using=22.23.2 npm run build
fnm exec --using=22.23.2 npm run seo:check
fnm exec --using=22.23.2 npm run lint
fnm exec --using=22.23.2 npm test
fnm exec --using=22.23.2 npm run test:e2e
fnm exec --using=22.23.2 npm run perf:check
fnm exec --using=22.23.2 npm audit --omit=dev
fnm exec --using=22.23.2 npm run smoke:prod
```

### 10. Readback לפני ההגשה

לפני הלחיצה על `Request review`, חייבים להדביק בדוח הריצה:

- [ ] commit נוכחי.
- [ ] Cloudflare Pages production deployment ID.
- [ ] סטטוס AdSense המדויק.
- [ ] סטטוס `ads.txt` מתוך AdSense UI.
- [ ] תוצאת `Policy Center`.
- [ ] תוצאת `Privacy & messaging`.
- [ ] מצב `Auto ads`.
- [ ] סיכום מקורות תנועה.
- [ ] תוצאות כל הפקודות.
- [ ] רשימת URLs שנדגמו ידנית בפרודקשן.

### 11. תנאי החלטה

- [ ] אם כל הסעיפים סומנו, מבקשים review פעם אחת בלבד.
- [ ] אחרי ההגשה לא מבצעים שינויי תוכן, ads או routing עד תשובת Google, אלא אם יש תקלה קריטית.
- [ ] אם Google דוחה שוב, לא מגישים מיד; קודם מעדכנים את המטריצה לפי הסיבה החדשה והראיות החדשות.

## ריצת צ'קליסט 19 באוגוסט 2026

### עובדות מאומתות

- Gmail: אין הודעת AdSense חדשה יותר מהדחייה `1a0101d67af34a03` מ־17 באוגוסט 2026 17:25:57 IDT.
- AdSense Sites: `evyatarhazan.com` עדיין `נדרש טיפול`; הסיבה היא `תוכן בעל ערך נמוך`; סטטוס `ads.txt` נכון ל־6 בספטמבר 2026 חזר להופיע כ־`לא נמצא` ב־UI אף שהקובץ חי ומחזיר HTTP 200; עדכון אחרון `17 באוג׳ 2026 17:25 | IDT`.
- AdSense מגביל בקשת בדיקה נוספת עד `24 באוג׳ 2026`; לכן אין להגיש לפני תאריך זה.
- AdSense onboarding: `תשלומים` מציג `הפרופיל שלך הושלם`; `אתרים` מציג `יש כמה דברים שעליך לתקן`.
- Policy Center: `אין בעיות כרגע`; אין בעיות שמונעות או מגבילות הצגת מודעות.
- Privacy & messaging: אזור התקנות באירופה מציג `1 הודעות פעילות`.
- Ad units: קיימות ארבע יחידות ידועות בלבד: Top `3116545087`, Inline `7318111602`, Sidebar `9458592152`, Bottom `6038221894`.
- Ads by site: לא הופיעה שורת אתר שמאפשרת readback חד־משמעי של Auto ads עבור `evyatarhazan.com`; לכן Auto ads נשאר `UNVERIFIED`.
- Cloudflare Pages production latest: deployment `29375460-fe0d-4103-8ffb-ab7bd142af0c` על `main` commit `7b28068`.
- `ads.txt`: apex, www ו־Online Converter מחזירים HTTP 200 עם `pub-6696643120887220`.
- Production public pages: apex, www, home, About, Privacy, Editorial ו־Contact זמינים וללא AdSense markers.
- Production tool pages שנדגמו: `/en/json-to-csv/`, `/he/json-to-csv/`, `/en/rgb-to-hex/`, `/he/sort-lines/` מחזירים 200 עם AdSense markers וללא `noindex`.
- Production backlog pages שנדגמו: `/en/html-escape/`, `/en/not-a-real-tool/` מחזירים 404 עם `noindex`/`nofollow` וללא AdSense.

### פקודות ראיה

- `fnm exec --using=22.23.2 npm run adsense:readiness` עבר: 56 indexable, 32 monetized tool pages, 8 policy/ownership pages, 2 noindex pages checked.
- `fnm exec --using=22.23.2 npm run seo:check` עבר: 10 representative pages ו־56 sitemap URLs.
- `fnm exec --using=22.23.2 npm run lint` עבר.
- `fnm exec --using=22.23.2 npm test` עבר: 16 files, 78 tests.
- `fnm exec --using=22.23.2 npm run test:e2e` נכשל פעם אחת כאשר רץ במקביל ל־`perf:check` עם `ERR_CONNECTION_REFUSED`, ואז עבר בריצה חוזרת לבד: 36 passed, 2 skipped.
- `fnm exec --using=22.23.2 npm run perf:check` עבר.
- `fnm exec --using=22.23.2 npm audit --omit=dev` עבר עם 0 vulnerabilities.
- `fnm exec --using=22.23.2 npm run smoke:prod` עבר.

### חסמים שנותרו לפני Request review

- תאריך ההגשה עדיין לא הגיע: היום 19 באוגוסט 2026, וה־UI מאפשר ניסיון חוזר רק החל מ־24 באוגוסט 2026.
- סעיף `אתרים` ב־onboarding עדיין מציג `יש כמה דברים שעליך לתקן`; זה תואם את דחיית `תוכן בעל ערך נמוך`.
- Auto ads ברמת `Ads by site` לא אומת חד־משמעית כי לא הופיעה שורת אתר בטבלה.
- מקורות תנועה/invalid traffic לא אומתו כי אין גישת Cloudflare Web Analytics או Acquisition dashboard מתוך הריצה הזו.

## מקורות רשמיים

- [If your site is not ready to show ads](https://support.google.com/adsense/answer/12176698?hl=en)
- [Make sure your site's pages are ready for AdSense](https://support.google.com/adsense/answer/7299563?hl=en-EN)
- [Your AdSense account wasn't approved](https://support.google.com/adsense/answer/81904?hl=en)
- [Google Publisher Policies](https://support.google.com/publisherpolicies/answer/10502938?hl=en)
- [Replicated content](https://support.google.com/publisherpolicies/answer/11190248?hl=en)
- [More ads or paid promotional material than publisher-content](https://support.google.com/publisherpolicies/answer/11169917?hl=en)
- [Google AdSense crawlers](https://support.google.com/adsense/answer/99376?hl=en)
- [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies)
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Privacy disclosures in the Google Publisher Policies](https://support.google.com/publisherpolicies/answer/10437794?hl=en)
- [Required content for a privacy policy](https://support.google.com/adsense/answer/1348695?hl=en)
- [Google-certified CMP requirements](https://support.google.com/adsense/answer/13554020?hl=en-GB)
- [Ads interfering with content or user interactions](https://support.google.com/publisherpolicies/answer/11035030?hl=en)

## פקודות ראיה

```bash
fnm exec --using=22.23.2 npm run adsense:readiness
fnm exec --using=22.23.2 npm run seo:check
fnm exec --using=22.23.2 npm test
fnm exec --using=22.23.2 npm run test:e2e
fnm exec --using=22.23.2 npm run perf:check
fnm exec --using=22.23.2 npm audit --omit=dev
fnm exec --using=22.23.2 npm run smoke:prod
```

## ריצת צ'קליסט 6 בספטמבר 2026

### עובדות מאומתות

- AdSense Sites: `evyatarhazan.com` עדיין `נדרש טיפול`; הסיבה היא `תוכן בעל ערך נמוך`; סטטוס `ads.txt` ב־UI הוא `לא נמצא`; עדכון אחרון `17 באוג׳ 2026 17:25 | IDT`.
- Gmail: לא נמצאה הודעת AdSense חדשה ב־14 הימים האחרונים; הודעת AdSense האחרונה ב־30 יום היא דחייה מ־17 באוגוסט 2026.
- Search Console: ב־28 באוגוסט 2026 התקבלה הודעת milestone של 5 קליקים ב־28 ימים עבור `evyatarhazan.com`.
- `ads.txt`: apex, www ו־Online Converter מחזירים HTTP 200 עם `pub-6696643120887220`.
- Production public pages: דפי home, כלי, policy, analytics ו־404 שנדגמו מחזירים סטטוס ותצורת monetization צפויים.
- GitHub Actions: 12 ריצות `Production Smoke` אחרונות על `main` עברו בהצלחה על commit `7b28068`.

### תיקון שבוצע במהלך הביקורת

- תוקנה פלייקיות E2E שנבעה מאינטראקציה עם דפי ממיר לפני סימון hydration מלא של ה־React island.
- נוסף `data-converter-widget` ו־`data-hydrated` ל־`ConverterWidget`, ובדיקות E2E ממתינות למוכנות זו לפני פעולות קלט.

### פקודות ראיה

- `fnm exec --using=22.23.2 npm run adsense:readiness` עבר: 56 indexable, 32 monetized tool pages, 8 policy/ownership pages, 2 noindex pages checked.
- `fnm exec --using=22.23.2 npm run seo:check` עבר: 10 representative pages ו־56 sitemap URLs.
- `fnm exec --using=22.23.2 npm run lint` עבר.
- `fnm exec --using=22.23.2 npm test` עבר: 16 files, 78 tests.
- `fnm exec --using=22.23.2 npm run test:e2e` עבר: 36 passed, 2 skipped.
- `fnm exec --using=22.23.2 npm run perf:check` עבר.
- `fnm exec --using=22.23.2 npm audit --omit=dev` עבר עם 0 vulnerabilities.

### חסמים שנותרו לפני Request review

- לא בוצעה בקשת review חדשה ב־AdSense כי זו פעולה חיצונית עם השפעה בחשבון Google ודורשת אישור פעולה בזמן אמת.
- סטטוס `ads.txt` ב־AdSense UI עדיין `לא נמצא`; לפי בדיקות HTTP הקובץ תקין, ולכן זה כרגע פער בין crawler/dashboard של Google לבין הפרודקשן הנגיש.
- מקור הדחייה הרשמי עדיין `תוכן בעל ערך נמוך`; לא התקבל פירוט granular יותר מ־Google.
