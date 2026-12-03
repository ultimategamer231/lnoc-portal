const responsibilities = [
  ['Athlete development', 'Support the coaches and training opportunities that help athletes progress.', 'news/handball-technical-coaching-course'],
  ['Federation support', 'Work with national sport federations to strengthen their disciplines.', 'federations'],
  ['Olympic representation', 'Represent Liberia and its athletes in the Olympic movement.', 'media'],
  ['Education & values', 'Bring excellence, friendship and respect into community sport.', 'news/2026-olympic-day-celebration']
];

function aboutPage({url,base,link,photo,escape,leaders,official}) {
  const portraits = leaders.map(person => `<article class="officer">
    ${photo(base,person.photo)}
    <div><small>${escape(person.role)}</small><h3>${escape(person.name)}</h3></div>
  </article>`).join('');
  const duties = responsibilities.map(([title,copy,route]) => `<a href="${url(route)}"><h3>${title} <span aria-hidden="true">↗</span></h3><p>${copy}</p></a>`).join('');
  return `<section class="committee-hero">
    <div class="committee-image"><img src="${base}assets/photos/tokyo-parade.webp" width="1306" height="871" alt="Liberia’s delegation carrying the national flag at Tokyo 2020"></div>
    <div class="committee-copy"><small>About LNOC</small><h1>Building sport.<br>Representing Liberia.</h1>
    <p>From local federations to the Olympic Games, the Liberia National Olympic Committee supports the people who develop sport and represent Liberia.</p>
    <div class="actions">${link('#history','Read our history →','btn primary-action')}${link('#leaders','View leadership','btn outline-action')}${link(url('contact'),'Contact LNOC','btn outline-action')}</div></div>
  </section>
  <div class="purpose-strip"><section><h2>Our mission</h2><p>Develop sport in Liberia, support athletes and federations, and uphold the principles of the Olympic movement.</p></section><section><h2>Our vision</h2><p>A Liberia where athletes can excel, federations can thrive and sport brings communities together.</p></section></div>
  <section class="committee-section" id="leaders"><div class="committee-heading"><div><small>Leadership & governance</small><h2>Our leadership</h2></div>${link(url('leadership'),'View full leadership →')}</div>
    <div class="officer-grid">${portraits}</div></section>
  <section class="committee-section"><div class="committee-heading"><div><small>Core responsibilities</small><h2>What we do</h2></div></div><div class="duties">${duties}</div></section>
  <section class="committee-section" id="history"><div class="committee-heading"><div><small>Our history</small><h2>Key milestones</h2></div></div><div class="history-panel"><ol class="milestones"><li><b>1955</b><h3>IOC recognition</h3><p>The International Olympic Committee recognizes Liberia’s national committee.</p></li><li><b>1956</b><h3>Olympic debut</h3><p>Liberia makes its first appearance at the Olympic Games in Melbourne.</p></li></ol><div class="committee-archive">${photo(base,'rio-parade','Liberia’s delegation at Rio 2016')}${link(url('media'),'Explore the Olympic archive →')}</div></div>
  ${link(official+'about-us/','Committee history at liberianoc.org ↗','history-source')}</section>`;
}
module.exports = {aboutPage};
