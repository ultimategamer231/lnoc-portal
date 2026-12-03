// Shared presentation components for the public site.
const paths = {
  flag: '<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
  sport: '<circle cx="15" cy="4" r="2"/><path d="m6 11 4-4 5 2 3 4h3M12 10l-3 5 5 2-2 5M8 16l-5 5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-14 4h4"/>',
  photo: '<rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 18 5-5 4 3 4-6 5 7"/>'
};
function icon(key){return `<svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`}

function footer({url,link,home}) {
  const groups = [
    ['Organization',[['about','About LNOC'],['leadership','Leadership'],['federations','Federations & sports']]],
    ['Explore',[['news','Newsroom'],['events','Events calendar'],['media','Media gallery']]],
    ['Resources',[['portal','Meet registration'],['contact','Committee enquiries']]]
  ];
  return `<footer class="national-footer"><div class="wrap"><div class="footer-identity"><b>LNOC</b><div>Liberia National Olympic Committee<span>Excellence. Friendship. Respect.</span></div></div><div class="footer-columns">${groups.map(([label,items])=>`<nav aria-label="Footer ${label}"><h2>${label}</h2>${items.map(([route,title])=>link(url(route),title)).join('')}</nav>`).join('')}<div ${home?'id="contact"':''}><h2>Contact LNOC</h2><p>Monrovia, Liberia</p>${link('tel:+231886606320','+231 886 606 320')}${link('mailto:asg.lnoc@gmail.com','asg.lnoc@gmail.com')}</div></div><div class="footer-credit"><span>LNOC website concept</span><span>Design & development by <b>Corex Digital Solutions</b></span></div></div></footer>`;
}

function homepage({url,link,news,sports,events,photo,escape}) {
  const shortcuts=[['flag','about','Our committee'],['sport','federations','Sports directory'],['calendar','events','Events & meets'],['photo','media','Media gallery']];
  const title=(name,route,action)=>`<div class="pitch-heading"><h2>${name}</h2>${link(url(route),action+' →')}</div>`;
  const story=n=>`<a class="pitch-story" href="${url('news/'+n.slug)}">${photo('',n.photo)}<div><small>${escape(n.category)}</small><h3>${escape(n.title)}</h3><p>${escape(n.summary)}</p><span>Read feature →</span></div></a>`;
  return `<section id="home" class="opening"><picture><source media="(max-width:650px)" srcset="assets/photos/tokyo-mobile.webp"><img src="assets/photos/tokyo-parade.webp" width="1306" height="871" fetchpriority="high" alt="Liberia’s flag bearer leads the delegation at the Tokyo Olympic opening ceremony"></picture><div class="opening-shade"></div><div class="opening-copy wrap"><span class="flag-rule"></span><p class="overline">Liberia National Olympic Committee</p><h1>One nation.<br>One Olympic dream.</h1><p class="opening-intro">Celebrating Liberia’s athletes and the people growing sport across the country.</p><div class="actions">${link(url('about'),'About LNOC →','btn primary-action')}${link(url('portal'),'Meet registration','btn outline-action')}</div></div><span class="photo-credit">Team Liberia · Tokyo 2020</span></section>
<div class="wrap pitch-body"><nav class="shortcut-bar" aria-label="Explore LNOC">${shortcuts.map(([key,route,name])=>`<a href="${url(route)}">${icon(key)}<span>${name}</span><i aria-hidden="true">↗</i></a>`).join('')}</nav>
<section id="news" class="pitch-section">${title('Latest news','news','All news')}<div class="story-grid">${news.filter(n=>n.sample).map(story).join('')}</div></section>
<section id="sports" class="sport-split"><div class="sport-photo">${photo('','track-paris','Joseph Fahnbulleh on the track at Paris 2024')}<span>Paris 2024 · Athletics</span></div><div class="sport-copy"><small>Sport in Liberia</small><h2>Find your sport.</h2><p>Explore Liberia’s disciplines and the federations behind them.</p>${sports.slice(0,3).map(s=>link(url('federations/'+s.slug),s.title+' →')).join('')}${link(url('federations'),'Full sports directory →','directory-link')}</div></section>
<section id="events" class="pitch-section">${title('Events & meets','events','Full calendar')}${events.filter(e=>e.featured).map(e=>`<a class="pitch-event" href="${url('events/'+e.slug)}"><small>${escape(e.date)}</small><strong>${escape(e.title)}</strong><span>${escape(e.venue)}</span><b aria-hidden="true">→</b></a>`).join('')}</section>
<section id="about" class="committee-band"><div><small>Our committee</small><h2>Liberia and the Games</h2><p>Liberia made its Olympic debut in 1956. Discover the committee and the people representing the Olympic movement today.</p>${link(url('about'),'Our history →')} <a id="leadership" href="${url('leadership')}">Leadership →</a></div><a id="gallery" class="archive-photo" href="${url('media')}">${photo('','rio-parade','Team Liberia at the Rio opening ceremony')}<span>Explore the archive →</span></a></section></div>`;
}
module.exports={footer,homepage};
