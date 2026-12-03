const email = "info@liberianoc.org";
const phone = "+231 886 606 320";
const maps = "https://www.google.com/maps/search/?api=1&query=Liberia+National+Olympic+Committee+Randall+Street+Monrovia+Liberia";
const boardImage = (base,file) => base+"assets/boards/"+file+".webp";

function hero(base, label, title, description, image) {
  return `<section class="directory-hero"><div><small>${label}</small><h1>${title}</h1><p>${description}</p></div><img src="${boardImage(base,image)}" width="480" height="220" alt=""></section>`;
}
function discovery(label, filters) {
  return `<div class="discovery" data-tools><label>Search ${label}<input id="query" type="search" placeholder="Search ${label}…"></label><div class="chips" role="group" aria-label="Filter ${label}">${filters.map(([value,name],i)=>`<button type="button" data-chip="${value}" aria-pressed="${i===0}">${name}</button>`).join('')}</div><output id="count" aria-live="polite"></output></div>`;
}
function pathways(url) {
  return `<nav class="pathway-links" aria-label="Participation pathways">${[['portal','Meet registration','Explore the meet desk'],['federations','Federation support','Find a sport or association'],['events','Competition calendar','Browse dates and venues']].map(([route,title,copy])=>`<a href="${url(route)}"><strong>${title} →</strong><span>${copy}</span></a>`).join('')}</nav>`;
}
function sportDirectory({base,url,link,escape,sports}) {
  const cards=sports.map(s=>{
    const team=['football','basketball','handball','volleyball'].includes(s.slug);
    const tags=['Olympic sports',team?'Team sports':'Individual sports',s.organization?'Federations':''].filter(Boolean);
    const src=s.slug==='handball'?base+'assets/photos/handball.webp':boardImage(base,s.slug);
    return `<a class="sport-file" data-item data-tags="${tags.join('|')}" href="${url('federations/'+s.slug)}"><img src="${src}" loading="lazy" width="240" height="130" alt=""><div><h2>${escape(s.title)}</h2><p>${escape(s.organization||'Sport discipline')}</p><span>Explore →</span></div></a>`;
  }).join('');
  const filters=['All','Olympic sports','Team sports','Individual sports','Federations'].map(s=>[s,s]);
  return hero(base,'Sports & federations','Explore Sport in Liberia','Find your discipline, connect with a federation and discover how to participate.','sports-hero')+discovery('sports',filters)+`<div class="sports-layout"><div class="sports-grid">${cards}</div><aside class="development-feature"><small>Athlete development</small><h2>From training to Team Liberia</h2><p>Meet the committee supporting Liberia’s athletes and federations.</p>${link(url('about'),'About LNOC →','btn primary-action')}</aside></div>`+pathways(url);
}
function eventsDirectory({base,url,link,escape,events,samples,dateAttrs}) {
  const filters=[['All','All'],['Current / scheduled','Upcoming'],['Past date','Past'],['Federations','Federations'],['Training','Training'],['Olympic movement','Olympic movement']];
  const workshop = events.find(e => e.slug === 'handball-technical-coaching');
  const ordered = [...samples, ...(workshop ? [workshop] : []), ...events.filter(e => e !== workshop)];
  const cards=ordered.map((e,i)=>{
    const name=e.title.toLowerCase();
    const tags=[/federation/.test(name)?'Federations':'',/training|coaching|camp/.test(name)?'Training':'',/olympic/.test(name)?'Olympic movement':''].filter(Boolean);
    const photos={'national-athletics-trials':'featured-national-athletics-trials','olympic-day-community-run':'olympic-day-community-run','basketball-development-camp':'basketball-development-camp','federation-strategy-meeting':'federation-strategy-meeting','handball-technical-coaching':'technical-coaching-workshop'};
    const pic=photos[e.slug];
    const date = new Date(e.start + 'T12:00:00Z');
    const badge = pic ? '<span class="event-stamp" aria-hidden="true"><b>'+date.toLocaleString('en',{month:'short',timeZone:'UTC'})+'</b>'+date.getUTCDate()+'</span>' : '';
    return `<article class="event-file ${i===0?'main-event':pic?'pictured-event':'calendar-entry'}" data-item data-tags="${tags.join('|')}" ${dateAttrs(e)}>${badge}${pic?`<img src="${boardImage(base,pic)}" width="400" height="190" alt="" loading="lazy">`:''}<div><small>${i===0?'Featured · ':''}${e.sample?'Sample programme':'LNOC calendar'} · <span data-status>Listed date</span></small><time>${escape(e.date)}</time><h2>${escape(e.title)}</h2><p>${escape(e.venue)}${e.opens?' · '+e.opens+'–'+e.closes:''}</p>${e.summary?'<p>'+escape(e.summary)+'</p>':''}<div class="event-actions">${link(url('events/'+e.slug),'Event details →','btn')}${i===0?`<a class="calendar-action" download href="${e.slug}/event.ics">Add to calendar</a>`:''}</div></div></article>`;
  }).join('');
  return hero(base,'Events & meets','Upcoming Events & Meets','Discover competitions, Olympic activities, federation events and coaching workshops across Liberia.','hero-athlete')+discovery('events',filters)+'<div class="events-grid">'+cards+'</div>'+pathways(url);
}
const contactIcons = {
  "Our office": "<path d=\"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>",
  "Phone": "<path d=\"M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z\"/>",
  "Email": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/>",
  "Office hours": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 6v6l4 2\"/>"
};
function officeRow(label, value) {
  return `<div class="office-row"><dt><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${contactIcons[label]}</svg>${label}</dt><dd>${value}</dd></div>`;
}
function contactPage({base,link}) {
  return `<section class="contact-banner"><div><h1>Contact Us</h1><p>Get in touch with the Liberia National Olympic Committee.</p></div></section>
<div class="enquiry-layout"><section class="message-panel"><h2>Send us a message</h2><p>Have a question about sport, a partnership or the meet desk? Prepare your enquiry and send it from your email app.</p><form data-enquiry hidden><div class="paired-fields"><label>Full name<input required name="name" autocomplete="name"></label><label>Email address<input required name="email" type="email" autocomplete="email"></label></div><label>Subject<select name="subject" required><option value="">Choose a subject</option><option>General enquiry</option><option>Partnerships</option><option>Sports and federations</option><option>Meet registration</option><option>Media enquiry</option></select></label><label>Your message<textarea required name="message" rows="5"></textarea></label><button class="btn primary-action">Open email draft →</button><output data-draft-status aria-live="polite"></output></form></section>
<aside class="office-panel"><h2>Contact information</h2><dl>${officeRow("Our office","LNOC Headquarters<br>Randall Street, Monrovia")}${officeRow("Phone",link("tel:+231886606320",phone))}${officeRow("Email",link("mailto:"+email,email))}${officeRow("Office hours","Monday–Friday · 8:00 AM–5:00 PM<br><small>Illustrative office hours</small>")}</dl></aside></div>
<section class="visit-map" id="office-map" aria-label="Office location"><div class="map-address"><small>Visit LNOC</small><h2>Find our office</h2><p>Randall Street<br>Monrovia, Liberia</p>${link(maps,"Open in Google Maps ↗","btn")}</div><div class="map-canvas"><img src="${boardImage(base,"monrovia")}" width="433" height="280" alt="Illustrated map of Monrovia" loading="lazy"><button class="btn map-toggle" type="button" hidden data-map-src="https://maps.google.com/maps?q=Randall%20Street%2C%20Monrovia%2C%20Liberia&amp;z=15&amp;output=embed">Explore street map</button></div></section>`;
}
module.exports={email,phone,sportDirectory,eventsDirectory,contactPage};
