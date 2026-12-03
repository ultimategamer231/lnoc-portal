const samples = require('./sample-meets.json');

function eventShowcase({ url, events, escape }) {
  const pastCandidates = events.filter(e => e.featured);
  function card(e, index, archived = false) {
    const month = new Date(e.start+'T12:00:00Z').toLocaleString('en',{month:'short',timeZone:'UTC'});
    const date = '<span class="date-tile"><b>'+Number(e.start.slice(-2))+'</b><span>'+month+'</span></span>';
    const feature = index===0 && !archived;
    const image = e.photo || (e.slug.includes('handball')?'handball':'olympic-day');
    const detail = url('events/'+e.slug);
    const category = e.category || 'LNOC calendar';
    return `<article class="meet-card ${feature?'meet-lead':''}" data-meet-end="${e.end}" data-federation="${e.type==='Federations'}" data-archive="${archived}" ${archived?'hidden':''}>
<div class="meet-visual"><img src="assets/photos/${image}.webp" width="455" height="238" loading="lazy" alt="">${date}</div>
<div class="meet-copy"><small>${escape(category)}</small><h3><a href="${detail}">${escape(e.title)}</a></h3><div class="meet-venue">${escape(e.venue)}</div><p>${escape(e.summary || e.date)}</p>
<div class="meet-meta">${e.opens ? '<span>'+e.opens+'–'+e.closes+'</span>':''}<span>${escape(e.type || 'Archive')}</span></div>
${feature ? '<div class="actions"><a class="btn primary-action" href="'+detail+'">Event details →</a><a class="calendar-action" download href="events/'+e.slug+'/event.ics">Add to calendar</a></div>' : ''}</div></article>`;
  }
  return `<section id="events" class="meet-showcase"><div class="meet-intro"><span class="k">Events &amp; meets</span><h2>Upcoming Events &amp; Meets</h2><p>National competitions, coaching courses and federation events across Liberia.</p></div>
<div class="meet-controls"><div data-meet-filters hidden aria-label="Filter featured meets" role="group">${['All','Upcoming','Past','Federations'].map((f,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+f+'</button>').join('')}</div><a href="${url('events')}" class="calendar-action">View full calendar →</a></div>
<p class="meet-note" data-meet-note aria-live="polite">August 2027 · Sample programme</p><div class="meet-grid">${samples.map((e,i)=>card(e,i)).join('')}${pastCandidates.map((e,i)=>card(e,i,true)).join('')}</div></section>`;
}
function calendarFile(e) {
  const day=e.start.replaceAll('-','');
  const sanitize=s=>s.replaceAll('\\','\\\\').replaceAll(',','\\,').replaceAll(';','\\;').replace(/\r?\n/g,'\\n');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Corex//LNOC showcase//EN','BEGIN:VEVENT','UID:'+e.slug+'-'+day+'@lnoc.example','DTSTAMP:20261203T000000Z','DTSTART:'+day+'T'+e.opens.replace(':','')+'00Z','DTEND:'+day+'T'+e.closes.replace(':','')+'00Z','SUMMARY:'+sanitize('Sample event — '+e.title),'LOCATION:'+sanitize(e.venue),'DESCRIPTION:'+sanitize('Illustrative programme. '+e.summary),'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
module.exports={samples,eventShowcase,calendarFile};
