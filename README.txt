EtseMarket.Asia — Light Version v3.6 (ZIP)
=====================================

இது EtseMarket.Asia site-இன் தற்போதைய version (Light ZIP v3.6).
உள்ளே இருப்பவை:
- 2,200 Ads (11 categories × 200)
- 11 Categories: Medical Products, Vehicles, Cosmetics, Clothing,
  Craft Products, Mobile, Electronics & Electric, Classes, Bags,
  Footwear, Fashion (Jobs / Property / Leasing இல்லை)
- 10 மொழிகள்: English (முதலில் / default), Tamil, Sinhala, French, Urdu, Arabic, Hindi,
  Russian, Mongolian, Italian (Urdu / Arabic Right-to-Left-ஆக தெரியும்)
- Post Ad + ID Proof (mandatory) + Admin Approval
- Post Ad Photos: Optional, அதிகபட்சம் 3
- Complaint + Block (scam protection)
- Orange Header, serif "E" Logo, Hero Banner, Post Ad Button
- Contact Page + Contact Us form: Email infoetsemarket.asia@gmail.com
  மட்டும் — Address எங்கும் இல்லை
- Agents: Footer-இல் "EtseMarket.Asia Agent / Power Agent" section — Singapore,
  Malaysia, India, Sri Lanka (இன்னும் Agent யாரும் இல்லை — Agents Apply form-இல்
  வரும் applications Admin Panel-இல் "Agent Applications"-ஆக தெரியும்).
  Agents Apply form-இல் WhatsApp field இல்லை — Email மட்டும் (கட்டாயம்).
  Agent cards-இல் 'Coming Soon' text இல்லை (v3.5-இல் நீக்கப்பட்டது) — Country name +
  'Become our agent' + Apply button மட்டும்.
  Applications infoetsemarket.asia@gmail.com-க்கு Email-ஆக வரும் (கீழே
  "Agent Applications Email Setup" பார்க்கவும்) + Admin Panel-இலும் save ஆகும்.
- எல்லா Photos-ம் அப்படியே (byte-for-byte, 529 photos)

Ad Fees (v3.6 — மாறவில்லை)
-----------------------
- Single Ad: Rs. 600 / 1 Month
- Membership Ads: Rs. 1,500 / 3 Months
- Top Banner Ads: Rs. 2,200 / 1 month (25 slots, admin approve
  செய்த பிறகு 30 நாட்கள் live, பிறகு auto-remove)
- Auto-delete: எல்லா Ad-களுக்கும் expiry date உண்டு. Single Ad 1 month-இல், Membership Ad 3 months-இல் auto-delete ஆகும்.

கவனம் — Payment System Site-இல் இல்லை
--------------------------------------
Site-இல் Card / Bank Transfer / Crypto payment option எதுவும் இல்லை.
Bank details-ம் Wallet address-ம் Site-இல் எங்கும் இல்லை.
Ad போடும் Customer, Ad Fee-இன் payment details-ஐ WhatsApp-இல்
கேட்டு, அங்கேயே Proof அனுப்புவார். Admin (நீங்கள்) check செய்து
Approve செய்வீர்கள்.

SEO (Google)
------------
- Sitemap: /sitemap.xml (live — home, 11 category pages, Post Ad,
  Contact, Banner Booking, ஒவ்வொரு published Ad-க்கும் ஒரு URL)
  + /getsitemapxml route (Google Search Console-க்கு)
- /robots.txt — Sitemap link உடன்
- Free-ads Google SEO: 'free ads' keywords home + Post Ad meta-விலும் sitemap-இலும் (site paid-only — free ads இல்லை)
- ஒவ்வொரு page-க்கும் English meta title + description:
  home, category, ad detail, Post Ad, Contact, Banner Booking
- Shareable URLs: ?view=home&category=..., ?view=detail&id=...,
  ?view=post, ?view=contact, ?view=banner

Agent Applications Email Setup — முக்கியம் (Server-இல் செய்ய வேண்டியது)
----------------------------------------------------------------------
Agents Apply form-இல் வரும் applications, Admin Panel-இல் save ஆவதோடு,
infoetsemarket.asia@gmail.com-க்கு Email-ஆகவும் வரும். ஆனால் Email
அனுப்ப, Server-இல் (VPS/Render/Railway) இந்த 2 விஷயங்களை set செய்ய
வேண்டும் — இல்லையென்றால் Email வராது (ஆனால் Application Admin
Panel-இல் save ஆகும் — எதுவும் தொலையாது).

1. Gmail App Password எடுப்பது (இது உங்கள் Gmail password இல்லை):
   a. infoetsemarket.asia@gmail.com-இல் Login செய்யுங்கள்.
   b. Google Account → Security → 2-Step Verification ON செய்யுங்கள்
      (ஏற்கனவே ON-ஆக இருந்தால் இந்த step தேவையில்லை).
   c. Security → App passwords → App-ஆக "Mail", Device-ஆக "Other
      (EtseMarket Server)" என்று கொடுத்து Generate செய்யுங்கள்.
   d. வரும் 16 எழுத்து password-ஐ (இடைவெளி இல்லாமல்) copy செய்யுங்கள்.
      இதை யாரிடமும் share செய்ய வேண்டாம்.

