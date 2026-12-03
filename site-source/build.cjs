const {samples,calendarFile}=require('./meets.cjs');
const { homepage, footer } = require('./presentation.cjs');
// Generate the static public website. Run with node site-source/build.cjs.
const fs = require("node:fs");
const path = require("node:path");
const { news, sports, events, gallery, leaders } = require("./content.json");
const root = path.resolve(__dirname, "../demo/website");
const official = "https://www.liberianoc.org/";
const archive = official + "media-gallery/";
const calendar = official + "lnoc-events/";
const navigation = [
  ["about", "About"],
  ["federations", "Sports"],
  ["news", "Newsroom"],
  ["events", "Events"],
  ["media", "Media"],
  ["contact", "Contact"],
];
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const link = (url, label, cls = "") =>
  `<a class="${cls}" href="${escape(url)}">${escape(label)}</a>`;
const heading = (label, title, summary = "") =>
  `<div class="sectionTitle"><div class="k">${escape(label)}</div><h1>${escape(title)}</h1>${summary ? '<p class="intro">' + escape(summary) + "</p>" : ""}</div>`;
const row = (url, title, meta, attrs = "") =>
  `<a class="row" href="${escape(url)}" ${attrs}><span><small>${escape(meta)}</small><strong>${escape(title)}</strong></span><span class="arrow" aria-hidden="true">→</span></a>`;
