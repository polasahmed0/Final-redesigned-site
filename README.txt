POLAS AHMED WEBSITE - NOTES FOR THE DEVELOPER

Domain: https://www.polasahmed.com

WHAT THIS IS
- A finished static website: HTML, CSS and JavaScript. No build step,
  no database, no framework.
- 28 pages plus 404.html. All files are in one place, with no folders.
- index.html is the homepage. Shared files: site.css and site.js.

BEFORE YOU START
- Make a backup of the current live website.
- Remove old pages and old folders (like about/index.html), or the old
  page may still show.
- Upload everything, including the hidden file .htaccess.

OPTION 1 - VERCEL
1. Deploy this folder as a static site (Framework preset: Other, no build
   command, output directory: the root folder).
2. vercel.json has the clean URLs and the redirects. If the project already
   has a vercel.json, add these settings to it.
3. Add polasahmed.com and www.polasahmed.com under Settings > Domains and
   use the DNS records that Vercel shows.

OPTION 2 - CPANEL / APACHE / LITESPEED
1. Upload everything to public_html (turn on "Show hidden files").
2. .htaccess has the clean URLs, the redirects and the 404 page.
3. The website must be in the main folder of the domain.

OPTION 3 - NGINX
   Use: try_files $uri $uri.html $uri/ =404;  and  error_page 404 /404.html;
   Add the redirects listed in vercel.json.

DOMAIN
- The main address is https://www.polasahmed.com (with www). Every page
  names it as the main address. Redirect the address without www, and
  http, to it.
- Turn on SSL (https).
- Do not change the MX and TXT (email) records, or info@polasahmed.com
  may stop working.
- Page addresses have no .html, for example /about and /seo-aeo.

FORMS - PLEASE READ
- The forms do not send to a server. They open the visitor's own email app,
  or WhatsApp, with the message ready to send.
- To receive form messages directly, connect a form service. The code is in
  site.js: search for "var EMAIL" and "mailto:".
- The calendar is Calendly. The link is in site.js: search "CALENDLY_URL".
- There is no Google Analytics or Meta Pixel in the website yet.

CHECK AFTER GOING LIVE
1. Home, /about, /contact, /iv-better and a wrong address (404 page).
2. /projects opens /case-studies.
3. The menu on a PC and on a phone.
4. The calendar on /contact, with one test booking.
5. The WhatsApp button.
6. https://www.polasahmed.com/sitemap.xml opens. Submit it in Google
   Search Console.
7. No "noindex" is added by the hosting.

polasahmed-full-website.html is the same website in one file. Use it only
to look at the design. Do not use it as the live website, because Google
would see one page instead of 28.