2. Server-இல் Environment Variables set செய்வது:
   MAIL_SMTP_USER=infoetsemarket.asia@gmail.com
   MAIL_SMTP_PASS=<மேலே எடுத்த 16 எழுத்து App Password>
   (விருப்பம்) MAIL_SMTP_HOST=smtp.gmail.com  (default இதுவே)
   (விருப்பம்) MAIL_SMTP_PORT=465            (default இதுவே)
   (விருப்பம்) AGENT_APPLICATION_EMAIL=infoetsemarket.asia@gmail.com
   Render-இல்: Dashboard → Environment → Add Environment Variable.
   VPS-இல்: server start செய்யும் முன் Terminal-இல் export செய்யுங்கள்,
   அல்லது .env file-இல் போட்டு server-ஐ start செய்யுங்கள்.
   (MAIL_SMTP_PASS-ஐ ZIP file-இலோ, site code-இலோ போட வேண்டாம் —
   Environment Variable-ஆக மட்டும் வையுங்கள்.)

Test: மேலே set செய்த பிறகு, site-இல் Agents Apply form-இல் ஒரு
test application அனுப்பி, infoetsemarket.asia@gmail.com inbox-ஐயும்
Admin Panel → Agent Applications-ஐயும் check செய்யுங்கள்.

முக்கியம் — இது சாதாரண HTML file இல்லை!
----------------------------------------
இந்த site-க்கு ஒரு சிறிய server தேவை (Bun).
index.html-ஐ மட்டும் திறந்தால் Ads தெரியாது.
Server-ஐ start செய்த பிறகு தான் site வேலை செய்யும்.

உங்கள் Computer-இல் Run செய்வது எப்படி
----------------------------------------
1. ZIP-ஐ extract செய்யுங்கள் (EtseMarket-Light-v3.6 folder வரும்).
2. Bun install செய்யுங்கள் (இலவசம்): https://bun.sh — "Install Bun" பக்கம்.
   (Windows: PowerShell-இல்: powershell -c "irm bun.sh/install.ps1 | iex")
3. Folder-ஐ திறந்து, Terminal/Command Prompt-இல் இதை type செய்யுங்கள்:
       bun run start
4. Browser-இல் (Chrome) இதை திறங்கள்:
       http://localhost:3000
5. நிறுத்த: Terminal-இல் Ctrl+C அழுத்துங்கள்.

Server start ஆனதும், data/app.db file-இல் 2,200 Ads இருக்கும்.
புது Ad / Admin Approval / Complaint எல்லாம் அந்த file-இல் save ஆகும்.
அதனால் data/app.db file-ஐ delete செய்ய வேண்டாம்.
Host-இல் disk தற்காலிகமானதாக (ephemeral) இருந்தால், restart/redeploy-இல்
புது Ads / Approvals அழிந்து விடும் — persistent disk உள்ள host தேவை.

Netlify-இல் Deploy செய்வது பற்றி — முக்கியம்
-----------------------------------------------
Netlify Drop / Deploys page (static hosting) இந்த ZIP-ஐ அப்படியே
போட்டால் site திறக்கும், ஆனால் Ads / Post Ad / Admin வேலை செய்யாது.
காரணம்: Netlify static hosting-இல் Bun server ஓடாது.

இந்த ZIP-ஐ முழுமையாக deploy செய்ய, Bun server ஓடும் host தேவை:
- Render.com (Free) — New Web Service → Bun → Start Command: bun run server.js
- Railway.app / Fly.io / ஒரு VPS (Ubuntu + Bun)
Port: Render/Railway தரும் PORT-ஐ தானாக எடுக்கும்.
அங்கு deploy செய்த பிறகு, அந்த link-ஐ அனுப்புங்கள் — check செய்கிறேன்.

பழைய Deploy = Rollback
------------------------
Netlify / host-இல் பழைய deploy இருந்தால், அது அப்படியே இருக்கும்.
புது deploy-இல் பிரச்சினை வந்தால், பழையதற்கு திரும்பலாம்.
v2 ZIP (EasyOnlineMarket-Light-v2.zip) அப்படியே வைத்திருங்கள் — அது rollback copy.

Admin Panel
-----------
Footer-இன் கீழே உள்ள வெள்ளை bar-இல் "EtseMarket.Asia" என்ற
பெயரை தட்டி, உங்கள் Admin Password-ஐ போட்டு திறங்கள்.
(footer-இல் "Admin" என்ற வார்த்தை எங்கும் இல்லை — Powered by
வரியில் உள்ள company பெயரும், மேலே உள்ள பெரிய site பெயரும்
தட்டினாலும் Admin login திறக்கும்; ?view=admin link-ம் வேலை செய்யும்.)
Admin Password: எல்லா இடத்திலும் ஒரே Password தான் (Preview site + இந்த site + Craft Market) — புதிது/பழையது என்று இல்லை.
Password-ஐ யாரிடமும் சொல்ல வேண்டாம்.
Agent Applications: Admin Panel-இல் "Agent Applications" section-இல்
Agents Apply form-இல் வந்த applications தெரியும். Email setup செய்த
பிறகு அதே applications infoetsemarket.asia@gmail.com-க்கும் வரும்.

Files
-----
- server.js — site server (Bun)
- public/ — site pages + 529 photos (index.html + assets/)
- data/app.db — 2,200 Ads database (seed)
- data/blobs/ — Post Ad-இல் upload ஆகும் ID Proof / Ad Photos இங்கே save ஆகும்
- drizzle/ — database tables (புது database-க்கு மட்டும்)
- package.json — start command: bun run start

கேள்வி இருந்தால், உங்கள் Muse-இடம் கேளுங்கள்.
