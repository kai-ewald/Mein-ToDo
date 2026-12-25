"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 list:'<path d="m3 6 2 2 4-4M3 13l2 2 4-4M3 20l2 2 4-4M12 6h9M12 13h9M12 20h9"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10H3z"/>',
 archive:'<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v12h14V8m-9 4h4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-.8 2.4-2.4 1-2.4-.7-1.6 2.8 1.8 1.8v2.5L1.8 15l1.6 2.8 2.4-.7 2.4 1L9 21h3l.8-2.9 2.4-1 2.4.7 1.6-2.8-1.8-2.2v-2.5l1.8-1.8-1.6-2.8-2.4.7-2.4-1L12 3z" transform="translate(1 0)"/>',
 inbox:'<path d="M3 12 6 4h12l3 8v7H3zM3 12h5l2 3h4l2-3h5"/>',
 briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18m-11 0v3h4v-3"/>',
 laptop:'<rect x="4" y="4" width="16" height="12" rx="1"/><path d="M4 16 2 20h20l-2-4"/>',
 user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
 hourglass:'<path d="M6 3h12M6 21h12M7 3v3c0 3 2 4 5 6-3 2-5 3-5 6v3m10-18v3c0 3-2 4-5 6 3 2 5 3 5 6v3"/>',
 arrow:'<path d="m15 18-6-6 6-6"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 clip:'<path d="m8 13 7-7a3 3 0 0 1 4 4l-9 9a5 5 0 0 1-7-7l10-10"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
 note:'<path d="M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5"/>',
 flag:'<path d="M5 22V3h14l-3 5 3 5H5"/>',
 repeat:'<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
 trash:'<path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-3m-6 7 6 3"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 up:'<path d="m6 15 6-6 6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 edit:'<path d="m4 16 12-12 4 4L8 20H4zM14 6l4 4"/>',
 file:'<path d="M6 3h9l4 4v14H6zM15 3v5h4M9 13h7m-7 4h7"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 17v4h16v-4"/>',
 mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
 print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z"/>'
};
const ico=n=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||icons.list)+'</svg>';
function iconsInit(root=document){root.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=ico(x.dataset.icon))}
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const id=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const norm=s=>String(s??'').trim();
const today=()=>dateKey(new Date());
function dateKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function parseDate(s){return new Date(s+'T12:00:00')}
function addDays(s,n){let d=parseDate(s);d.setDate(d.getDate()+n);return dateKey(d)}
function human(s){return s?parseDate(s).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}):''}
function stamp(){return new Date().toISOString()}
const palette=[['#64748b','#edf1f6','inbox'],['#245ad6','#e8efff','briefcase'],['#14815d','#e3f6ed','home'],['#7556c6','#f0eafe','laptop'],['#167f9d','#e1f3f8','user'],['#ad650d','#fff2dd','hourglass']];
const defaults=[
 {id:'inbox',name:'Unsortiert',scope:'privat',icon:'inbox',color:0,hidden:false},
 {id:'work',name:'Firma / Arbeit',scope:'arbeit',icon:'briefcase',color:1,hidden:false},
 {id:'home',name:'Zu Hause',scope:'privat',icon:'home',color:2,hidden:false},
 {id:'office',name:'Büro zu Hause',scope:'privat',icon:'laptop',color:3,hidden:false},
 {id:'private',name:'Privat',scope:'privat',icon:'user',color:4,hidden:false}
];
function initial(){return {version:1,tasks:[],categories:structuredClone(defaults),projects:[],templates:[],settings:{name:'',sort:'priority',waitingTile:true}}}
let s=initial(),db,view={type:'home'},previous={type:'home'},saveChain=Promise.resolve(),filter='all',query='',sortOverride='',toastTimer,undoFn,formDraft=null,installPrompt=null,calendarDraft=null,activePicker=null,pickerGraceUntil=0,hiddenSince=null,autoArchiveBusy=false,renderedDay='';
const main=$('#main'),dialog=$('#dialog'),modal=$('#modal-content');
function dbOpen(name='mein-todo-v1',store='data',auto=false){return new Promise((resolve,reject)=>{let r=indexedDB.open(name,1);r.onupgradeneeded=()=>r.result.createObjectStore(store,auto?{autoIncrement:true}:undefined);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function readState(){return new Promise((resolve,reject)=>{let r=db.transaction('data','readonly').objectStore('data').get('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function persist(){let snap=structuredClone(s);saveChain=saveChain.catch(()=>{}).then(()=>new Promise((resolve,reject)=>{let tx=db.transaction('data','readwrite');tx.objectStore('data').put(snap,'state');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)}));return saveChain}
async function commit(message,undo){try{await persist();render();if(message)toast(message,undo)}catch(e){try{s=await readState()||initial()}catch{}render();toast('Speichern fehlgeschlagen. Bitte Speicherplatz prüfen und eine Sicherung erstellen.');console.error(e)}}
function toast(message,undo){clearTimeout(toastTimer);undoFn=undo||null;let t=$('#toast');if(dialog.open){let inline=modal.querySelector('.modal-notice');if(!inline){inline=document.createElement('div');inline.className='modal-notice';inline.setAttribute('role','status');modal.insertBefore(inline,modal.children[1]||null)}inline.textContent=message}t.innerHTML='<span>'+esc(message)+'</span>'+(undo?'<button data-action="undo">Rückgängig</button>':'');t.style.display='flex';toastTimer=setTimeout(()=>{t.style.display='none';undoFn=null},undo?9000:4500)}
function category(t){return s.categories.find(c=>c.id===t.cat)||s.categories[0]}
function project(t){return s.projects.find(p=>p.id===t.project)}
function active(t){return !t.archived}
function open(t){return active(t)&&!t.done}
function late(t){return open(t)&&!!t.due&&t.due<today()}
function dueNow(t){return open(t)&&((!!t.due&&t.due===today())||(t.wait&&!!t.review&&t.review<=today()))}
function waitScope(t){return t.waitScope||category(t).scope||'privat'}
function taskBy(i){return s.tasks.find(t=>t.id===i)}
function niceDay(){return new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}
function nav(type,extra={}){if(view.type!==type)previous=view;view={type,...extra};filter='all';query='';sortOverride='';render();window.scrollTo(0,0)}
function head(title,extra=''){return '<div class="page-head"><button class="back" data-action="back" aria-label="Zurück">'+ico('arrow')+'</button><h1>'+esc(title)+'</h1><span class="spacer"></span>'+extra+'</div>'}
function empty(title,body,icon='list'){return '<div class="empty">'+ico(icon)+'<strong>'+esc(title)+'</strong><p>'+esc(body)+'</p></div>'}
function actionButton(label,action,icon,extra=''){return '<button class="secondary" data-action="'+action+'" '+extra+'>'+ico(icon)+esc(label)+'</button>'}
function tile({name,icon,color,count,action,extra='',subtitle}){let [accent,tint]=palette[color]||palette[0];return '<button class="tile" data-action="'+action+'" '+extra+' style="--accent:'+accent+';--tint:'+tint+'"><div class="tile-top"><span class="tile-icon">'+ico(icon)+'</span><span class="count">'+count+'</span></div><div><b>'+esc(name)+'</b><small>'+esc(subtitle||'Offene Aufgaben')+'</small></div></button>'}
function home(){let n=s.tasks.filter(dueNow).length,l=s.tasks.filter(late).length,d=s.tasks.filter(t=>t.done&&t.doneAt&&dateKey(new Date(t.doneAt))===today()).length;return '<h1 class="greeting">'+(s.settings.name?'Hallo, '+esc(s.settings.name)+'!':'Deine Aufgaben')+'</h1><p class="subtle">'+esc(niceDay())+'</p><div class="summary"><button class="stat" data-action="today"><span class="value" style="color:var(--blue)">'+n+'</span><span class="label">Heute</span></button><button class="stat" data-action="late"><span class="value" style="color:var(--red)">'+l+'</span><span class="label">Überfällig</span></button><button class="stat" data-action="doneToday"><span class="value" style="color:var(--green)">'+d+'</span><span class="label">Heute erledigt</span></button></div><div class="section-head"><h2>Meine Bereiche</h2><button class="quiet" data-action="settings">Anpassen</button></div><div class="tiles">'+s.categories.filter(c=>!c.hidden).map(c=>tile({name:c.name,icon:c.icon,color:c.color,count:s.tasks.filter(t=>open(t)&&!t.wait&&t.cat===c.id).length,action:'category',extra:'data-id="'+esc(c.id)+'"'})).join('')+(s.settings.waitingTile!==false?tile({name:'Warten auf …',icon:'hourglass',color:5,count:s.tasks.filter(t=>open(t)&&t.wait).length,action:'waiting',subtitle:'Offene Vorgänge'}):'')+'</div>'}
function waiting(){return head('Warten auf …')+'<div class="tiles">'+['arbeit','privat'].map((w,i)=>tile({name:i?'Privat':'Arbeit',icon:i?'home':'briefcase',color:i?2:1,action:'waitScope',extra:'data-id="'+w+'"',count:s.tasks.filter(t=>open(t)&&t.wait&&waitScope(t)===w).length,subtitle:'Offene Vorgänge'})).join('')+'</div><p class="help">Mit einer Wiedervorlage erscheint eine wartende Aufgabe am vorgesehenen Tag wieder unter „Heute“.</p>'}
function scopeTasks(){
 let ts=s.tasks;
 switch(view.type){
 case 'all':return ts.filter(active);
 case 'category':return ts.filter(t=>active(t)&&!t.wait&&t.cat===view.id);
 case 'today':return ts.filter(dueNow);
 case 'late':return ts.filter(late);
 case 'doneToday':return ts.filter(t=>t.done&&t.doneAt&&dateKey(new Date(t.doneAt))===today());
 case 'waitScope':return ts.filter(t=>active(t)&&t.wait&&waitScope(t)===view.id);
 case 'project':return ts.filter(t=>active(t)&&t.project===view.id);
 case 'archive':return ts.filter(t=>t.archived);
 case 'search':return ts;
 default:return [];
 }}
function displayTitle(){return ({all:'Alle Aufgaben',today:'Heute',late:'Überfällig',doneToday:'Heute erledigt',archive:'Archiv',category:s.categories.find(c=>c.id===view.id)?.name,waitScope:'Warten – '+(view.id==='arbeit'?'Arbeit':'Privat'),project:s.projects.find(p=>p.id===view.id)?.name,search:'Suchen'})[view.type]||'Aufgaben'}
function matches(t,q){return [t.title,t.notes,t.waitFor,category(t).name,project(t)?.name,...(t.subtasks||[]).map(x=>x.text),...(t.attachments||[]).map(a=>a.name)].join(' ').toLocaleLowerCase('de').includes(q.toLocaleLowerCase('de'))}
function sortTasks(ts){let mode=sortOverride||s.settings.sort||'priority',rank={urgent:0,important:1,normal:2};return [...ts].sort((a,b)=>{if(a.done!==b.done)return a.done?1:-1;let d=(a.due||a.review||'9999').localeCompare(b.due||b.review||'9999');if(mode==='date')return d||a.created.localeCompare(b.created);if(mode==='new')return b.created.localeCompare(a.created);if(mode==='manual')return (a.order??0)-(b.order??0)||a.created.localeCompare(b.created);return (rank[a.priority]??2)-(rank[b.priority]??2)||d||a.created.localeCompare(b.created)})}
function taskRow(t){let tags=[];if(view.type!=='category')tags.push('<span>'+esc(category(t).name)+'</span>');if(t.due)tags.push('<span class="tag '+(late(t)?'late':t.due===today()&&!t.done?'today':'')+'">'+ico('calendar')+' '+esc(human(t.due))+(t.time?' '+esc(t.time):'')+'</span>');if(t.wait)tags.push('<span class="tag wait">Warten'+(t.review?' · '+esc(human(t.review)):'')+'</span>');if(t.priority==='urgent'||t.priority==='important')tags.push('<span class="tag priority">'+(t.priority==='urgent'?'Dringend':'Wichtig')+'</span>');if(t.subtasks?.length)tags.push('<span>'+ico('list')+' '+t.subtasks.filter(x=>x.done).length+'/'+t.subtasks.length+'</span>');if(t.attachments?.length)tags.push('<span>'+ico('clip')+' '+t.attachments.length+'</span>');if(t.repeat&&t.repeat!=='none')tags.push(ico('repeat'));return '<article class="task '+(t.done?'done':'')+'">'+(t.archived?'<span class="tile-icon" style="--accent:var(--green);--tint:#e4f7ed">'+ico('archive')+'</span>':'<button class="check" data-action="toggle" data-id="'+esc(t.id)+'" aria-label="'+(t.done?'Wieder öffnen':'Abhaken')+'">'+(t.done?ico('check'):'')+'</button>')+'<button class="taskbody" data-action="editTask" data-id="'+esc(t.id)+'"><span class="taskname">'+esc(t.title)+'</span><span class="meta">'+tags.join('')+'</span></button><button class="mini" data-action="editTask" data-id="'+esc(t.id)+'" aria-label="Aufgabe öffnen">'+ico('chevron')+'</button></article>'}
function listPage(){let ts=scopeTasks(),shown=sortTasks(ts.filter(t=>(!query||matches(t,query))&&(filter==='all'||(filter==='open'&&!t.done)||(filter==='done'&&t.done))));let archived=view.type==='archive';return head(displayTitle(),view.type==='project'?actionButton('Bearbeiten','editProject','edit','data-id="'+esc(view.id)+'"'):'')+'<div class="toolbar">'+(view.type==='search'?'':'<button class="chip '+(filter==='all'?'active':'')+'" data-action="filter" data-id="all">Alle</button><button class="chip '+(filter==='open'?'active':'')+'" data-action="filter" data-id="open">Offen</button><button class="chip '+(filter==='done'?'active':'')+'" data-action="filter" data-id="done">Erledigt</button>')+'<button class="chip right" data-action="sort">'+ico('list')+' Sortieren</button></div>'+(view.type==='search'?'<input id="task-search" class="searchinput" type="search" placeholder="Aufgaben, Notizen, Anhänge suchen" value="'+esc(query)+'">':'')+'<div id="list-results">'+listResults(shown,ts,archived)+'</div>'}
function listResults(shown,ts,archived){let done=ts.filter(t=>t.done&&!t.archived).length;return '<div class="row spread" style="margin-bottom:9px"><span class="muted">'+shown.length+' '+(shown.length===1?'Aufgabe':'Aufgaben')+'</span>'+(done&&!archived?'<button class="quiet" data-action="archiveDone">Erledigte archivieren ('+done+')</button>':'')+'</div>'+(shown.length?'<div class="tasks">'+shown.map(taskRow).join('')+'</div>':empty(view.type==='search'?'Keine passenden Aufgaben':archived?'Das Archiv ist leer':'Hier ist alles frei',archived?'Archivierte Aufgaben bleiben hier erhalten.':view.type==='search'?'Versuche einen anderen Suchbegriff.':'Neue Aufgaben kannst du jederzeit hinzufügen.'))}
function projects(){return head('Projekte',actionButton('Neu','newProject','plus'))+(s.projects.length?s.projects.map(p=>{let ts=s.tasks.filter(t=>t.project===p.id),d=ts.filter(t=>t.done).length;return '<button class="panel project" data-action="project" data-id="'+esc(p.id)+'"><span class="project-title">'+ico('folder')+esc(p.name)+'<span class="right">'+ico('chevron')+'</span></span><span class="bar"><div style="width:'+(ts.length?d/ts.length*100:0)+'%"></div></span><span class="muted">'+d+' von '+ts.length+' Aufgaben erledigt</span></button>'}).join(''):empty('Noch keine Projekte','Fasse zusammengehörige Aufgaben in einem Projekt zusammen.','folder'))}
function render(){if(!db)return;renderedDay=today();main.dataset.view=view.type;main.innerHTML=view.type==='home'?home():view.type==='waiting'?waiting():view.type==='projects'?projects():view.type==='settings'?settings():listPage();$$('[data-nav]').forEach(b=>{let activeNav=b.dataset.nav===view.type||b.dataset.nav==='all'&&['category','today','late','doneToday','waitScope','waiting','search'].includes(view.type)||b.dataset.nav==='projects'&&view.type==='project';b.classList.toggle('active',activeNav);if(activeNav)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});iconsInit();if(view.type==='search')$('#task-search')?.addEventListener('input',e=>{query=e.target.value;let ts=scopeTasks();$('#list-results').innerHTML=listResults(sortTasks(ts.filter(t=>matches(t,query))),ts,false)})}
function showModal(title,content){modal.innerHTML='<div class="dialog-head"><h2>'+esc(title)+'</h2><button class="iconbtn" data-action="close" aria-label="Schließen">'+ico('close')+'</button></div>'+content;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;iconsInit(modal)}
function closeModal(){if(dialog.open)dialog.close();formDraft=null;calendarDraft=null}
// Android Back can dispatch a dialog cancel while the camera or file picker is
// being dismissed. A task form must not close or lose its unsaved draft in that case.
// Explicit Save, Cancel and X remain available. Back from a task sub-dialog
// returns to the underlying task rather than discarding it.
function handleDialogCancel(e){
 e.preventDefault();
 if(formDraft){
  if($('#task-form'))return;
  editTask(formDraft);return;
 }
 closeModal();
}
dialog.addEventListener('cancel',handleDialogCancel);
function newBlank(seed={}){return {id:id(),title:'',notes:'',cat:view.type==='category'?view.id:'inbox',project:view.type==='project'?view.id:'',due:view.type==='today'?today():'',time:'',priority:'normal',wait:view.type==='waitScope',waitScope:view.type==='waitScope'?view.id:'',waitFor:'',review:'',reviewTime:'',repeat:'none',repeatMode:'fixed',alarm:'none',links:'',subtasks:[],attachments:[],done:false,archived:false,created:stamp(),order:Date.now(),...seed}}
const option=(v,l,current)=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(l)+'</option>';
function editTask(t){formDraft=structuredClone(t||newBlank());let isNew=!taskBy(formDraft.id),x=formDraft;showModal(isNew?'Neue Aufgabe':'Aufgabe bearbeiten','<form id="task-form" class="form-grid"><div><label for="title">Was ist zu erledigen?</label><div class="fieldrow"><input id="title" name="title" required maxlength="250" placeholder="Aufgabe eingeben …" value="'+esc(x.title)+'"><button type="button" class="iconbtn" data-action="dictate" aria-label="Diktieren">'+ico('mic')+'</button></div></div><div><label>Kategorie</label><select name="cat">'+s.categories.map(c=>option(c.id,c.name,x.cat)).join('')+'</select></div><div class="two"><div><label>Fällig am <span class="optional">(freiwillig)</span></label><input type="date" name="due" value="'+esc(x.due)+'"></div><div><label>Uhrzeit <span class="optional">(freiwillig)</span></label><input type="time" name="time" value="'+esc(x.time)+'"></div></div><div class="addrow"><button type="button" class="secondary" data-action="pickPhoto">'+ico('camera')+' Galerie</button><button type="button" class="secondary" data-action="takePhoto">'+ico('camera')+' Kamera</button><button type="button" class="secondary" data-action="pickFile">'+ico('clip')+' Anhang</button><button type="button" class="secondary" data-action="showNotes">'+ico('note')+' Notiz</button><input id="gallery-input" type="file" accept="image/*" hidden><input id="camera-input" type="file" accept="image/*" capture="environment" hidden><input id="file-input" type="file" multiple hidden></div><div id="attachments"></div><div id="attachment-feedback" aria-live="polite"></div><div id="notesblock" class="'+(x.notes?'':'hide')+'"><label>Notizen / Beschreibung</label><textarea name="notes" placeholder="Weitere Informationen …">'+esc(x.notes)+'</textarea></div><details '+(x.priority!=='normal'||x.wait||x.project||x.subtasks?.length||x.repeat!=='none'||x.links||x.alarm!=='none'?'open':'')+'><summary>Weitere Optionen</summary><div class="form-grid"><div><label>Priorität</label><select name="priority">'+[['normal','Normal'],['important','Wichtig'],['urgent','Dringend']].map(([v,l])=>option(v,l,x.priority)).join('')+'</select></div><div><label>Projekt</label><select name="project">'+option('','Kein Projekt',x.project)+s.projects.map(p=>option(p.id,p.name,x.project)).join('')+'</select></div><div><label class="inline-check"><input type="checkbox" name="wait" '+(x.wait?'checked':'')+'> Warten auf …</label><div id="waitfields" class="form-grid '+(x.wait?'':'hide')+'"><div><label>Bereich</label><select name="waitScope">'+option('','Automatisch aus Kategorie',x.waitScope)+option('arbeit','Arbeit',x.waitScope)+option('privat','Privat',x.waitScope)+'</select></div><div><label>Warten auf wen oder was?</label><input name="waitFor" value="'+esc(x.waitFor)+'" placeholder="z. B. Lieferant"></div><div class="two"><div><label>Wiedervorlage</label><input type="date" name="review" value="'+esc(x.review)+'"></div><div><label>Uhrzeit der Wiedervorlage</label><input type="time" name="reviewTime" value="'+esc(x.reviewTime)+'"></div></div></div></div><div><label>Erinnerung im Handy-Kalender</label><select name="alarm">'+[['none','Keine'],['0','Zum Termin'],['15','15 Minuten vorher'],['60','1 Stunde vorher'],['1440','1 Tag vorher']].map(([v,l])=>option(v,l,x.alarm)).join('')+'</select><p class="form-hint">Für Benachrichtigungen bei geschlossener App den Termin anschließend im Handy-Kalender speichern.</p></div><div><label>Wiederholen</label><select name="repeat">'+[['none','Nie'],['daily','Täglich'],['weekly','Wöchentlich'],['monthly','Monatlich'],['yearly','Jährlich']].map(([v,l])=>option(v,l,x.repeat)).join('')+'</select><div id="repeatfields" class="'+(x.repeat==='none'?'hide':'')+'" style="margin-top:8px"><label>Rhythmus</label><select name="repeatMode">'+option('fixed','Fester Rhythmus',x.repeatMode)+option('completion','Ab Erledigung',x.repeatMode)+'</select><p class="form-hint">Die Folgeaufgabe entsteht beim Archivieren, spätestens beim nächsten Öffnen am Folgetag.</p></div></div><div><label>Links</label><textarea name="links" placeholder="Internetlinks (jeweils eine Zeile)">'+esc(x.links)+'</textarea></div><div><label>Unteraufgaben</label><div id="subtasks" class="subtask-list"></div><button type="button" class="quiet" data-action="addSubtask">+ Unteraufgabe hinzufügen</button></div></div></details><div class="modal-actions"><button type="button" class="secondary" data-action="close">Abbrechen</button><button type="submit" class="primary">Speichern</button></div>'+(!isNew?'<div class="addrow"><button type="button" class="secondary" data-action="shareTask">'+ico('share')+' Teilen</button><button type="button" class="secondary" data-action="calendarTask">'+ico('calendar')+' Kalender</button><button type="button" class="secondary" data-action="printTask">'+ico('print')+' PDF / Drucken</button><button type="button" class="secondary" data-action="templateTask">'+ico('note')+' Vorlage</button>'+(x.archived?'<button type="button" class="secondary" data-action="restore">'+ico('repeat')+' Wiederherstellen</button>':'<button type="button" class="secondary" data-action="postpone">'+ico('clock')+' Verschieben</button>')+'<button type="button" class="danger-ghost" data-action="deleteTask">'+ico('trash')+' Löschen</button></div>':'<div class="addrow"><button type="button" class="secondary" data-action="importMail">'+ico('mail')+' E-Mail / Text übernehmen</button><button type="button" class="secondary" data-action="useTemplate">'+ico('note')+' Vorlage</button></div>')+'</form>');drawAttachments();drawSubtasks();let f=$('#task-form');f.addEventListener('submit',async e=>{e.preventDefault();await saveTask()});f.wait.addEventListener('change',()=>$('#waitfields').classList.toggle('hide',!f.wait.checked));f.repeat.addEventListener('change',()=>$('#repeatfields').classList.toggle('hide',f.repeat.value==='none'));bindPicker('#gallery-input',{imagesOnly:true,directGallery:true});bindPicker('#camera-input',{imagesOnly:true});bindPicker('#file-input',()=>({imagesOnly:filePickerMode==='photo'}));if(isNew)setTimeout(()=>$('#title')?.focus(),70)}
function getDraft(){if(!formDraft)return null;let f=$('#task-form');if(!f)return formDraft;let x=formDraft;for(let key of ['title','cat','project','due','time','notes','priority','waitScope','waitFor','review','reviewTime','repeat','repeatMode','alarm','links'])x[key]=f.elements.namedItem(key)?.value??x[key];x.wait=f.elements.namedItem('wait').checked;readSubtasks();x.title=norm(x.title);return x}
function readSubtasks(){if(!formDraft)return;formDraft.subtasks=$$('#subtasks .fieldrow').map(r=>({id:r.dataset.id,text:r.querySelector('[type=text]').value,done:r.querySelector('[type=checkbox]').checked}))}
function drawSubtasks(){let node=$('#subtasks');if(!node)return;node.innerHTML=formDraft.subtasks.map(x=>'<div class="fieldrow" data-id="'+esc(x.id)+'"><input type="checkbox" aria-label="Unteraufgabe erledigt" '+(x.done?'checked':'')+'><input type="text" placeholder="Arbeitsschritt" value="'+esc(x.text)+'"><button type="button" class="mini" data-action="removeSubtask" data-id="'+esc(x.id)+'" aria-label="Unteraufgabe entfernen">'+ico('close')+'</button></div>').join('')}
function drawAttachments(){let node=$('#attachments');if(!node)return;node.innerHTML=formDraft.attachments.length?'<div class="attachment-list">'+formDraft.attachments.map(a=>'<div class="attachment">'+(a.type.startsWith('image/')?'<button type="button" class="preview-button" data-action="previewAttachment" data-id="'+esc(a.id)+'" aria-label="Bild ansehen"><img alt="" src="'+esc(a.data)+'"></button>':ico('file'))+'<span>'+esc(a.name)+'</span><button type="button" class="mini" data-action="viewAttachment" data-id="'+esc(a.id)+'" aria-label="Anhang öffnen">'+ico('download')+'</button><button type="button" class="mini" data-action="removeAttachment" data-id="'+esc(a.id)+'" aria-label="Anhang entfernen">'+ico('close')+'</button></div>').join('')+'</div>':'';node.classList.toggle('hide',!formDraft.attachments.length)}
function fileData(file){return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error||Error('Datei konnte nicht gelesen werden'));r.onabort=()=>reject(Error('Dateiauswahl abgebrochen'));r.readAsDataURL(file)})}
function attachmentType(file){if(file.type&&file.type!=='application/octet-stream')return file.type;let ext=file.name.split('.').pop().toLowerCase();return ({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',heic:'image/heic',heif:'image/heif',avif:'image/avif',bmp:'image/bmp',pdf:'application/pdf'})[ext]||'application/octet-stream'}
function pickerFinished(input){if(activePicker===input)activePicker=null;pickerGraceUntil=Date.now()+2500}
function openPicker(selector){let input=$(selector);if(!input)return;activePicker=input;input.addEventListener('cancel',()=>pickerFinished(input),{once:true});try{input.click()}catch(e){pickerFinished(input);throw e}}
function bindPicker(selector,opts){let input=$(selector);if(!input)return;input.onchange=async e=>{let files=Array.from(e.target.files),choices=typeof opts==='function'?opts():opts;pickerFinished(input);filePickerMode='any';try{await addFiles(files,choices)}finally{input.value=''}};input.oncancel=()=>pickerFinished(input)}
async function addFiles(files,{imagesOnly=false,directGallery=false}={}){
 let target=formDraft;if(!target)return;let list=Array.from(files);if(!list.length)return;
 let feedback=$('#attachment-feedback'),save=$('#task-form button[type=submit]');
 if(feedback)feedback.innerHTML='<p class="form-hint" role="status">Dateien werden übernommen …</p>';
 if(save)save.disabled=true;
 let added=0,issues=[],galleryReadError=false;
 try{
  for(let f of list){
   let type=attachmentType(f);
   if(imagesOnly&&!type.startsWith('image/')){issues.push(f.name+': Bitte ein Bild auswählen.');continue}
   if(f.size>20*1024*1024){issues.push(f.name+': maximal 20 MB pro Datei.');continue}
   try{
    let data;
    try{data=await fileData(f)}catch(first){if(!f.arrayBuffer)throw first;let bytes=await f.arrayBuffer();data=await fileData(new Blob([bytes],{type}))}
    if(formDraft!==target)return;
    data=data.replace(/^data:[^,]*;base64,/, 'data:'+type+';base64,');
    target.attachments.push({id:id(),name:f.name,type,size:f.size,data});added++;
   }catch{issues.push(f.name+': Datei konnte nicht gelesen werden.');if(directGallery)galleryReadError=true}
  }
 }finally{if(save)save.disabled=false}
 if(formDraft!==target)return;drawAttachments();
 if(feedback){
  feedback.innerHTML='';
  if(issues.length||added){let hint=document.createElement('p');hint.className='form-hint';hint.textContent=[added?added+' '+(added===1?'Datei übernommen.':'Dateien übernommen.'):'',...issues].filter(Boolean).join(' ');feedback.append(hint)}
  if(galleryReadError){let msg=document.createElement('p');msg.className='help';msg.textContent='Android konnte das Bild aus der Galerie nicht bereitstellen. Wähle es stattdessen über „Dateien“ aus.';feedback.append(msg);let btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.dataset.action='galleryFallback';btn.textContent='Bild über Dateien auswählen';feedback.append(btn)}
 }
}
async function saveTask(){let x=getDraft();if(!x?.title){$('#title')?.focus();return}if(x.time&&!x.due){toast('Bitte zur Uhrzeit auch ein Datum wählen.');return}if(x.wait&&x.reviewTime&&!x.review){toast('Bitte zur Wiedervorlage auch ein Datum wählen.');return}if(x.repeat!=='none'&&x.repeatMode==='fixed'&&!x.due){toast('Für einen festen Rhythmus bitte zuerst ein Fälligkeitsdatum setzen.');return}x.subtasks=x.subtasks.filter(y=>norm(y.text));let existing=taskBy(x.id),index=s.tasks.findIndex(t=>t.id===x.id);if(existing&&existing.due!==x.due)x.anchorDay=null;if(existing)s.tasks[index]=structuredClone(x);else s.tasks.push(structuredClone(x));closeModal();await commit(existing?'Aufgabe gespeichert':'Aufgabe hinzugefügt');if(x.alarm!=='none'&&(x.due||(x.wait&&x.review))&&!x.done)showCalendar(x)}
function nextDate(base,repeat,anchorDay){let d=parseDate(base);if(repeat==='daily')return addDays(base,1);if(repeat==='weekly')return addDays(base,7);let day=anchorDay||d.getDate(),m=d.getMonth()+(repeat==='monthly'?1:0),y=d.getFullYear()+(repeat==='yearly'?1:0);let last=new Date(y,m+1,0).getDate();return dateKey(new Date(y,m,Math.min(day,last),12))}
function makeNext(t){if(!t.repeat||t.repeat==='none')return null;let completed=t.doneAt?dateKey(new Date(t.doneAt)):today(),base=t.repeatMode==='completion'?completed:(t.due||completed),anchor=t.repeatMode==='fixed'?(t.anchorDay||parseDate(base).getDate()):null,due=nextDate(base,t.repeat,anchor);if(t.repeatMode==='fixed'){let guard=0;while(due<=completed&&guard++<50000)due=nextDate(due,t.repeat,anchor)}return {...structuredClone(t),id:id(),created:stamp(),order:Date.now(),done:false,doneAt:null,archived:false,archivedAt:null,wait:false,waitFor:'',review:'',reviewTime:'',due,subtasks:t.subtasks.map(x=>({...x,done:false,id:id()})),seriesFrom:t.id,anchorDay:anchor}}
async function toggle(i){let t=taskBy(i);if(!t||t.archived)return;let was=t.done,old=t.doneAt;t.done=!was;t.doneAt=t.done?stamp():null;await commit(t.done?'Erledigt':'Aufgabe wieder geöffnet',async()=>{let a=taskBy(i);if(a){a.done=was;a.doneAt=old;await commit('Rückgängig gemacht')}})}
function archiveTasks(ts){
 let created=[];
 for(let t of ts){
  if(!t.done||t.archived)continue;
  t.archived=true;t.archivedAt=stamp();
  if(!s.tasks.some(n=>n.seriesFrom===t.id)){let n=makeNext(t);if(n){s.tasks.push(n);created.push(n.id)}}
 }
 return created;
}
function oldCompleted(day=today()){return s.tasks.filter(t=>{if(!t.done||t.archived||!t.doneAt)return false;let d=new Date(t.doneAt);return Number.isFinite(d.getTime())&&dateKey(d)<day})}
async function autoArchive(){
 if(!db||dialog.open||autoArchiveBusy)return;
 let ts=oldCompleted();if(!ts.length)return;
 autoArchiveBusy=true;
 try{archiveTasks(ts);await commit(ts.length===1?'Eine ältere erledigte Aufgabe archiviert':ts.length+' ältere erledigte Aufgaben archiviert')}finally{autoArchiveBusy=false}
}
async function archiveDone(){
 let ts=scopeTasks().filter(t=>t.done&&!t.archived),created=archiveTasks(ts);
 await commit(ts.length+' Aufgaben archiviert',async()=>{let ids=new Set(ts.map(t=>t.id));s.tasks=s.tasks.filter(t=>!created.includes(t.id));s.tasks.forEach(t=>{if(ids.has(t.id)){t.archived=false;t.archivedAt=null}});await commit('Archivierung rückgängig gemacht')})
}
function formDataDownload(name,contents,type){let blob=contents instanceof Blob?contents:new Blob([contents],{type});downloadBlob(name,blob)}
function downloadBlob(name,blob){let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
function safeName(str){return norm(str).replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').slice(0,100)||'Aufgabe'}
function taskText(x){return [x.title,category(x).name,x.notes,x.due?'Fällig: '+human(x.due)+(x.time?' '+x.time:''):'',x.wait?'Warten auf: '+(x.waitFor||'Rückmeldung')+(x.review?' (Wiedervorlage '+human(x.review)+(x.reviewTime?' '+x.reviewTime:'')+')':''):'',x.subtasks?.length?'Unteraufgaben:\n'+x.subtasks.map(y=>(y.done?'☑ ':'☐ ')+y.text).join('\n'):'',x.links].filter(Boolean).join('\n\n')}
function blobFromData(data,type){let raw=data.split(',')[1]||'',bin=atob(raw),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new Blob([bytes],{type})}
async function shareTask(){let x=getDraft(),text=taskText(x),files=x.attachments.map(a=>new File([blobFromData(a.data,a.type)],a.name,{type:a.type}));let payload={title:x.title,text};try{if(navigator.share){if(files.length&&navigator.canShare?.({files})){await navigator.share({...payload,files});afterShare();return}if(!files.length){await navigator.share(payload);afterShare();return}}}catch(e){if(e.name==='AbortError')return}showModal('Aufgabe teilen','<p class="help">Die Teilen-Funktion mit Anhängen wird auf diesem Gerät nicht unterstützt. Du kannst den Text kopieren und die Dateien einzeln speichern oder eine PDF über die Druckfunktion erzeugen.</p><textarea id="sharetext" readonly>'+esc(text)+'</textarea><div class="attachment-list">'+x.attachments.map(a=>'<button class="secondary" data-action="fallbackAttachment" data-id="'+esc(a.id)+'">'+ico('download')+esc(a.name)+'</button>').join('')+'</div><div class="modal-actions"><button class="secondary" data-action="backEdit">Zurück</button><button class="primary" data-action="copyShare">Text kopieren</button></div>')}
function afterShare(){showModal('Wie geht es weiter?','<p class="help">Die Inhalte wurden an die Teilen-Funktion des Handys übergeben. Ob der Empfänger sie erhalten hat, kann die App nicht prüfen.</p><div class="form-grid"><button class="primary" data-action="backEdit">Aufgabe behalten</button><button class="secondary" data-action="shareDone">'+ico('check')+' Als erledigt markieren</button><button class="secondary" data-action="shareWait">'+ico('hourglass')+' Warten auf …</button></div>')}
function calendarOptions(x){
 let out=[];
 if(x.wait&&x.review)out.push({kind:'review',label:'Wiedervorlage',date:x.review,time:x.reviewTime||x.time||'09:00'});
 if(x.due)out.push({kind:'due',label:'Fälligkeit',date:x.due,time:x.time||'09:00'});
 return out;
}
const alarmItems=[['none','Keine'],['0','Zum Termin'],['15','15 Minuten vorher'],['60','1 Stunde vorher'],['1440','1 Tag vorher']];
function showCalendar(x){
 if(!x)return;let events=calendarOptions(x);if(!events.length){toast('Bitte zuerst einen Termin oder eine Wiedervorlage festlegen.');return}
 calendarDraft={task:structuredClone(x),events};
 let ev=events[0],back=formDraft?'backEdit':'close',isAndroid=/Android/i.test(navigator.userAgent||'');
 showModal('In Kalender übernehmen','<div class="form-grid"><div><strong>'+esc(x.title)+'</strong><p class="form-hint">Prüfe Datum, Uhrzeit und Erinnerung.</p></div><div><label for="cal-kind">Termin</label><select id="cal-kind">'+events.map(a=>option(a.kind,a.label,ev.kind)).join('')+'</select></div><div class="two"><div><label for="cal-date">Datum</label><input id="cal-date" type="date" value="'+esc(ev.date)+'"></div><div><label for="cal-time">Uhrzeit</label><input id="cal-time" type="time" value="'+esc(ev.time)+'"></div></div><div><label for="cal-alarm">Erinnerung</label><select id="cal-alarm">'+alarmItems.map(([v,l])=>option(v,l,x.alarm||'none')).join('')+'</select></div><div class="calendar-actions settings-actions"><a class="primary calendar-link" id="google-calendar-link" target="_blank" rel="noopener noreferrer" aria-disabled="true">'+ico('calendar')+' Kalender über Google öffnen</a><p class="form-hint">Wenn dein Google-Konto im Handy-Kalender synchronisiert wird, erscheint der Termin dort nach dem Speichern. Titel, Datum und Uhrzeit werden an Google übergeben. Die Erinnerung im Kalender einstellen und den Termin speichern.</p><details><summary>Weitere Übertragungswege</summary><div class="settings-actions calendar-extra"><a class="secondary calendar-link" id="google-calendar-direct" rel="noreferrer" aria-disabled="true">'+ico('calendar')+' Google im selben Fenster öffnen</a><p class="form-hint">Falls sich kein Fenster öffnet: Aufgabe vorher speichern und diesen Link verwenden oder den Link kopieren und im Browser öffnen.</p><button class="secondary" data-action="copyCalendarLink">'+ico('note')+' Kalenderlink kopieren</button>'+(isAndroid?'<button class="secondary" data-action="nativeCalendar">'+ico('calendar')+' Handy-Kalender direkt öffnen (falls unterstützt)</button>':'')+'<button class="secondary" data-action="shareCalendar">'+ico('share')+' Kalenderdatei teilen</button><button class="secondary" data-action="downloadCalendar">'+ico('download')+' Kalenderdatei speichern</button><p class="form-hint">Die .ics-Datei lässt sich über einen passenden Kalenderimport öffnen. Ein Download allein legt keinen Termin an.</p><button class="secondary" data-action="copyCalendar">'+ico('note')+' Termindaten kopieren</button></div></details></div><div class="modal-actions"><button class="secondary" data-action="'+back+'">'+(formDraft?'Zurück zur Aufgabe':'Schließen')+'</button></div></div>');
 $('#cal-kind').onchange=e=>{let n=events.find(a=>a.kind===e.target.value);if(n){$('#cal-date').value=n.date;$('#cal-time').value=n.time}updateGoogleCalendarLinks()};
 for(let id of ['cal-date','cal-time','cal-alarm']){let field=$('#'+id);field.addEventListener('input',updateGoogleCalendarLinks);field.addEventListener('change',updateGoogleCalendarLinks)}
 updateGoogleCalendarLinks();
}
function currentCalendar(quiet=false){
 if(!calendarDraft)return null;
 let kind=$('#cal-kind')?.value,date=$('#cal-date')?.value,time=$('#cal-time')?.value,alarm=$('#cal-alarm')?.value||'none';
 if(!date||!time){if(!quiet)toast('Bitte Datum und Uhrzeit angeben.');return null}
 let start=new Date(date+'T'+time+':00');if(!Number.isFinite(start.getTime())){if(!quiet)toast('Datum oder Uhrzeit ungültig.');return null}
 let x=calendarDraft.task,summary=(kind==='review'?'Wiedervorlage: ':'')+x.title;
 return {task:x,kind,date,time,alarm,start,end:new Date(start.getTime()+15*60000),summary,description:taskText(x)};
}
function icsStamp(d){return d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'}
function icsEscape(v){return String(v??'').replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;')}
function foldIcs(line){let result='',n=0;for(let ch of line){let bytes=new TextEncoder().encode(ch).length;if(n+bytes>75){result+='\r\n ';n=1}result+=ch;n+=bytes}return result}
function calendarIcs(c){
 let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mein ToDo//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:'+c.task.id+'-'+c.kind+'@meintodo.local','DTSTAMP:'+icsStamp(new Date()),'DTSTART:'+icsStamp(c.start),'DTEND:'+icsStamp(c.end),'SUMMARY:'+icsEscape(c.summary),'DESCRIPTION:'+icsEscape(c.description),'STATUS:CONFIRMED'];
 if(c.alarm!=='none'){lines.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEscape(c.summary),'TRIGGER:'+(c.alarm==='0'?'PT0M':'-PT'+Number(c.alarm)+'M'),'END:VALARM')}
 lines.push('END:VEVENT','END:VCALENDAR');return lines.map(foldIcs).join('\r\n')+'\r\n';
}
function calendarName(c){return safeName(c.summary)+'.ics'}
function calendarDetails(c){return [c.summary,'Datum: '+human(c.date),'Uhrzeit: '+c.time,'Erinnerung: '+(alarmItems.find(x=>x[0]===c.alarm)?.[1]||'Keine'),c.description].join('\n')}
function downloadCalendar(){let c=currentCalendar();if(!c)return;formDataDownload(calendarName(c),calendarIcs(c),'text/calendar;charset=utf-8');toast('Kalenderdatei erstellt. Öffne sie unter Downloads und speichere den Termin im Kalender.')}
async function shareCalendar(){
 let c=currentCalendar();if(!c)return;let file=new File([calendarIcs(c)],calendarName(c),{type:'text/calendar'});
 try{if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});toast('Datei geteilt. Bitte den Termin im Kalender bestätigen.');return}}catch(e){if(e.name==='AbortError')return}
 downloadCalendar();toast('Direktes Teilen nicht verfügbar. Kalenderdatei in Downloads gespeichert.');
}
function nativeCalendar(){
 let c=currentCalendar();if(!c)return;
 // Android's calendar INSERT intent is a best-effort handoff; Chrome
 // may reject the destination if the calendar does not expose a browsable activity.
 // No success is claimed and no data is sent to any web service.
 let intent='intent://com.android.calendar/events#Intent;scheme=content;action=android.intent.action.INSERT;l.beginTime='+c.start.getTime()+';l.endTime='+c.end.getTime()+';B.allDay=false;S.title='+encodeURIComponent(c.summary)+';S.description='+encodeURIComponent(c.description+'\nErinnerung: '+(alarmItems.find(x=>x[0]===c.alarm)?.[1]||'Keine'))+';end';
 toast('Falls der Kalender nicht öffnet, nutze die Kalenderdatei oder kopiere die Daten.');
 window.open(intent,'_blank','noopener,noreferrer');
}
function makeGoogleCalendarUrl(c){
 let u=new URL('https://calendar.google.com/calendar/render');
 u.searchParams.set('action','TEMPLATE');u.searchParams.set('text',c.summary);u.searchParams.set('dates',icsStamp(c.start)+'/'+icsStamp(c.end));
 // A calendar link cannot reliably set a Google notification. Provide a hint
 // for the user to confirm; do not send private task notes or attachments.
 u.searchParams.set('details','Gewünschte Erinnerung: '+(alarmItems.find(x=>x[0]===c.alarm)?.[1]||'Keine'));
 return u.href;
}
function updateGoogleCalendarLinks(){
 let c=currentCalendar(true),href=c?makeGoogleCalendarUrl(c):null;
 for(let id of ['google-calendar-link','google-calendar-direct']){let link=$('#'+id);if(!link)continue;if(href){link.setAttribute('href',href);link.removeAttribute('aria-disabled')}else{link.removeAttribute('href');link.setAttribute('aria-disabled','true')}}
}
async function copyCalendarLink(){
 let c=currentCalendar();if(!c)return;let url=makeGoogleCalendarUrl(c);
 try{await navigator.clipboard.writeText(url);toast('Kalenderlink kopiert. Öffne ihn in deinem Browser.')}catch{let field=document.createElement('textarea');field.readOnly=true;field.value=url;modal.append(field);field.focus();field.select();toast('Markierten Link kopieren und im Browser öffnen.')}
}
async function copyCalendar(){
 let c=currentCalendar();if(!c)return;let txt=calendarDetails(c);
 try{await navigator.clipboard.writeText(txt);toast('Termindaten kopiert. Öffne deinen Kalender und füge sie dort ein.')}catch{let field=document.createElement('textarea');field.readOnly=true;field.value=txt;modal.append(field);field.focus();field.select();toast('Markierten Text kopieren.')}
}
function printTask(){let x=getDraft(),out=$('#print-area');out.innerHTML='<h1>'+esc(x.title)+'</h1><p>'+esc(taskText(x).split('\n\n').slice(1).join('\n\n'))+'</p>'+x.attachments.map(a=>'<p>'+esc(a.name)+'</p>'+(a.type.startsWith('image/')?'<img src="'+esc(a.data)+'" alt="">':'')).join('');window.print()}
function showPostpone(){let x=getDraft();showModal('Aufgabe verschieben','<div class="form-grid">'+[['tomorrow','Morgen'],['week','In einer Woche'],['none','Ohne Termin']].map(([v,l])=>'<button class="secondary" data-action="chooseDate" data-id="'+v+'">'+l+'</button>').join('')+'<label>Eigenes Datum</label><input type="date" id="custom-date" value="'+esc(x.due)+'"><button class="primary" data-action="chooseDate" data-id="custom">Datum übernehmen</button><button class="secondary" data-action="backEdit">Zurück</button></div>')}
function settings(){return head('Einstellungen')+'<section class="panel"><h2>Deine App</h2><label class="field-label">Name (freiwillig)</label><div class="fieldrow"><input id="user-name" value="'+esc(s.settings.name)+'" placeholder="Dein Name"><button class="secondary" data-action="saveName">Speichern</button></div><p class="form-hint">Nur auf diesem Gerät gespeichert.</p><label class="field-label">Standardsortierung</label><select id="sort-setting">'+[['priority','Priorität und Termin'],['date','Fälligkeitsdatum'],['new','Neueste zuerst'],['manual','Eigene Reihenfolge']].map(([v,l])=>option(v,l,s.settings.sort)).join('')+'</select></section><section class="panel"><div class="row spread"><h2>Kategorien & Startseite</h2><button class="quiet" data-action="newCategory">+ Hinzufügen</button></div><p>Lege deine Bereiche fest. Blende Kacheln aus oder ändere ihre Reihenfolge – die Aufgaben bleiben erhalten.</p>'+s.categories.map((c,i)=>'<div class="settings-row"><span class="tile-icon" style="--accent:'+palette[c.color]?.[0]+';--tint:'+palette[c.color]?.[1]+'">'+ico(c.icon)+'</span><b>'+esc(c.name)+'</b><label class="inline-check"><input aria-label="'+esc(c.name)+' auf Startseite" data-category-visible="'+esc(c.id)+'" type="checkbox" '+(!c.hidden?'checked':'')+'>Sichtbar</label><button class="iconbtn" data-action="moveCategory" data-dir="-1" data-id="'+esc(c.id)+'" aria-label="Nach oben" '+(i===0?'disabled':'')+'>'+ico('up')+'</button><button class="iconbtn" data-action="moveCategory" data-dir="1" data-id="'+esc(c.id)+'" aria-label="Nach unten" '+(i===s.categories.length-1?'disabled':'')+'>'+ico('down')+'</button><button class="iconbtn" data-action="editCategory" data-id="'+esc(c.id)+'" aria-label="Bearbeiten">'+ico('edit')+'</button></div>').join('')+'<label class="inline-check"><input id="waiting-visible" type="checkbox" '+(s.settings.waitingTile!==false?'checked':'')+'> „Warten auf …“ auf Startseite anzeigen</label><button class="quiet" data-action="waiting">Wartende Aufgaben öffnen</button></section><section class="panel"><h2>Vorlagen</h2><p>Speichere wiederkehrende Aufgaben und Checklisten als Vorlage.</p>'+ (s.templates.length?s.templates.map(t=>'<div class="settings-row"><b>'+esc(t.title)+'</b><button class="mini" data-action="startTemplate" data-id="'+esc(t.id)+'">Verwenden</button><button class="iconbtn" data-action="removeTemplate" data-id="'+esc(t.id)+'" aria-label="Vorlage löschen">'+ico('trash')+'</button></div>').join(''):'<p>Du hast noch keine Vorlagen. Öffne eine gespeicherte Aufgabe und wähle „Vorlage“.</p>')+'</section><section class="panel"><h2>Datensicherung & Weitergabe</h2><p>Alle Daten liegen in diesem Browser bzw. in dieser installierten App. Bei einem Handywechsel oder wenn Browserdaten gelöscht werden, brauchst du eine Sicherung.</p><div class="settings-actions">'+actionButton('Datensicherung erstellen','backup','download')+actionButton('Datensicherung wiederherstellen','restoreBackup','upload')+actionButton('Leere App weitergeben','shareApp','share')+actionButton('Nur Kategorien als Vorlage exportieren','exportTemplate','download')+actionButton('Kategorien aus Vorlage importieren','importTemplate','upload')+'</div><input id="backup-input" type="file" accept=".json,application/json" hidden><input id="template-input" type="file" accept=".json,application/json" hidden></section><section class="panel"><h2>Installation</h2><div class="settings-actions">'+actionButton('Zum Startbildschirm hinzufügen','install','download')+'</div><p>Android: Im Browsermenü „App installieren“ oder „Zum Startbildschirm hinzufügen“. iPhone: In Safari auf Teilen und dann „Zum Home-Bildschirm“ tippen. Nach dem ersten Laden auch offline nutzbar.</p><p>Version 1.2.2 · Keine Anmeldung, keine Datenbank im Internet. Ältere erledigte Aufgaben werden beim Öffnen automatisch archiviert. Erinnerungen über den Handy-Kalender.</p></section>'}
function editCategory(c){let x=c||{id:id(),name:'',scope:'privat',color:1,icon:'briefcase',hidden:false};showModal(c?'Kategorie bearbeiten':'Neue Kategorie','<form id="category-form" class="form-grid"><div><label>Name</label><input name="name" required maxlength="45" value="'+esc(x.name)+'"></div><div><label>Zuordnung für „Warten auf …“</label><select name="scope">'+option('arbeit','Arbeit',x.scope)+option('privat','Privat',x.scope)+'</select></div><div><label>Farbe und Symbol</label><select name="color">'+['Grau / Eingang','Blau / Arbeit','Grün / Zuhause','Violett / Büro','Türkis / Privat','Orange / Warten'].map((l,i)=>option(String(i),l,String(x.color))).join('')+'</select></div><div class="modal-actions"><button type="button" class="secondary" data-action="close">Abbrechen</button><button type="submit" class="primary">Speichern</button></div>'+(c&&c.id!=='inbox'?'<button type="button" class="danger-ghost" data-action="deleteCategory" data-id="'+esc(c.id)+'">'+ico('trash')+' Kategorie löschen</button>':'')+'</form>');$('#category-form').onsubmit=async e=>{e.preventDefault();let f=e.currentTarget,name=norm(f.elements.name.value);if(!name)return;let val=Number(f.elements.color.value),data={...x,name,scope:f.elements.scope.value,color:val,icon:palette[val][2]};if(c)s.categories[s.categories.findIndex(z=>z.id===c.id)]=data;else s.categories.push(data);closeModal();await commit('Kategorie gespeichert')}}
function editProject(p){let x=p||{id:id(),name:''};showModal(p?'Projekt bearbeiten':'Neues Projekt','<form id="project-form" class="form-grid"><div><label>Name</label><input name="name" required maxlength="80" placeholder="z. B. Heizung Astheim" value="'+esc(x.name)+'"></div><div class="modal-actions"><button type="button" class="secondary" data-action="close">Abbrechen</button><button type="submit" class="primary">Speichern</button></div>'+(p?'<button class="danger-ghost" type="button" data-action="deleteProject" data-id="'+esc(p.id)+'">'+ico('trash')+' Projekt löschen</button>':'')+'</form>');$('#project-form').onsubmit=async e=>{e.preventDefault();let name=norm(e.currentTarget.elements.name.value);if(!name)return;if(p)p.name=name;else s.projects.push({...x,name});closeModal();await commit('Projekt gespeichert');if(!p)nav('project',{id:x.id})}}
function showSort(){showModal('Sortieren','<div class="form-grid">'+[['priority','Priorität und Termin'],['date','Fälligkeitsdatum'],['new','Neueste zuerst'],['manual','Eigene Reihenfolge']].map(([v,l])=>'<button class="secondary '+((sortOverride||s.settings.sort)===v?'active':'')+'" data-action="chooseSort" data-id="'+v+'">'+l+'</button>').join('')+'<p class="help">Bei eigener Reihenfolge kannst du Aufgaben über die Pfeile verschieben.</p></div>')}
function renderOrderControls(t){return '<div class="orderbuttons"><button class="mini" data-action="moveTask" data-id="'+esc(t.id)+'" data-dir="-1" aria-label="Nach oben">'+ico('up')+'</button><button class="mini" data-action="moveTask" data-id="'+esc(t.id)+'" data-dir="1" aria-label="Nach unten">'+ico('down')+'</button></div>'}
const originalTaskRow=taskRow;
taskRow=function(t){let html=originalTaskRow(t);return (sortOverride||s.settings.sort)==='manual'&&!t.archived?html.replace('</article>',renderOrderControls(t)+'</article>'):html};
function showImportMail(){getDraft();showModal('E-Mail oder Text übernehmen','<p class="help">Kopiere den Betreff und Inhalt aus deiner E-Mail oder wähle eine einfache Text-/EML-Datei. Anhänge kannst du anschließend separat hinzufügen.</p><div class="form-grid"><div><label>Betreff</label><input id="mail-subject" placeholder="Aufgabentitel"></div><div><label>Inhalt</label><textarea id="mail-body" placeholder="E-Mail-Text hier einfügen"></textarea></div><div><label>Textdatei / EML (freiwillig)</label><input type="file" id="mail-file" accept=".txt,.eml,text/plain,message/rfc822"></div><div class="modal-actions"><button class="secondary" data-action="backEdit">Zurück</button><button class="primary" data-action="applyMail">Übernehmen</button></div></div>');$('#mail-file').onchange=async e=>{let f=e.target.files[0];if(!f)return;let txt=await f.text(),m=txt.match(/^Subject:\s*(.+)$/mi);if(m)$('#mail-subject').value=m[1].trim();$('#mail-body').value=txt.includes('\n\n')?txt.split(/\r?\n\r?\n/).slice(1).join('\n\n'):txt}}
function showTemplates(){getDraft();showModal('Aufgabenvorlagen',s.templates.length?'<div class="form-grid">'+s.templates.map(t=>'<button class="secondary" data-action="applyTemplate" data-id="'+esc(t.id)+'">'+ico('note')+esc(t.title)+'</button>').join('')+'<button class="quiet" data-action="backEdit">Zurück</button></div>':empty('Noch keine Vorlagen','Öffne eine gespeicherte Aufgabe und tippe auf „Vorlage“.')+'<button class="quiet" data-action="backEdit">Zurück</button>')}
function templateFrom(x){let {title,notes,cat,project,priority,wait,waitScope,waitFor,repeat,repeatMode,alarm,links,subtasks}=x;return {id:id(),title,notes,cat,project,priority,wait,waitScope,waitFor,repeat,repeatMode,alarm,links,subtasks:subtasks.map(y=>({id:id(),text:y.text,done:false}))}}
function applyTemplate(x){let t=newBlank({...structuredClone(x),id:id(),created:stamp(),attachments:[],due:'',review:'',reviewTime:'',time:''});if(!s.categories.some(c=>c.id===t.cat))t.cat='inbox';if(!s.projects.some(p=>p.id===t.project))t.project='';editTask(t)}
function validAttachment(a){return a&&typeof a.id==='string'&&typeof a.name==='string'&&typeof a.type==='string'&&typeof a.data==='string'&&/^data:[^,]*;base64,[A-Za-z0-9+/=]*$/.test(a.data)&&!a.type.includes('\n')}
function validateBackup(data){if(!data||data.format!=='mein-todo-backup'||data.version!==1||!data.state||!Array.isArray(data.state.tasks)||!Array.isArray(data.state.categories)||!Array.isArray(data.state.projects)||!Array.isArray(data.state.templates))throw Error('Keine gültige Mein-ToDo-Sicherung');let d=data.state;if(!d.categories.some(c=>c.id==='inbox')||d.categories.some(c=>typeof c.id!=='string'||typeof c.name!=='string'||!Number.isInteger(c.color)||c.color<0||c.color>=palette.length)||d.tasks.some(t=>typeof t.id!=='string'||typeof t.title!=='string'||typeof t.created!=='string'||!Array.isArray(t.attachments)||!t.attachments.every(validAttachment)||!Array.isArray(t.subtasks)||t.subtasks.some(z=>typeof z.text!=='string'))||d.projects.some(p=>typeof p.id!=='string'||typeof p.name!=='string')||d.templates.some(t=>typeof t.id!=='string'||typeof t.title!=='string'||!Array.isArray(t.subtasks)))throw Error('Die Sicherung enthält ungültige Daten');return {...initial(),...d,settings:{...initial().settings,...d.settings}}}
async function loadBackup(file){try{let data=validateBackup(JSON.parse(await file.text()));if(!confirm('Diese Sicherung ersetzt alle aktuellen Aufgaben, Kategorien und Einstellungen. Möchtest du fortfahren?'))return;s=data;await commit('Datensicherung wiederhergestellt');nav('home')}catch(e){toast(e.message||'Sicherung konnte nicht geöffnet werden.')}}
async function loadTemplate(file){try{let data=JSON.parse(await file.text());if(data.format!=='mein-todo-categories'||data.version!==1||!Array.isArray(data.categories)||data.categories.some(c=>typeof c.name!=='string'||!Number.isInteger(c.color)||c.color<0||c.color>=palette.length))throw Error('Keine gültige Kategorienvorlage');let added=0;for(let c of data.categories){if(c.id==='inbox'||s.categories.some(x=>x.name===c.name))continue;s.categories.push({id:id(),name:c.name.slice(0,45),scope:c.scope==='arbeit'?'arbeit':'privat',color:c.color,icon:palette[c.color][2],hidden:false});added++}await commit(added+' Kategorien hinzugefügt')}catch(e){toast(e.message||'Vorlage konnte nicht geöffnet werden.')}}
async function openShares(){let shareDB;try{shareDB=await dbOpen('mein-todo-inbox-v1','shares',true);let entries=await new Promise((resolve,reject)=>{let r=shareDB.transaction('shares','readonly').objectStore('shares').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});if(entries.length){let x=entries[0];editTask(newBlank({title:norm(x.title)||norm(x.text).split(/\r?\n/)[0].slice(0,250)||norm(x.url).slice(0,250)||x.files?.[0]?.name||'',notes:norm(x.text),links:norm(x.url)}));await addFiles(x.files||[]);await new Promise((resolve,reject)=>{let tx=shareDB.transaction('shares','readwrite');let r=tx.objectStore('shares').openCursor();r.onsuccess=()=>r.result?.delete();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}}catch(e){console.error(e)}finally{shareDB?.close()}}
let pendingShareDraft=null, filePickerMode='any';
document.addEventListener('change',async e=>{let t=e.target;if(t.type==='file')pickerFinished(t);if(t.id==='sort-setting'){s.settings.sort=t.value;await commit('Sortierung gespeichert')}else if(t.dataset.categoryVisible){let c=s.categories.find(c=>c.id===t.dataset.categoryVisible);if(c){c.hidden=!t.checked;await commit('Startseite angepasst')}}else if(t.id==='waiting-visible'){s.settings.waitingTile=t.checked;await commit('Startseite angepasst')}else if(t.id==='backup-input'&&t.files[0]){let file=t.files[0];t.value='';await loadBackup(file)}else if(t.id==='template-input'&&t.files[0]){let file=t.files[0];t.value='';await loadTemplate(file)}});
document.addEventListener('click',async e=>{
 let b=e.target.closest('[data-action]');if(!b||b.disabled)return;e.preventDefault();let a=b.dataset.action,i=b.dataset.id;
 try{
 switch(a){
 case 'home':case 'all':case 'projects':case 'archive':case 'today':case 'late':case 'doneToday':case 'waiting':case 'settings':nav(a);break;
 case 'search':nav('search');$('#task-search')?.focus();break;
 case 'category':case 'waitScope':case 'project':nav(a,{id:i});break;
 case 'back':{let v=previous;nav(v.type,v);previous={type:'home'};break}
 case 'new':editTask(newBlank());break;
 case 'editTask':if(taskBy(i))editTask(taskBy(i));break;
 case 'close':closeModal();break;
 case 'toggle':await toggle(i);break;
 case 'archiveDone':await archiveDone();break;
 case 'undo':{let f=undoFn;undoFn=null;if(f)await f();break}
 case 'filter':filter=i;render();break;
 case 'sort':showSort();break;
 case 'chooseSort':sortOverride=i;closeModal();render();break;
 case 'moveTask':{let list=sortTasks(scopeTasks().filter(active)),n=list.findIndex(t=>t.id===i),j=n+Number(b.dataset.dir);if(j>=0&&j<list.length&&list[n].done===list[j].done){[list[n],list[j]]=[list[j],list[n]];list.forEach((t,k)=>t.order=k);await commit('Reihenfolge geändert')}break}
 case 'showNotes':$('#notesblock')?.classList.remove('hide');$('#notesblock textarea')?.focus();break;
 case 'pickPhoto':openPicker('#gallery-input');break;
 case 'galleryFallback':filePickerMode='photo';openPicker('#file-input');break;
 case 'takePhoto':openPicker('#camera-input');break;
 case 'pickFile':filePickerMode='any';openPicker('#file-input');break;
 case 'removeAttachment':formDraft.attachments=formDraft.attachments.filter(x=>x.id!==i);drawAttachments();break;
 case 'previewAttachment':{let x=getDraft(),at=x?.attachments.find(x=>x.id===i);if(at)showModal('Bild ansehen','<img class="large-preview" src="'+esc(at.data)+'" alt="'+esc(at.name)+'"><p class="form-hint">'+esc(at.name)+'</p><div class="modal-actions"><button class="secondary" data-action="viewAttachment" data-id="'+esc(at.id)+'">'+ico('download')+' Speichern</button><button class="primary" data-action="backEdit">Zurück</button></div>');break}
 case 'viewAttachment':case 'fallbackAttachment':{let at=formDraft?.attachments.find(x=>x.id===i);if(at)downloadBlob(at.name,blobFromData(at.data,at.type));break}
 case 'addSubtask':readSubtasks();formDraft.subtasks.push({id:id(),text:'',done:false});drawSubtasks();$('#subtasks .fieldrow:last-child input[type=text]')?.focus();break;
 case 'removeSubtask':readSubtasks();formDraft.subtasks=formDraft.subtasks.filter(x=>x.id!==i);drawSubtasks();break;
 case 'dictate':{let Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){toast('Bitte die Spracheingabe deiner Handy-Tastatur verwenden.');$('#title')?.focus();break}let recognition=new Speech();recognition.lang='de-DE';recognition.onresult=ev=>{$('#title').value=norm($('#title').value+' '+ev.results[0][0].transcript)};recognition.onerror=()=>toast('Diktieren nicht verfügbar – bitte Handy-Tastatur verwenden.');recognition.start();toast('Sprich jetzt …');break}
 case 'shareTask':await shareTask();break;
 case 'backEdit':if(formDraft)editTask(formDraft);break;
 case 'shareDone':{if(formDraft){formDraft.done=true;formDraft.doneAt=stamp();editTask(formDraft);await saveTask()}break}
 case 'shareWait':{if(formDraft){formDraft.wait=true;editTask(formDraft);$('#waitfields input[name=waitFor]')?.focus()}break}
 case 'copyShare':{let txt=$('#sharetext').value;try{await navigator.clipboard.writeText(txt);toast('Text kopiert')}catch{$('#sharetext').select();toast('Text markieren und kopieren')}break}
 case 'calendarTask':showCalendar(getDraft());break;
 case 'downloadCalendar':downloadCalendar();break;
 case 'shareCalendar':await shareCalendar();break;
 case 'nativeCalendar':nativeCalendar();break;
 case 'copyCalendarLink':copyCalendarLink();break;
 case 'copyCalendar':await copyCalendar();break;
 case 'printTask':printTask();break;
 case 'templateTask':{let x=getDraft();if(!x.title){toast('Bitte einen Aufgabennamen eintragen.');break}s.templates.push(templateFrom(x));await commit('Vorlage gespeichert');break}
 case 'useTemplate':showTemplates();break;
 case 'applyTemplate':case 'startTemplate':{let t=s.templates.find(x=>x.id===i);if(t)applyTemplate(t);break}
 case 'removeTemplate':{if(confirm('Vorlage löschen?')){s.templates=s.templates.filter(x=>x.id!==i);await commit('Vorlage gelöscht')}break}
 case 'postpone':showPostpone();break;
 case 'chooseDate':{let d=i==='tomorrow'?addDays(today(),1):i==='week'?addDays(today(),7):i==='custom'?$('#custom-date').value:'';formDraft.due=d;if(!d)formDraft.time='';editTask(formDraft);break}
 case 'deleteTask':{let x=getDraft(),t=taskBy(x.id);if(t&&confirm('Aufgabe löschen?')){s.tasks=s.tasks.filter(n=>n.id!==t.id);closeModal();await commit('Aufgabe gelöscht',async()=>{s.tasks.push(t);await commit('Aufgabe wiederhergestellt')})}break}
 case 'restore':{let x=getDraft(),t=taskBy(x.id);if(t){t.archived=false;t.archivedAt=null;t.done=false;t.doneAt=null;closeModal();await commit('Aufgabe wieder geöffnet')}break}
 case 'newCategory':editCategory();break;
 case 'editCategory':editCategory(s.categories.find(c=>c.id===i));break;
 case 'deleteCategory':{if(i==='inbox')break;if(confirm('Kategorie löschen? Aufgaben werden nach „Unsortiert“ verschoben.')){s.categories=s.categories.filter(c=>c.id!==i);s.tasks.forEach(t=>{if(t.cat===i)t.cat='inbox'});closeModal();await commit('Kategorie gelöscht')}break}
 case 'moveCategory':{let n=s.categories.findIndex(c=>c.id===i),j=n+Number(b.dataset.dir);if(j>=0&&j<s.categories.length){[s.categories[n],s.categories[j]]=[s.categories[j],s.categories[n]];await commit('Reihenfolge geändert')}break}
 case 'saveName':s.settings.name=norm($('#user-name').value).slice(0,40);await commit('Name gespeichert');break;
 case 'newProject':editProject();break;
 case 'editProject':editProject(s.projects.find(p=>p.id===i));break;
 case 'deleteProject':{if(confirm('Projekt löschen? Seine Aufgaben bleiben erhalten.')){s.projects=s.projects.filter(p=>p.id!==i);s.tasks.forEach(t=>{if(t.project===i)t.project=''});closeModal();await commit('Projekt gelöscht');nav('projects')}break}
 case 'backup':formDataDownload('Mein-ToDo-Sicherung-'+today()+'.json',JSON.stringify({format:'mein-todo-backup',version:1,state:s}),'application/json');toast('Sicherung erstellt – bitte sicher aufbewahren.');break;
 case 'restoreBackup':openPicker('#backup-input');break;
 case 'exportTemplate':formDataDownload('Mein-ToDo-Kategorien.json',JSON.stringify({format:'mein-todo-categories',version:1,categories:s.categories}),'application/json');toast('Kategorien exportiert');break;
 case 'importTemplate':openPicker('#template-input');break;
 case 'shareApp':{let url=new URL('./',location.href).href;try{if(navigator.share){await navigator.share({title:'Mein ToDo',text:'Deine persönliche, leere Aufgabenliste',url});break}await navigator.clipboard.writeText(url);toast('App-Link kopiert')}catch(err){if(err.name!=='AbortError')showModal('Leere App weitergeben','<p class="help">Diesen Link teilen. Aufgaben und persönliche Daten werden nicht weitergegeben.</p><input readonly value="'+esc(url)+'" onclick="this.select()"><button class="quiet" data-action="close">Schließen</button>')}break}
 case 'install':{if(installPrompt){await installPrompt.prompt();installPrompt=null}else showModal('App installieren','<p><b>Android:</b> Öffne diese Seite in Chrome und wähle im Dreipunkt-Menü „App installieren“ oder „Zum Startbildschirm hinzufügen“.</p><p><b>iPhone:</b> Öffne die Seite in Safari, tippe auf das Teilen-Symbol und dann auf „Zum Home-Bildschirm“.</p><button class="primary" data-action="close">Verstanden</button>');break}
 case 'importMail':showImportMail();break;
 case 'applyMail':{let subject=norm($('#mail-subject').value),body=norm($('#mail-body').value);if(subject)formDraft.title=subject;else if(!formDraft.title)formDraft.title=body.split(/\r?\n/)[0].slice(0,250);formDraft.notes=[formDraft.notes,body].filter(Boolean).join('\n\n');editTask(formDraft);break}
 }
 }catch(err){console.error(err);toast('Das hat nicht geklappt. Bitte erneut versuchen.')}
});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
function foregroundHomeAllowed(now=Date.now()){
 return hiddenSince!==null&&!dialog.open&&!activePicker&&now>pickerGraceUntil;
}
async function onVisibilityChange(){
 if(document.hidden){hiddenSince=Date.now();return}
 if(!db)return;
 if(activePicker){let pending=activePicker;setTimeout(()=>{if(activePicker===pending)pickerFinished(pending)},1800)}
 if(foregroundHomeAllowed()){nav('home');previous={type:'home'}}
 else if(!dialog.open&&!activePicker)render();
 hiddenSince=null;
 if(!dialog.open&&!activePicker){await autoArchive();await openShares()}
}
document.addEventListener('visibilitychange',onVisibilityChange);
window.addEventListener('pageshow',e=>{if(e.persisted&&!dialog.open&&!activePicker&&db){nav('home');previous={type:'home'};autoArchive()}});
setInterval(()=>{if(db&&!document.hidden&&!dialog.open&&!activePicker){if(renderedDay!==today())render();autoArchive()}},60000);
async function start(){iconsInit();main.innerHTML='<div class="loading">Aufgaben werden geladen …</div>';try{db=await dbOpen();s=await readState()||initial();view={type:'home'};previous={type:'home'};render();await autoArchive();if(navigator.serviceWorker&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline-Installation:',e));await openShares();if(new URLSearchParams(location.search).has('shareError'))toast('Die geteilten Inhalte konnten nicht übernommen werden.')}catch(err){main.innerHTML=empty('Speicher nicht verfügbar','Bitte öffne Mein ToDo in einem normalen Browserfenster mit aktiviertem lokalem Speicher.');console.error(err)}}
start();
