# IEEE AIQIA 2027 website

Website of the **First International Conference on Artificial Intelligence & Quantum: Innovations and Applications (IEEE AIQIA 2027)**,
24–25 September 2027, Symbiosis Institute of Technology (SIT), Hyderabad, and online.

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Preview

```bash
python -m http.server 5173
```

Open http://localhost:5173. Pushing to `main` updates the public site.

## What to edit

| To change | Edit |
|---|---|
| Dates, submission, registration and mailing list links, contact details, social accounts, header logos (`partners`), IEEE links in the top strip (`ieeeLinks`) | `assets/js/config.js` |
| The menu (also builds breadcrumbs, side menus and the sitemap) | `nav` in `assets/js/config.js` |
| Theme line (`themeLine`) and full theme (`theme`), home page news (`news`), keynote speakers (`speakers`), IEEE policy links (`policyLinks`) | `assets/js/config.js` |
| Home page slideshow | `data-slides` in `index.html`, one `<figure>` per photo. Always keep the photo credit |
| Text on a page | that page's `.html` file |
| Committee members | `committee.html`, one line per person |
| Colours, font sizes, spacing | `assets/css/tokens.css` |
| Header and footer layout | `assets/js/main.js` |

After changing a file in `assets/css` or `assets/js`, change the version number after `?v=` in every `.html` file
(find `?v=20261230e`, replace all with the new date). Otherwise returning visitors may see the old header or styles for a while.

Links left as `""` in `config.js` show as "coming soon" on the site. Search the project for `TODO` and
`to be announced` to find details that are still missing.

## Folders

```
*.html              One file per page. They stay at the top level so existing links keep working.
assets/
  js/config.js      Facts and links used across the site
  js/main.js        Shared header, menu, breadcrumb, side menu, footer and behaviour
  css/tokens.css    Brand colours, font, spacing
  css/style.css     All styles, with an index at the top
  brand/            Logo and skyline files the site loads
  brand/city/       Drawn Hyderabad landmarks, the panorama and the track icons
  favicon/ fonts/
  img/              venue, hyderabad, partners, sponsors, committee
  docs/             Files to download, such as the brochure
brand/              Brand guide and master files (see brand/README.md)
_archive/           Local only, not in Git. The original brand zip.
.htaccess .cpanel.yml .nojekyll    Hosting settings
```

## The page pattern

Every inner page has the same parts, in this order:

1. Header and menu (automatic)
2. Night blue banner with breadcrumb (automatic), title and one-line summary
3. Side menu on the left (automatic): pages in the same group, then the sections on this page
4. Content on the right, made of `<section id="...">` blocks that each start with an `<h2>`
5. Footer (automatic)

Use these building blocks instead of inventing new ones:

| Need | Use |
|---|---|
| Rows of facts | `<ul class="rules">`, with `rules-pairs` for two columns |
| Table | `<div class="table-wrap"><table class="table">` |
| Highlighted note | `<p class="notice">` |
| People | `<ul class="people people-lead">` or `people-list` |
| Photos | `<div class="photos"><figure class="photo">` |
| Buttons | `btn btn-primary`, `btn btn-outline`. `btn-submit` (coral) is only for paper submission. |

### Add a page

1. Copy `visa.html` and rename it, for example `awards.html`.
2. Change the `<title>`, descriptions, `<h1>` and summary, and set `<body data-page="awards">` to match the file name.
3. Write the sections.
4. Add it to `nav` in `assets/js/config.js`.