function toolbar(label, categories = []) {
  return `<div class="toolbar" data-tools><label>Search ${label}<input type="search" id="query"></label>${categories.length ? '<label>Filter<select id="filter"><option>All</option>' + categories.map((c) => "<option>" + escape(c) + "</option>").join("") + "</select></label>" : ""}<output aria-live="polite" id="count"></output></div>`;
}
function page(route, title, description, content) {
  const base = "../".repeat(route.split("/").filter(Boolean).length);
  const url = (dest) => base + (dest ? dest + "/" : "") + "index.html";
  const section = route.split("/")[0];
  const links = navigation
    .map(
      ([dest, name]) =>
        `<a href="${url(dest)}"${section === dest ? ' aria-current="page"' : ""}>${name}</a>`,
    )
    .join("\n");
  const body = content({ url, base });

  const routeClass = route.includes("/") ? "detail-page" : "section-page";
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${escape(title)} · Liberia National Olympic Committee</title>
<meta name="description" content="${escape(description)}">
<meta property="og:title" content="${escape(title)} · LNOC">
<meta property="og:description" content="${escape(description)}">
<link rel="icon" href="${base}assets/lnoc-logo.webp">
<link rel="stylesheet" href="${base}style.css">
<noscript><style>[data-tools]{display:none}@media(max-width:1000px){.bar{flex-wrap:wrap}.bar .nav{display:flex;position:static;flex-wrap:wrap;order:3;width:100%;padding:0;box-shadow:none;gap:0 16px}}</style></noscript>
<script defer src="${base}script.js"></script>
</head>
<body class="area-${section} ${routeClass}">
<a class="skip" href="#main">Skip to content</a>
<div class="utility"><div class="wrap"><span>Liberia National Olympic Committee</span><span>Monrovia, Liberia</span></div></div>
<header><div class="wrap bar"><a class="brand" href="${url("")}"><img width="72" height="46" src="${base}assets/lnoc-logo.webp" alt=""><span class="mast-name">Liberia National<br>Olympic Committee</span></a><button class="menu" hidden aria-controls="menu" aria-expanded="false">Menu</button>
<nav class="nav" id="menu" aria-label="Primary">${links}</nav>${link(url("portal"), "Meet portal →", "btn")}</div></header>
<main id="main" tabindex="-1" class="${route ? "wrap bodypage inner" : "pitch-home"}">${body}</main>
${footer({url, link, home: !route})}
</body></html>\n`;
  const folder = path.join(root, route);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "index.html"), html);
}
const band = (base) =>
  `<section class="band"><div class="k">Meet registration demo</div><h2>Inside the meet desk</h2><p>Follow a fictional entry from athlete submission to team selection.</p>${link(base + "../index.html#home", "Open meet desk →", "btn")}</section>`;
const section = (id, label, title, url, action, body) =>
  `<section class="section" id="${id}"><div class="k">${label}</div><div class="head"><h2>${title}</h2>${link(url, action + " →")}</div>${body}</section>`;
const sportLabel = (s) => s.organization || "Sport discipline";
const articleMeta = (n) => n.category + " · " + (n.sample ? "Sample feature" : n.date);
const photo = (base, file, alt="") =>
  `<img class="cover" width="850" height="510" loading="lazy" src="${base}assets/photos/${escape(file)}.webp" alt="${escape(alt)}">`;
page(
  "",
  "Home",
  "Explore Liberia’s Olympic movement, sports, events and committee news.",
  ({url}) => homepage({url,link,news,sports,events,photo,escape}),
);
page(
  "news",
  "Newsroom",
  "Coaching, governance and Olympic movement reports from LNOC.",
  ({ url, base }) =>
    heading(
      "Committee dispatches",
      "Newsroom",
      "Reporting on coaching, governance and the Olympic movement.",
    ) +
    toolbar("stories", [...new Set(news.map(n => n.category))]) +
    '<div class="news-cards">' + news.map(n => `<a class="news-file" data-item data-category="${escape(n.category)}" data-search="${escape(n.summary)}" href="${url("news/"+n.slug)}">${n.photo ? photo(base,n.photo) : ""}<div><small>${escape(articleMeta(n))}</small><h2>${escape(n.title)}</h2><p>${escape(n.summary)}</p><b>Read story →</b></div></a>`).join("") + '</div>' +
    link(official + "press-releases/", "Official press archive ↗"),
);
for (const n of news)
  page(
    "news/" + n.slug,
    n.title,
    n.summary,
    ({ url, base }) =>
      link(url("news"), "← Newsroom", "crumb") +
      `<article class="story">${heading(n.category, n.title, n.sample ? "Sample editorial feature" : "Published " + n.date + " · LNOC press release")}${n.photo ? photo(base,n.photo) : ""}<p class="intro">${escape(n.summary)}</p>${n.body ? "<p>"+escape(n.body)+"</p>" : ""}<div class="actions">${n.source ? link(n.source, "Read LNOC’s original report ↗") : ""}<button data-copy hidden>Copy story link</button><output aria-live="polite" data-share-status></output></div><section class="section"><h2>Related reading</h2>${news
        .filter((i) => i !== n && (n.sample ? i.sample : i.category === n.category))
        .slice(0, 2)
        .map((i) => row(url("news/" + i.slug), i.title, articleMeta(i)))
        .join("")}</section></article>`,
  );
page(
  "federations",
  "Sports directory",
  "Browse sport disciplines and federation information in Liberia.",
  ({ url }) =>
    heading(
      "Federations & disciplines",
      "Sports directory",
      "Explore sports featured by LNOC and find federation information.",
    ) +
    toolbar("sports") +
    '<div class="sport-index">' + sports
      .map((s) =>
        row(url("federations/" + s.slug), s.title, sportLabel(s), "data-item"),
      )
      .join("") + '</div>',
);
for (const s of sports)
  page(
    "federations/" + s.slug,
    s.title,
    s.organization || s.title + " in Liberia.",
    ({ url, base }) =>
      link(url("federations"), "← Sports directory", "crumb") +
      heading("Sports directory", s.title, sportLabel(s)) +
      ({athletics:"track-paris", basketball:"basketball-action",handball:"handball"}[s.slug] ? photo(base,{athletics:"track-paris",basketball:"basketball-action",handball:"handball"}[s.slug]) : "") +
      `<section class="section prose"><h2>${s.organization ? "Federation information" : "Sport information"}</h2><p>${s.organization ? "Find public information about " + s.title.toLowerCase() + " through the organization’s listing." : s.title + " is listed in the LNOC sports directory."}</p>${s.source ? link(s.source, "Visit " + new URL(s.source).hostname + " ↗") : link(url("contact"), "Ask LNOC about this discipline →")}</section>` +
      band(base),
  );
const dateAttrs = (e) =>
  `data-start="${e.start}" data-end="${e.end}" data-precision="${e.precision}"`;
page(
  "events",
  "Events & activities",
  "Dates and programme windows from the LNOC calendar.",
  ({ url }) =>
    heading(
      "Sporting calendar",
      "Events & activities",
      "Dates from the LNOC calendar. Programme windows may span several months.",
    ) +
    toolbar("events", ["Current / scheduled", "Past date"]) +
    [...samples,...events]
      .map(
        (e) =>
          `<a class="row" data-item ${dateAttrs(e)} href="${url("events/" + e.slug)}"><span><small>${e.sample?"Sample programme · ":""}${escape(e.date)} · <span data-status>${e.sample ? "Illustrative event for this presentation." : e.precision === "window" ? "Programme window" : "Listed date"}</span></small><strong>${escape(e.title)}</strong>${escape(e.venue)}</span><span class="arrow" aria-hidden="true">→</span></a>`,
      )
      .join("") +
    link(calendar, "Official calendar ↗"),
);
for (const e of [...samples,...events]) {
  page(
    "events/" + e.slug,
    e.title,
    e.date + " · " + e.venue,
    ({ url,base }) =>
      link(url("events"), "← Events & activities", "crumb") +
      `<div class="sectionTitle" ${e.photo ? `style="--section-photo:url(${base}assets/photos/${e.photo}.webp)"` : ""} ${dateAttrs(e)}><div class="k">${e.sample ? "Sample programme · " : ""}<span data-status>Sporting calendar</span></div><h1>${escape(e.title)}</h1>${e.summary ? "<p class=\"intro\">"+escape(e.summary)+"</p>" : ""}</div><section class="section grid"><div><small>When</small><h2>${escape(e.date)}</h2>${e.opens ? "<p>"+e.opens+"–"+e.closes+" · Monrovia time</p>" : ""}</div><div><small>Where</small><h3>${escape(e.venue)}</h3><p>${e.precision === "window" ? "The source lists a programme window. Check the official calendar for individual dates." : "Date listed in the LNOC calendar."}</p>${e.sample ? '<a class="btn primary-action" download href="event.ics">Add sample to calendar</a>' : link(calendar, "Official calendar ↗")}</div></section>`,
  );
  if (e.sample) fs.writeFileSync(path.join(root,"events",e.slug,"event.ics"),calendarFile(e));
}
page(
  "media",
  "Media gallery",
  "Explore eight collections from the LNOC media archive.",
  ({ base }) =>
    heading(
      "Media archive",
      "Gallery",
      "Explore photographs from Liberia’s Olympic delegations, coaching courses and community events.",
    ) +
    toolbar("collections", ["Olympics", "Community", "Development"]) +
    `<div class="tileGrid">${gallery.map((g) => `<a href="${archive}" class="album" data-item data-album data-category="${g.category}">${photo(base,g.photo)}<span><small>${g.category}</small><strong>${escape(g.title)}</strong></span></a>`).join("")}</div>
<dialog aria-labelledby="album-title"><button data-close>Close ×</button><div data-art></div><h2 id="album-title"></h2><p data-caption></p>${link(archive, "View the official photo archive ↗")}<div class="actions"><button data-prev>← Previous</button><button data-next>Next →</button></div></dialog>`,
);
page(
  "about",
  "About LNOC",
  "Liberia’s Olympic history and the work of its national committee.",
  ({ url }) =>
    heading(
      "The committee",
      "Liberia and the Games",
      "LNOC represents Liberia in the Olympic movement and supports the development of sport across the country.",
    ) +
    '<div class="section grid"><div><div class="stat">1955</div>IOC recognition</div><div><div class="stat">1956</div>Liberia’s Olympic debut</div></div>' +
    row(url("leadership"), "Leadership", "The committee") +
    link(official + "about-us/", "About the committee at liberianoc.org ↗"),
);
page(
  "leadership",
  "Leadership",
  "Committee leadership as listed by LNOC.",
  ({ url, base }) =>
    link(url("about"), "← About LNOC", "crumb") +
    heading(
      "The committee",
      "Leadership",
      "Offices listed by the Liberia National Olympic Committee.",
    ) +
    '<div class="portraits">' + leaders
      .map(
        (l) =>
          `<article>${photo(base,l.photo)}<small>${escape(l.role)}</small><h2>${escape(l.name)}</h2></article>`,
      )
      .join("") +
    '</div>' + link(official, "LNOC leadership listing ↗"),
);
page(
  "contact",
  "Contact",
  "Prepare an email enquiry to the committee.",
  () =>
    heading(
      "Get in touch",
      "Contact the committee",
      "Prepare an enquiry in your email application. You can review and send it there.",
    ) +
    `<div class="contact-layout"><aside><small>Committee office</small><h2>Monrovia, Liberia</h2><p>For committee, media and sports enquiries.</p>${link("mailto:asg.lnoc@gmail.com", "asg.lnoc@gmail.com")} ${link("tel:+231886606320", "+231 886 606 320")}</aside><form data-enquiry hidden><label>Your name<input required name="name" autocomplete="name"></label><label>Email address<input required name="email" type="email" autocomplete="email"></label><label>Message<textarea required name="message" rows="4"></textarea></label><button class="btn">Open email draft →</button></form></div>`,
);
page(
  "portal",
  "Meet registration",
  "Explore the existing meet registration demonstration.",
  ({ base }) =>
    heading(
      "Digital services",
      "Meet registration",
      "Choose a role at the desk to follow a registration. This demo stores fictional records in your browser.",
    ) + '<div class="desk-steps"><article><small>Athletes</small><h2>Enter a meet</h2><p>Choose a discipline, save a draft and submit an entry.</p></article><article><small>Federations</small><h2>Review entries</h2><p>Check registrations and recommend athletes for review.</p></article><article><small>Selection officers</small><h2>Build the entry list</h2><p>Review nominations and record selection or reserve decisions.</p></article></div>' + band(base),
);
