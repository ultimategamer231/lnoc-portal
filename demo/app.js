const roles = {
  athlete: ['Athlete', 'Ari Cole', 'Start Ari’s draft or try Tess Rowan’s correction.'],
  federation: ['Federation officer', 'Jo Lane', 'Recommend athletes and nominate verified competitors.'],
  review: ['LNOC reviewer', 'Sam Reed', 'Verify registrations or request a correction.'],
  selection: ['Selection officer', 'Remi West', 'Review nominations and build the meet entry list.']
};
const stages = ['Draft','Submitted','Recommended','Verified','Nominated','Selected','Reserve','Correction required'];
const disciplines = ["100 m","200 m","400 m","800 m","1,500 m","Long jump","High jump","Shot put"];
const key = 'lnoc-meet-demo-v1';
const clubs = [
  [
    "Monrovia Track Club",
    "Montserrado"
  ],
  [
    "Hillcrest Striders",
    "Bong"
  ],
  [
    "Cedar Valley Athletics",
    "Nimba"
  ],
  [
    "Coastal Flyers",
    "Grand Bassa"
  ],
  [
    "Harbour Runners",
    "Maryland"
  ],
  [
    "Forest Lane Athletics",
    "Lofa"
  ],
  [
    "Riverbend Track Club",
    "Margibi"
  ],
  [
    "Western Heights Athletics",
    "Grand Cape Mount"
  ]
];
const fixtures = [
  ['Ari Cole', '100 m', 'Draft'],
  ['Kai Dean', '200 m', 'Submitted'],
  ['Morgan Gray', '400 m', 'Recommended'],
  ['Lee Finn', '100 m', 'Verified'],
  ['Drew Vale', '200 m', 'Nominated'],
  ['Tess Rowan', '400 m', 'Correction required'],
  ['Nia Wren', '100 m', 'Selected'],
  ['Ellis Hart', '200 m', 'Reserve'],
  ['Mika Shore', '400 m', 'Nominated'],
  ['Robin Day', '200 m', 'Recommended'],
  ["Amara Reed","100 m","Submitted",0],
  ["Saye Moss","800 m","Recommended",5],
  ["Mina Sable","High jump","Verified",2],
  ["Theo Brook","200 m","Nominated",7],
  ["Lela Pine","1,500 m","Selected",4],
  ["Kamara Birch","Shot put","Reserve",1],
  ["Imani Stone","400 m","Correction required",6],
  ["Zuri River","Long jump","Draft",3],
  ["Tamba Fern","200 m","Submitted",1],
  ["Kezia North","1,500 m","Recommended",6],
  ["Rowan Clay","Shot put","Verified",3],
  ["Alina Bell","400 m","Nominated",0],
  ["Ezra Dune","Long jump","Selected",5],
  ["Mara Lake","100 m","Reserve",2],
  ["Sela Finch","800 m","Correction required",7],
  ["Jem Field","High jump","Draft",4],
  ["Dara West","400 m","Submitted",2],
  ["Nuru Reed","Long jump","Recommended",7],
  ["Noel Moss","100 m","Verified",4],
  ["Uma Sable","800 m","Nominated",1],
  ["Eden Stone","High jump","Selected",6],
  ["Petra River","200 m","Reserve",3],
  ["Cleo Fern","1,500 m","Correction required",0],
  ["Asher North","Shot put","Draft",5],
  ["Sage Blake","800 m","Submitted",3],
  ["Tola Lark","High jump","Recommended",0],
  ["Remy Green","200 m","Verified",5],
  ["Faye Clay","1,500 m","Nominated",2],
  ["Elian Bell","Shot put","Selected",7],
  ["Lior Dune","400 m","Reserve",4],
  ["Adia West","Long jump","Correction required",1],
  ["Elise Reed","100 m","Draft",6],
  ["Tayo Moss","1,500 m","Submitted",4],
  ["Lani Sable","Shot put","Recommended",1],
  ["Quinn Brook","400 m","Verified",6],
  ["Kori Pine","Long jump","Nominated",3],
  ["Ansel Birch","100 m","Selected",0],
  ["Hana Stone","800 m","Reserve",5],
  ["Ayla River","High jump","Correction required",2],
  ["Rafi Fern","200 m","Draft",7],
  ["Ren Green","Long jump","Submitted",5],
  ["Jori Clay","100 m","Recommended",2],
  ["Indra Bell","800 m","Verified",7],
  ["Malu Dune","High jump","Nominated",4],
  ["Esi Lake","200 m","Selected",1],
  ["Ilan Finch","1,500 m","Reserve",6],
  ["Aden Field","Shot put","Correction required",3],
  ["Kira West","400 m","Draft",0],
  ["Nori Reed","High jump","Submitted",6],
  ["Veda Moss","200 m","Recommended",3],
  ["Jala Birch","1,500 m","Verified",0],
  ["Yara Stone","Shot put","Nominated",5],
  ["Kato River","400 m","Selected",2],
  ["Luma Fern","Long jump","Reserve",7],
  ["Miro North","100 m","Correction required",4],
  ["Eno Blake","800 m","Draft",1],
  ["Liv Lark","Shot put","Submitted",7],
  ["Orin Green","400 m","Recommended",4],
  ["Zena Clay","Long jump","Verified",1],
  ["Isa Bell","100 m","Nominated",6],
  ["Tala Field","800 m","Selected",3],
  ["Suri West","High jump","Reserve",0],
  ["Bram Reed","200 m","Correction required",5],
  ["Kian Moss","1,500 m","Draft",2],
  ["Neve Sable","100 m","Submitted",0],
  ["Myra Brook","800 m","Recommended",5],
  ["Nila Pine","High jump","Verified",2],
  ["Rena Birch","200 m","Nominated",7],
  ["Etta Stone","1,500 m","Selected",4],
  ["Eira River","Shot put","Reserve",1],
  ["Leon Lark","400 m","Correction required",6],
  ["Dena Green","Long jump","Draft",3],
  ["Ola Clay","200 m","Submitted",1],
  ["Vira Bell","1,500 m","Recommended",6],
  ["Una Dune","Shot put","Verified",3],
  ["Beck Lake","400 m","Nominated",0],
  ["Ravi Finch","Long jump","Selected",5],
  ["Salem Field","100 m","Reserve",2],
  ["Kiri West","800 m","Correction required",7],
  ["Aya Reed","High jump","Draft",4],
  ["Milo Pine","400 m","Submitted",2],
  ["Esme Birch","Long jump","Recommended",7],
  ["Vera Stone","100 m","Verified",4],
  ["Luca River","800 m","Nominated",1],
  ["Olin Fern","High jump","Selected",6],
  ["Maya North","200 m","Reserve",3],
  ["Erin Blake","1,500 m","Correction required",0],
  ["Anya Lark","Shot put","Draft",5],
  ["Evan Green","800 m","Submitted",3],
  ["Koa Clay","High jump","Recommended",0]
];
const correctionNote = 'Your entry lists 400 m. Update your discipline to the 200 m event you requested and submit again.';
const athletePersonas = ['Ari Cole','Tess Rowan',...fixtures.map(([name])=>name).filter(name=>name!=='Ari Cole' && name!=='Tess Rowan').sort()];
let athleteName = athletePersonas[0];
function seed() {
  return fixtures.map(([name,discipline,status,clubIndex=0]) => {
    const history = [name+' · Draft opened'];
    const path = ['Submitted','Recommended','Verified','Nominated'];
    const count = status==='Correction required' ? 2 : ['Selected','Reserve'].includes(status) ? 4 : path.indexOf(status)+1;
    const actors = [name,roles.federation[1],roles.review[1],roles.federation[1]];
    path.slice(0,count).forEach((stage,i)=>history.push(actors[i]+' · '+stage));
    let note = '';
    if(status==='Correction required') note = name==='Tess Rowan' ? correctionNote : 'Please confirm your '+discipline+' entry with your club and resubmit.';
    if(note) history.push(roles.review[1]+' · Correction required · '+note);
    if(['Selected','Reserve'].includes(status)) history.push(roles.selection[1]+' · '+status);
    const [club,county]=clubs[clubIndex];
    return {name,discipline,status,note,history,club,county};
  });
}
let records = seed(), notice = '';
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if(Array.isArray(saved)) {
    records=records.map(sample=>{
      const existing=saved.find(r=>r?.name===sample.name);
      if(existing && stages.includes(existing.status) && disciplines.includes(existing.discipline)
        && typeof existing.note==='string' && Array.isArray(existing.history) && existing.history.every(s=>typeof s==='string')) return {...sample,discipline:existing.discipline,status:existing.status,note:existing.note,history:existing.history};
      return sample;
    });
  }
} catch { /* Fresh fixtures also support private browsing. */ }
function save(message) {
  notice = message;
  try { localStorage.setItem(key, JSON.stringify(records)); }
  catch { notice += ' Progress will last for this tab only.'; }
}
const esc = value => String(value).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app = document.querySelector('#app');
const transitions = {
  submit:['athlete',['Draft','Correction required'],'Submitted','Submit registration'],
  saveDraft:['athlete',['Draft','Correction required'],null,'Save draft'],
  recommend:['federation',['Submitted'],'Recommended','Recommend to LNOC'],
  nominate:['federation',['Verified'],'Nominated','Nominate for meet'],
  verify:['review',['Recommended'],'Verified','Verify registration'],
  correct:['review',['Recommended'],'Correction required','Return for correction'],
  select:['selection',['Nominated'],'Selected','Select for meet'],
  reserve:['selection',['Nominated'],'Reserve','Place on reserve']
};
const icons = {
  athlete:'<circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  federation:'<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',
  review:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="m8 13 3 3 5-6"/>',
  selection:'<path d="m6 3 3 7m9-7-3 7"/><circle cx="12" cy="15" r="6"/>',
  overview:'<rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/>',
  switch:'<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
  flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
};
function icon(id) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>';
}
const brand='<div class="brand"><b>LNOC</b><span>Liberia National<br>Olympic Committee</span></div>';
const demoLabel='<span class="demo-label">Demonstration</span>';
const resetButton='<button class="reset" data-reset>Reset demo</button>';
const tasks={athlete:'My registration',federation:'Federation desk',review:'Registration review',selection:'Selection desk'};
let picked=null,query='',collapsed=false,resetOpener=null;
function badge(status) {
  return '<span class="badge s'+stages.indexOf(status)+'">'+status+'</span>';
}
function home() {
  const cards=Object.entries(roles).map(([role,[title,name,task]])=>
    '<a class="role-card" href="#'+role+'"><span class="symbol">'+icon(role)+'</span><div><strong>'+title+'</strong> <small>'+name+'</small><p>'+task+'</p></div><span class="arrow">→</span></a>').join('');
  return '<main id="main" tabindex="-1" class="entry"><section class="identity">'+brand+'<div class="identity-copy"><p class="eyebrow">Monrovia Invitational 2027</p><h1>Athlete registration<br>&amp; selection desk.</h1><p>Follow an athlete from their first registration to a place on the meet entry list.</p><div class="event-stamp">'+icon('flag')+' Track &amp; field <span> / </span> Monrovia</div></div><div class="lanes" aria-hidden="true"></div></section><section class="access"><div class="entry-tools"><a class="site-return" href="website/index.html">← LNOC website</a>'+demoLabel+resetButton+'</div><div class="access-inner"><p class="eyebrow">Stakeholder portal</p><h2>Choose your role</h2><p>Enter a workspace to try the meet with fictional participants. Each role shares the decisions made in this browser.</p><div class="roles">'+cards+'</div><a class="overview-link" href="#overview">'+icon('overview')+' View meet overview →</a></div></section></main>';
}
function nav() {
  const link=(id,title,symbol)=>'<a href="#'+id+'" title="'+title+'" aria-label="'+title+'" '+(id===currentRole()?'aria-current="page"':'')+'>'+icon(symbol)+'<span>'+title+'</span></a>';
  return brand+'<nav aria-label="Workspace"><small>Workspace</small>'+link('overview','Meet overview','overview')+Object.keys(roles).map(id=>link(id,tasks[id],id)).join('')+link('home','Switch role','switch')+'</nav><div class="side-foot"><a class="site-return" href="website/index.html">LNOC website ↗</a><b>Monrovia Invitational</b><span>Track &amp; field · 2027</span></div>';
}
const lists = {all:'All athletes',Selected:'Entry list',Reserve:'Reserve list'};
let listView='all';
function registerRows(){
  const needle=query.trim().toLowerCase();
  const matches=records.filter(r=>(listView==='all'||r.status===listView) &&
    [r.name,r.club,r.county,r.discipline,r.status].join(' ').toLowerCase().includes(needle));
  return matches.length?table(matches,false):'<p class="empty">No matching athletes in this list.</p>';
}
function overview() {
  const count=status=>records.filter(r=>r.status===status).length;
  const stats=[
    ['Registered athletes',records.length,'athlete'],
    ['Awaiting LNOC review',count('Recommended'),'review'],
    ['Nominated',count('Nominated'),'flag'],
    ['Selected',count('Selected'),'selection']
  ];
  const metrics=stats.map(([label,n,symbol])=>'<div class="stat"><span class="metric-icon">'+icon(symbol)+'</span><span>'+label+'</span><b>'+n+'</b></div>').join('');
  const views=Object.entries(lists).map(([id,label])=>'<button data-list="'+id+'" aria-pressed="'+(listView===id)+'">'+label+' <small>'+(id==='all'?records.length:count(id))+'</small></button>').join('');
  return '<div class="stats">'+metrics+'</div><section class="panel register"><div class="register-head"><h2>Meet register</h2><label>Search register<input id="register-search" type="search" placeholder="Name, club, county, discipline or status" value="'+esc(query)+'"></label></div><div class="list-switch" role="group" aria-label="Register views">'+views+'</div><div id="register-rows">'+registerRows()+'</div></section>';
}
const registerPageSize = 10;
const queuePageSize = 5;
const columns = {name:'Athlete',discipline:'Discipline',status:'Status'};
let pageNumber = 1, sortKey = '', descending = false;
function table(rows,interactive) {
  const pageSize=interactive?queuePageSize:registerPageSize;
  const sorted = rows.slice();
  if(sortKey) {
    sorted.sort((a,b)=>{
      const first=a[sortKey].replaceAll(',',''), second=b[sortKey].replaceAll(',','');
      return first.localeCompare(second,'en',{numeric:true})*(descending?-1:1);
    });
  }
  const pages=Math.max(1,Math.ceil(sorted.length/pageSize));
  pageNumber=Math.min(Math.max(pageNumber,1),pages);
  const start=(pageNumber-1)*pageSize;
  const visible=sorted.slice(start,start+pageSize);
  if(interactive && !visible.includes(records[picked])) picked=records.indexOf(visible[0]);
  const headings=Object.entries(columns).map(([key,label])=>{
    const direction=key===sortKey?(descending?'descending':'ascending'):'none';
    const arrow=key===sortKey?(descending?'↓':'↑'):'↕';
    return '<th scope="col" aria-sort="'+direction+'"><button data-sort="'+key+'">'+label+' <span aria-hidden="true">'+arrow+'</span></button></th>';
  }).join('');
  const body=visible.map(r=>{
    const i=records.indexOf(r),active=interactive&&i===picked;
    const name=interactive?'<button class="record-link" data-pick="'+i+'" aria-pressed="'+active+'">'+r.name+'</button>':'<strong>'+r.name+'</strong><small class="affiliation">'+r.club+' · '+r.county+'</small>';
    return '<tr class="'+(active?'active':'')+'"><td>'+name+'</td><td>'+r.discipline+'</td><td>'+badge(r.status)+'</td></tr>';
  }).join('');
  const pager='<div class="pager"><span role="status">'+(start+1)+'–'+(start+visible.length)+' of '+rows.length+'</span><div><button data-page="-1" aria-label="Previous page" '+(pageNumber===1?'disabled':'')+'>‹</button><span>Page '+pageNumber+' of '+pages+'</span><button data-page="1" aria-label="Next page" '+(pageNumber===pages?'disabled':'')+'>›</button></div></div>';
  return '<div class="table-frame"><div class="table-wrap"><table aria-label="'+(interactive?'Participant queue':'Meet register')+'"><thead><tr>'+headings+'</tr></thead><tbody>'+body+'</tbody></table></div>'+pager+'</div>';
}
function availableActions(role,r) {
  return Object.entries(transitions).filter(([,t])=>t[0]===role&&t[1].includes(r.status));
}
const deskCopy = {
  athlete: ['Registration details','My registration'],
  federation: ['Federation decision','Federation queue'],
  review: ['Registration decision','Applications for review'],
  selection: ['Selection decision','Meet nominations']
};
const guidance = {
  Draft:'Choose your discipline, then submit your registration for federation review.',
  Submitted:'Your federation will check your registration and recommend it to LNOC.',
  Recommended:'An LNOC reviewer will verify your registration or return it with a correction.',
  Verified:'Your federation can now nominate you for the meet.',
  Nominated:'The selection officer will decide your place on the meet roster.',
  Selected:'You have a place on the meet entry list.',
  Reserve:'You have a place on the reserve list.',
  'Correction required':'Read the reviewer’s note, update your registration and submit again.'
};
function historyList(r){
  return '<ol class="record-log">'+r.history.slice().reverse().map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>';
}
function detail(role,i) {
  const r=records[i],actions=availableActions(role,r);
  const initials=r.name.split(' ').map(word=>word[0]).slice(0,2).join('');
  const heading='<div class="identity-strip"><div class="monogram" aria-hidden="true">'+initials+'</div><div><p class="record-label">'+(role==='athlete'?'Athlete profile':'Selected participant')+'</p><h2>'+r.name+'</h2></div></div>';
  const facts=[['Club',r.club],['County',r.county],['Discipline',r.discipline]];
  const note=r.note?'<p class="note"><b>Reviewer note</b><br>'+esc(r.note)+'</p>':'';
  const discipline=role==='athlete'&&actions.length?'<label>Registration discipline<select>'+disciplines.map(d=>'<option '+(d===r.discipline?'selected':'')+'>'+d+'</option>').join('')+'</select></label>':'';
  const correction=role==='review'?'<label>Correction note<input maxlength="180" placeholder="Describe the change needed" aria-describedby="note-help"></label><p id="note-help" class="help">Required when returning a registration.</p>':'';
  const controls=actions.map(([id,t],j)=>'<button data-action="'+id+'" class="'+(j?'':'primary')+'">'+t[3]+'</button>').join('');
  return '<article class="panel detail dossier" data-index="'+i+'" tabindex="-1">'+heading+'<div class="dossier-body"><div class="status-line"><span>Registration status</span>'+badge(r.status)+'</div><dl>'+facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><section class="decision-box"><h3>'+deskCopy[role][0]+'</h3><p class="desk-help">'+guidance[r.status]+'</p>'+note+discipline+correction+(controls?'<div class="actions">'+controls+'</div>':'')+'</section>'+(role==='athlete'?'':'<details><summary>Record history</summary>'+historyList(r)+'</details><button class="queue-return" data-queue-return>↑ Back to queue</button>')+'</div></article>';
}
function workspace(role) {
  if(role==='athlete'){
    const i=records.findIndex(r=>r.name===athleteName);
    const persona='<label class="persona-control">Demo athlete<select id="persona">'+athletePersonas.map(name=>'<option '+(name===athleteName?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';
    return '<section class="panel athlete-tools">'+persona+'<a href="#overview">View meet register →</a></section><div class="athlete-layout">'+detail(role,i)+'<aside class="panel"><h2>Registration activity</h2>'+historyList(records[i])+'</aside></div>';
  }
  const content=queueContent(role);
  const stageGroups={
    federation:[['Submitted','Awaiting recommendation'],['Verified','Ready to nominate']],
    review:[['Recommended','Awaiting review'],['Correction required','Returned for correction']],
    selection:[['Nominated','Awaiting decision'],['Selected','Entry list'],['Reserve','Reserve list']]
  };
  const metrics=stageGroups[role].map(([state,label])=>'<div><span class="stage-dot s'+stages.indexOf(state)+'"></span><span>'+label+'</span><b>'+records.filter(r=>r.status===state).length+'</b></div>').join('');
  return '<div class="desk-summary" aria-label="Meet status totals">'+metrics+'</div><div class="deskgrid officer-layout"><section class="panel queue-panel"><div class="queue-head"><h2>'+deskCopy[role][1]+' <small>'+eligible(role).length+'</small></h2><label class="filter">Search registrations<input id="query" type="search" value="'+esc(query)+'" placeholder="Name, club, county, discipline or status"></label></div><div id="queue">'+content.list+'</div></section><div id="detail">'+content.details+'</div></div>';
}
function eligible(role) {
  return records.filter((r,i)=>role==='athlete'?r.name===athleteName:availableActions(role,r).length);
}
function queueContent(role) {
  const rows=eligible(role).filter(r=>[r.name,r.club,r.county,r.discipline,r.status].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  if(!rows.some(r=>records.indexOf(r)===picked))picked=rows.length?records.indexOf(rows[0]):null;
  return {list:rows.length?table(rows,true):'<p class="empty">'+(query?'No matching registrations. Try another name, discipline or status.':'Your queue is clear. Switch roles to move another record forward.')+'</p>', details:picked===null?'':detail(role,picked)};
}
function currentRole(){return location.hash.slice(1)}
function render(){
  const id=currentRole(),role=Object.hasOwn(roles,id)?id:null;

  let title=role?tasks[role]:'Meet overview';
  if(!role&&id!=='overview'){app.innerHTML=home();document.title='Choose your role · LNOC';return}
  document.title=title+' · LNOC';
  app.innerHTML='<div class="shell '+(collapsed?'compact':'')+'"><aside class="sidebar">'+nav()+'<button data-collapse aria-label="'+(collapsed?'Expand':'Collapse')+' sidebar">'+(collapsed?'»':'« <span>Collapse sidebar</span>')+'</button></aside><div class="canvas"><header><button class="mobile-menu" data-menu aria-label="Open workspace navigation">'+icon('menu')+'</button><span class="crumb">Meet desk &nbsp; / &nbsp; <b>'+title+'</b></span>'+demoLabel+'</header><main id="main" tabindex="-1"><div class="pagehead"><div><p class="eyebrow">Monrovia Invitational 2027</p><h1>'+title+'</h1><p>'+(role?(role==='athlete'?athleteName:roles[role][1])+' · '+roles[role][0]:'Registration and selection progress across the meet.')+'</p></div>'+resetButton+'</div>'+(role?workspace(role):overview())+'</main></div></div>';
}
app.addEventListener('change',e=>{
  if(e.target.id==='persona' && athletePersonas.includes(e.target.value)){
    athleteName=e.target.value;render();document.querySelector('#persona').focus();
  }
});
app.addEventListener('input',e=>{
  if(e.target.id==='register-search'){
    query=e.target.value;pageNumber=1;
    document.querySelector('#register-rows').innerHTML=registerRows();
    return;
  }
  if(e.target.id!=='query')return;
  pageNumber=1; query=e.target.value; const result=queueContent(currentRole());
  document.querySelector('#queue').innerHTML=result.list;
  document.querySelector('#detail').innerHTML=result.details;
});
app.addEventListener('click',e=>{
  const view=e.target.closest('[data-list]');
  if(view){
    listView=view.dataset.list;pageNumber=1;render();
    app.querySelector('[data-list="'+listView+'"]').focus();
    return;
  }
  const sort=e.target.closest('[data-sort]'), page=e.target.closest('[data-page]');
  if(sort || page){
    if(sort){
      descending=sortKey===sort.dataset.sort && !descending;
      sortKey=sort.dataset.sort;
      pageNumber=1;
    } else pageNumber+=Number(page.dataset.page);
    render();
    const selector=sort?'[data-sort="'+sortKey+'"]':'[data-page="'+page.dataset.page+'"]:enabled';
    (app.querySelector(selector)||app.querySelector('[data-page]:enabled'))?.focus();
    return;
  }
  if(e.target.closest('[data-queue-return]')){
    app.querySelector('[data-pick="'+picked+'"]').focus();
    return;
  }
  const pick=e.target.closest('[data-pick]');
  if(pick && matchMedia('(max-width:960px)').matches){picked=Number(pick.dataset.pick);render();app.querySelector('article').focus();return}
  if(pick){picked=Number(pick.dataset.pick);render();app.querySelector('[data-pick="'+picked+'"]').focus();return}
  if(e.target.closest('[data-collapse]')){collapsed=!collapsed;render();app.querySelector('[data-collapse]').focus();return}
  if(e.target.closest('[data-menu]')){drawer.innerHTML='<button data-close>Close menu</button>'+nav();drawer.showModal();return}
  const opener=e.target.closest('[data-reset]');
  if(opener){resetOpener=opener;dialog.returnValue='';dialog.showModal();return}
  const button=e.target.closest('[data-action]');
  if(!button)return;
  const index=Number(button.closest('[data-index]').dataset.index),record=records[index];
  const action=button.dataset.action,[role,allowed,next]=transitions[action];
  if(role!==currentRole()||!allowed.includes(record.status)||(role==='athlete'&&record.name!==athleteName))return;
  const panel=button.closest('article'),input=panel.querySelector('input');
  if(action==='correct'&&!input.value.trim()){input.setCustomValidity('Enter a correction note for the athlete.');input.reportValidity();input.oninput=()=>input.setCustomValidity('');return}
  if(role==='athlete')record.discipline=panel.querySelector('select').value;
  if(action==='correct')record.note=input.value.trim();
  if(action==='verify')record.note='';
  if(next)record.status=next;
  record.history.push((role==='athlete'?athleteName:roles[role][1])+' · '+(next||'Draft saved')+(action==='correct'?' · '+record.note:''));
  save(record.name+' · '+(next||'Draft saved')+'.');render();announce();app.querySelector('main').focus();
});
const dialog=document.querySelector('#confirm'),drawer=document.querySelector('#drawer'),feedback=document.querySelector('#feedback');
let feedbackTimer;
function announce(){
  clearTimeout(feedbackTimer);
  feedback.textContent=notice;
  feedbackTimer=setTimeout(()=>{feedback.textContent=''},6500);
}
document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  document.querySelector('main').focus();
});
drawer.addEventListener('click',e=>{if(e.target.closest('a,button'))drawer.close()});
dialog.addEventListener('close',()=>{if(dialog.returnValue==='reset'){records=seed();athleteName=athletePersonas[0];picked=null;query='';listView='all';pageNumber=1;sortKey='';descending=false;save('Sample registrations restored.');render();announce();app.querySelector('[data-reset]').focus()}else resetOpener?.focus()});
window.addEventListener('hashchange',()=>{if(drawer.open)drawer.close();notice='';announce();picked=null;query='';listView='all';pageNumber=1;sortKey='';descending=false;render();app.querySelector('main').focus();window.scrollTo(0,0)});
render();
