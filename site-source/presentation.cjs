const {email}=require("./directories.cjs");
const {eventShowcase}=require('./meets.cjs');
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
  return `<footer class="national-footer"><div class="wrap"><div class="footer-identity"><b>LNOC</b><div>Liberia National Olympic Committee<span>Excellence. Friendship. Respect.</span></div></div><div class="footer-columns">${groups.map(([label,items])=>`<nav aria-label="Footer ${label}"><h2>${label}</h2>${items.map(([route,title])=>link(url(route),title)).join('')}</nav>`).join('')}<div ${home?'id="contact"':''}><h2>Contact LNOC</h2><p>Monrovia, Liberia</p>${link('tel:+231886606320','+231 886 606 320')}${link('mailto:'+email,email)}</div></div><div class="footer-credit"><span>LNOC website concept</span><span>Design & development by <b>Share Computer Services</b></span></div></div></footer>`;
}

function heroHeadline() {
  const lines = ["One nation.", "One Olympic dream."];
  const letterInterval = 90;
  let delay = 80;
  const content = lines.map(line => {
    const words = line.split(" ").map(word => {
      const letters = [...word].map(letter => {
        const glyph = '<span class="typed-glyph" style="--ink-delay:' + delay + 'ms">' + letter + '</span>';
        delay += letterInterval;
        return glyph;
      });
      return '<span class="typed-word">' + letters.join("") + '</span>';
    });
    delay += 350;
    return words.join(" ");
  });
  return '<h1 style="--ink-step:' + letterInterval + 'ms" aria-label="' + lines.join(" ") + '"><span aria-hidden="true">' + content.join("<br>") + '</span></h1>';
}

function homepage({url,link,news,sports,events,photo,escape}) {
  const shortcuts=[['flag','about','Our committee'],['sport','federations','Sports directory'],['calendar','events','Events & meets'],['photo','media','Media gallery']];
  const title=(name,route,action)=>`<div class="pitch-heading"><h2>${name}</h2>${link(url(route),action+' →')}</div>`;
  const story=n=>`<a class="pitch-story" href="${url('news/'+n.slug)}">${photo('',n.photo)}<div><small>${escape(n.category)}</small><h3>${escape(n.title)}</h3><p>${escape(n.summary)}</p><span>Read feature →</span></div></a>`;
  return `<section id="home" class="opening"><picture><source media="(max-width:650px)" srcset="assets/photos/tokyo-mobile.webp"><img src="assets/photos/tokyo-parade.webp" width="1306" height="871" fetchpriority="high" alt="Liberia’s flag bearer leads the delegation at the Tokyo Olympic opening ceremony"></picture><div class="opening-shade"></div><div class="opening-copy wrap"><span class="flag-rule"></span><p class="overline">Liberia National Olympic Committee</p>${heroHeadline()}<p class="opening-intro">Celebrating Liberia’s athletes and the people growing sport across the country.</p><div class="actions">${link(url('about'),'About LNOC →','btn primary-action')}${link(url('portal'),'Meet registration','btn outline-action')}</div></div><span class="photo-credit">Team Liberia · Tokyo 2020</span></section>
<div class="wrap pitch-body"><nav class="shortcut-bar" aria-label="Explore LNOC">${shortcuts.map(([key,route,name])=>`<a href="${url(route)}">${icon(key)}<span>${name}</span><i aria-hidden="true">↗</i></a>`).join('')}</nav>
<section id="news" class="pitch-section">${title('Latest news','news','All news')}<div class="story-grid">${news.filter(n=>n.sample).map(story).join('')}</div></section>
<section id="sports" class="sport-split"><div class="sport-photo">${photo('','track-paris','Joseph Fahnbulleh on the track at Paris 2024')}<span>Paris 2024 · Athletics</span></div><div class="sport-copy"><small>Sport in Liberia</small><h2>Find your sport.</h2><p>Explore Liberia’s disciplines and the federations behind them.</p>${sports.slice(0,3).map(s=>link(url('federations/'+s.slug),s.title+' →')).join('')}${link(url('federations'),'Full sports directory →','directory-link')}</div></section>
${eventShowcase({url,events,escape})}
<section id="about" class="committee-band"><div><small>Our committee</small><h2>Liberia and the Games</h2><p>Liberia made its Olympic debut in 1956. Discover the committee and the people representing the Olympic movement today.</p>${link(url('about'),'Our history →')} <a id="leadership" href="${url('leadership')}">Leadership →</a></div><a id="gallery" class="archive-photo" href="${url('media')}">${photo('','rio-parade','Team Liberia at the Rio opening ceremony')}<span>Explore the archive →</span></a></section></div>`;
}
module.exports={footer,homepage};
