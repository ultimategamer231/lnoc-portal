const roles = {
  athlete: ['Athlete', 'Ari Cole', 'Edit your discipline and submit your registration.'],
  federation: ['Federation officer', 'Jo Lane', 'Recommend athletes and nominate verified competitors.'],
  review: ['LNOC reviewer', 'Sam Reed', 'Verify registrations or request a correction.'],
  selection: ['Selection officer', 'Remi West', 'Review nominations and build the meet entry list.']
};
const stages = ['Draft','Submitted','Recommended','Verified','Nominated','Selected','Reserve','Correction required'];
const disciplines = ['100 m','200 m','400 m'];
const key = 'lnoc-meet-demo-v1';
function seed() {
  return ['Ari Cole','Kai Dean','Morgan Gray','Lee Finn','Drew Vale'].map((name,i) => ({
    name, discipline: disciplines[i % 3], status: stages[i], note: '',
    history: [i === 0 ? 'Registration draft opened' : 'Sample record opened at ' + stages[i].toLowerCase()]
  }));
}
let records = seed(), notice = '';
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved) && saved.length === 5 && saved.every((r,i) => r?.name === records[i].name && stages.includes(r.status) && disciplines.includes(r.discipline) && Array.isArray(r.history))) records = saved;
} catch { /* Fresh fixtures also support private browsing. */ }
function save(message) {
  notice = message;
  try { localStorage.setItem(key, JSON.stringify(records)); }
  catch { notice += ' Progress will last for this tab only.'; }
}
const esc = value => String(value).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app = document.querySelector('#app');
function cards() {
  return Object.entries(roles).map(([id,[title,name,task]]) =>
    '<a class="role" href="#'+id+'"><small>'+name+'</small><strong>'+title+' <span>↗</span></strong><p>'+task+'</p></a>').join('');
}
function list(entries,empty) {
  return entries.map(r => '<div class="row"><div><strong>'+r.name+'</strong><p>Track &amp; field · '+r.discipline+'</p></div><span class="tag">'+r.status+'</span></div>').join('') || '<p class="empty">'+empty+'</p>';
}
function home() {
  return '<section class="hero"><div class="intro"><span class="eyebrow">Track &amp; field &nbsp; / &nbsp; Monrovia</span><h1>Invitational<br>meet desk.</h1><p>Take an athlete from registration to the starting line. Choose a participant below to try their part.</p></div><div class="poster"><div class="oval"></div><b>MONROVIA &nbsp; / &nbsp; INVITATIONAL 2027</b></div></section><div class="wrap"><div class="sectionhead"><h2>Choose your role</h2><span class="hint">One meet · Four perspectives</span></div><div class="roles">'+cards()+'</div><div class="board"><section class="panel"><h3>Meet register</h3>'+list(records,'')+'</section>'+entriesPanel()+'</div></div>';
}
function entriesPanel() {
  return '<section class="panel"><div class="meta">Monrovia Invitational</div><h3>Entry list</h3>'+list(records.filter(r=>r.status==='Selected'),'Selected athletes will appear here.')+'<div class="meta">Reserve list</div>'+list(records.filter(r=>r.status==='Reserve'),'No reserves yet.')+'</section>';
}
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
const tasks = {
  federation:'Athletes in your federation',review:'Registration queue',selection:'Meet nominations'
};
function recordPanel(r,i,role) {
  let available = Object.entries(transitions).filter(([,t])=>t[0]===role && t[1].includes(r.status));
  return '<article class="panel" data-index="'+i+'"><div class="sectionhead"><h3>'+r.name+'</h3><span class="tag">'+r.status+'</span></div><p>Monrovia Track Club · '+r.discipline+'</p>'+
    (r.note?'<p class="note"><strong>Reviewer note</strong><br>'+esc(r.note)+'</p>':'')+
    (role==='athlete'&&available.length?'<label>Discipline<br><select>'+disciplines.map(d=>'<option '+(d===r.discipline?'selected':'')+'>'+d+'</option>').join('')+'</select></label>':'')+
    (role==='review'&&available.length?'<label>Correction note <small>(required for a return)</small><br><input maxlength="180" placeholder="What needs to change?"></label>':'')+
    '<div class="bar">'+available.map(([id,t],j)=>'<button data-action="'+id+'" class="'+(j?'':'primary')+'">'+t[3]+'</button>').join('')+'</div>'+
    '<details><summary>Record history</summary><ol class="history">'+r.history.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></details></article>';
}
function workspace(role) {
  const [title,name]=roles[role];
  let active=records.filter((r,i)=>role==='athlete'?i===0:Object.values(transitions).some(t=>t[0]===role&&t[1].includes(r.status)));
  return '<section class="workhead"><a href="#home">← Switch role</a><h1>'+title+'</h1><p>'+name+' &nbsp; / &nbsp; Monrovia Invitational</p></section><div class="wrap board"><section><h2>'+(tasks[role]||'My registration')+'</h2>'+
    (active.map(r=>recordPanel(r,records.indexOf(r),role)).join('')||'<p class="panel">Your queue is clear. Switch roles to move another record forward.</p>')+
    '</section><aside>'+entriesPanel()+'<div class="panel"><h3>Meet progress</h3>'+list(records,'')+'</div></aside></div>';
}
function currentRole(){return location.hash.slice(1)}
function render() {
  const role=currentRole();
  app.innerHTML=(notice?'<p role="status" class="notice">'+esc(notice)+'</p>':'')+(Object.hasOwn(roles,role)?workspace(role):home());
}
app.addEventListener('click',e=>{
  const button=e.target.closest('[data-action]');
  if(!button)return;
  const panel=button.closest('[data-index]'), index=Number(panel.dataset.index), record=records[index];
  const action=button.dataset.action,[role,allowed,next,label]=transitions[action];
  if(role!==currentRole()||!allowed.includes(record.status)||(role==='athlete'&&index!==0))return;
  const input=panel.querySelector('input');
  if(action==='correct'&&!input.value.trim()){input.setCustomValidity('Enter a correction note for the athlete.');input.reportValidity();input.oninput=()=>input.setCustomValidity('');return}
  if(role==='athlete')record.discipline=panel.querySelector('select').value;
  if(action==='correct')record.note=input.value.trim();
  if(action==='verify')record.note='';
  if(next)record.status=next;
  record.history.push(roles[role][1]+' · '+(next||'Draft saved')+(action==='correct'?' · '+record.note:''));
  save(record.name+' · '+(next||'Draft saved')+'.');render();
});
const dialog=document.querySelector('dialog');
document.querySelector('#reset').onclick=()=>{dialog.returnValue='';dialog.showModal()};
dialog.onclose=()=>{if(dialog.returnValue==='reset'){records=seed();save('Sample records restored.');render()}};
window.addEventListener('hashchange',()=>{notice='';render();window.scrollTo(0,0)});
render();
