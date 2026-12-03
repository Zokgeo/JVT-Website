# JVT Industries website, 2026 refresh

Plain HTML, CSS and JavaScript. There's no build step and nothing to install.

## Deploying to Netlify

1. Open your current site folder, the one with the `images/` folder in it.
2. Copy everything from this folder into it and let it replace `index.html`. Leave `images/` as it is: the new pages use the same photo file names.
3. Deploy the folder the way you do now: drag it onto the Deploys page in Netlify, or commit and push if the site deploys from Git.
4. Turn on the quote form. In Netlify, go to Site configuration > Forms, enable form detection, then deploy again. Under Forms > Form notifications, add an email notification so requests reach info@jvtindustries.com.

The old Projects address (`/generic`) now redirects to `/projects`, so existing links keep working. You can delete the old template files (`generic.html`, `elements.html`, `assets/css/main.css`, `assets/js/main.js`, `assets/webfonts/`). The new files don't use them.

## Moving to a custom domain

Replace `https://jvtindustries.netlify.app` with the new address in `index.html`, `projects.html`, `robots.txt` and `sitemap.xml`. In the HTML files it appears in the canonical link, the social sharing tags and the business details block.

## Editing

- **Text and contact details:** `index.html` and `projects.html`.
- **Colors and type sizes:** the variables at the top of `assets/css/jvt.css`.
- **Adding a project:** copy one `<li class="project">` block in `projects.html`. Change its `id`, `data-borough` (manhattan, brooklyn or queens), photo paths and text. Then update the counts on the borough filter buttons.
- **Security headers:** `_headers`. If you add an outside service (analytics or a map embed, say), add its domain to the Content-Security-Policy line or the browser will block it.

The font is Archivo (SIL Open Font License, see `assets/fonts/OFL.txt`). It's served from the site itself, not from Google.
# JVT
