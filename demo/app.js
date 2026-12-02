const roles = {
  athlete: ['Athlete', 'Ari Cole', 'Start Ari’s draft or try Tess Rowan’s correction.'],
  federation: ['Federation officer', 'Jo Lane', 'Recommend athletes and nominate verified competitors.'],
  review: ['LNOC reviewer', 'Sam Reed', 'Verify registrations or request a correction.'],
  selection: ['Selection officer', 'Remi West', 'Review nominations and build the meet entry list.']
};
const stages = ['Draft','Submitted','Recommended','Verified','Nominated','Selected','Reserve','Correction required'];
const disciplines = ['100 m','200 m','400 m'];
const key = 'lnoc-meet-demo-v1';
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
  ['Robin Day', '200 m', 'Recommended']
];
const correctionNote = 'Your entry lists 400 m. Update your discipline to the 200 m event you requested and submit again.';
const athletePersonas = ['Ari Cole','Tess Rowan'];
let athleteName = athletePersonas[0];
function seed() {
  return fixtures.map(([name,discipline,status]) => {
    const history = [name+' · Draft opened'];
    const path = ['Submitted','Recommended','Verified','Nominated'];
    const count = status==='Correction required' ? 2 : ['Selected','Reserve'].includes(status) ? 4 : path.indexOf(status)+1;
    const actors = [name,roles.federation[1],roles.review[1],roles.federation[1]];
    path.slice(0,count).forEach((stage,i)=>history.push(actors[i]+' · '+stage));
    const note = status==='Correction required' ? correctionNote : '';
    if(note) history.push(roles.review[1]+' · Correction required · '+note);
    if(['Selected','Reserve'].includes(status)) history.push(roles.selection[1]+' · '+status);
    return {name,discipline,status,note,history};
  });
}
let records = seed(), notice = '';
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if(Array.isArray(saved)) {
    records=records.map(sample=>{
      const existing=saved.find(r=>r?.name===sample.name);
      if(existing && stages.includes(existing.status) && disciplines.includes(existing.discipline)
        && typeof existing.note==='string' && Array.isArray(existing.history) && existing.history.every(s=>typeof s==='string')) return existing;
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
let picked=null,query='',collapsed=false,roleContext=null,resetOpener=null;
function badge(status) {
  return '<span class="badge s'+stages.indexOf(status)+'">'+status+'</span>';
}
function home() {
  const cards=Object.entries(roles).map(([role,[title,name,task]])=>
    '<a class="role-card" href="#'+role+'"><span class="symbol">'+icon(role)+'</span><div><strong>'+title+'</strong> <small>'+name+'</small><p>'+task+'</p></div><span class="arrow">→</span></a>').join('');
  return '<main id="main" tabindex="-1" class="entry"><section class="identity">'+brand+'<div class="identity-copy"><p class="eyebrow">Monrovia Invitational 2027</p><h1>Athlete registration<br>&amp; selection desk.</h1><p>Follow an athlete from their first registration to a place on the meet entry list.</p><div class="event-stamp">'+icon('flag')+' Track &amp; field <span> / </span> Monrovia</div></div><div class="lanes" aria-hidden="true"></div></section><section class="access"><div class="entry-tools">'+demoLabel+resetButton+'</div><div class="access-inner"><p class="eyebrow">Stakeholder portal</p><h2>Choose your role</h2><p>Enter a workspace to try the meet with fictional participants. Each role shares the decisions made in this browser.</p><div class="roles">'+cards+'</div><a class="overview-link" href="#overview">'+icon('overview')+' View meet overview →</a></div></section></main>';
}
function nav(role) {
  const link=(id,title,symbol)=>'<a href="#'+id+'" title="'+title+'" aria-label="'+title+'" '+(id===currentRole()?'aria-current="page"':'')+'>'+icon(symbol)+'<span>'+title+'</span></a>';
  return brand+'<nav aria-label="Workspace"><small>Workspace</small>'+link('overview','Meet overview','overview')+(role?link(role,tasks[role],role):'')+link('home','Switch role','switch')+'</nav><div class="side-foot"><b>Monrovia Invitational</b><span>Track &amp; field · 2027</span></div>';
}
function entryList(status,title) {
  const subset=records.filter(r=>r.status===status);
  return '<section class="panel"><h2>'+title+' <small>'+subset.length+'</small></h2>'+(subset.length?subset.map(r=>'<div class="roster"><strong>'+r.name+'</strong><span>'+r.discipline+'</span></div>').join(''):'<p class="empty">No athletes on the '+title.toLowerCase()+' yet.</p>')+'</section>';
}
function overview() {
  const counts=stages.map(s=>records.filter(r=>r.status===s).length);
  const stats=[['Registrations',records.length],['Awaiting LNOC review',counts[2]],['Nominated',counts[4]],['Selected',counts[5]]];
  return '<div class="stats">'+stats.map(([label,n])=>'<div class="stat"><span>'+label+'</span><b>'+n+'</b></div>').join('')+'</div><div class="deskgrid"><section class="panel"><h2>Meet register</h2>'+table(records,false)+'</section><div class="stack">'+entryList('Selected','Entry list')+entryList('Reserve','Reserve list')+'</div></div>';
}
function table(rows,interactive) {
  return '<div class="table-wrap"><table><thead><tr><th>Athlete</th><th>Discipline</th><th>Status</th></tr></thead><tbody>'+rows.map(r=>{
    const i=records.indexOf(r),active=interactive&&i===picked;
    return '<tr class="'+(active?'active':'')+'"><td>'+(interactive?'<button class="record-link" data-pick="'+i+'" aria-pressed="'+active+'">'+r.name+'</button>':'<strong>'+r.name+'</strong>')+'</td><td>'+r.discipline+'</td><td>'+badge(r.status)+'</td></tr>';
  }).join('')+'</tbody></table></div>';
}
function availableActions(role,r) {
  return Object.entries(transitions).filter(([,t])=>t[0]===role&&t[1].includes(r.status));
}
function detail(role,i) {
  const r=records[i],actions=availableActions(role,r);
  return '<article class="panel detail" data-index="'+i+'"><p class="eyebrow">Participant record</p><div class="record-head"><h2>'+r.name+'</h2>'+badge(r.status)+'</div><dl><div><dt>Club</dt><dd>Monrovia Track Club</dd></div><div><dt>Discipline</dt><dd>'+r.discipline+'</dd></div></dl>'+
    (r.note?'<p class="note"><b>Reviewer note</b><br>'+esc(r.note)+'</p>':'')+
    (role==='athlete'&&actions.length?'<label>Registration discipline<select>'+disciplines.map(d=>'<option '+(d===r.discipline?'selected':'')+'>'+d+'</option>').join('')+'</select></label>':'')+
    (role==='review'?'<label>Correction note<input maxlength="180" placeholder="Describe the change needed" aria-describedby="note-help"></label><p id="note-help" class="help">Required when returning a registration.</p>':'')+
    '<div class="actions">'+actions.map(([id,t],j)=>'<button data-action="'+id+'" class="'+(j?'':'primary')+'">'+t[3]+'</button>').join('')+'</div><details><summary>Record history</summary><ol>'+r.history.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></details></article>';
}
function eligible(role) {
  return records.filter((r,i)=>role==='athlete'?r.name===athleteName:availableActions(role,r).length);
}
function queueContent(role) {
  const rows=eligible(role).filter(r=>[r.name,r.discipline,r.status].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  if(!rows.some(r=>records.indexOf(r)===picked))picked=rows.length?records.indexOf(rows[0]):null;
  return {list:rows.length?table(rows,true):'<p class="empty">'+(query?'No matching registrations. Try another name, discipline or status.':'Your queue is clear. Switch roles to move another record forward.')+'</p>', details:picked===null?'':detail(role,picked)};
}
function workspace(role) {
  if(role==='athlete')return '<label class="panel persona">Demo athlete<select id="persona">'+athletePersonas.map(name=>'<option '+(name===athleteName?'selected':'')+'>'+name+'</option>').join('')+'</select></label><div class="deskgrid">'+detail(role,records.findIndex(r=>r.name===athleteName))+'<aside class="stack">'+entryList('Selected','Entry list')+entryList('Reserve','Reserve list')+'</aside></div>';
  const content=queueContent(role);
  return '<div class="deskgrid"><section class="panel"><h2>Participant queue <small>'+eligible(role).length+'</small></h2><label class="filter">Search registrations<input id="query" type="search" value="'+esc(query)+'" placeholder="Name, discipline or status"></label><div id="queue">'+content.list+'</div></section><div id="detail">'+content.details+'</div></div>';
}
function currentRole(){return location.hash.slice(1)}
function render(){
  const id=currentRole(),role=Object.hasOwn(roles,id)?id:null;
  if(role)roleContext=role;
  let title=role?tasks[role]:'Meet overview';
  if(!role&&id!=='overview'){app.innerHTML=home();document.title='Choose your role · LNOC';return}
  document.title=title+' · LNOC';
  app.innerHTML='<div class="shell '+(collapsed?'compact':'')+'"><aside class="sidebar">'+nav(roleContext)+'<button data-collapse aria-label="'+(collapsed?'Expand':'Collapse')+' sidebar">'+(collapsed?'»':'« <span>Collapse sidebar</span>')+'</button></aside><div class="canvas"><header><button class="mobile-menu" data-menu aria-label="Open workspace navigation">'+icon('menu')+'</button><span class="crumb">Meet desk &nbsp; / &nbsp; <b>'+title+'</b></span>'+demoLabel+'</header><main id="main" tabindex="-1"><div class="pagehead"><div><p class="eyebrow">Monrovia Invitational 2027</p><h1>'+title+'</h1><p>'+(role?(role==='athlete'?athleteName:roles[role][1])+' · '+roles[role][0]:'Registration and selection progress across the meet.')+'</p></div>'+resetButton+'</div>'+(role?workspace(role):overview())+'</main></div></div>';
}
app.addEventListener('change',e=>{
  if(e.target.id==='persona' && athletePersonas.includes(e.target.value)){
    athleteName=e.target.value;render();document.querySelector('#persona').focus();
  }
});
app.addEventListener('input',e=>{
  if(e.target.id!=='query')return;
  query=e.target.value; const result=queueContent(currentRole());
  document.querySelector('#queue').innerHTML=result.list;
  document.querySelector('#detail').innerHTML=result.details;
});
app.addEventListener('click',e=>{
  const pick=e.target.closest('[data-pick]');
  if(pick){picked=Number(pick.dataset.pick);render();app.querySelector('[data-pick="'+picked+'"]').focus();return}
  if(e.target.closest('[data-collapse]')){collapsed=!collapsed;render();app.querySelector('[data-collapse]').focus();return}
  if(e.target.closest('[data-menu]')){drawer.innerHTML='<button data-close>Close menu</button>'+nav(roleContext);drawer.showModal();return}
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
dialog.addEventListener('close',()=>{if(dialog.returnValue==='reset'){records=seed();athleteName=athletePersonas[0];picked=null;query='';save('Sample registrations restored.');render();announce();app.querySelector('[data-reset]').focus()}else resetOpener?.focus()});
window.addEventListener('hashchange',()=>{if(drawer.open)drawer.close();notice='';announce();picked=null;query='';render();app.querySelector('main').focus();window.scrollTo(0,0)});
render();
