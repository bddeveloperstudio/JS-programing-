// =====================================================
// JS - SignalCraft Programming Platform
// main.js - পুরা মগজ! Firebase ছাড়া!
// =====================================================
const SERVER = "https://js-admin.onrender.com";

// ===== 1. TAB / MENU =====
function showTab(n, btn){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  let el = document.getElementById('tab-'+n);
  if(el) el.classList.add('active');
  if(btn){
    document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  }
  let menu = document.getElementById('sideMenu');
  if(menu) menu.classList.add('hidden');
}
function toggleMenu(){
  document.getElementById('sideMenu').classList.toggle('hidden');
}
function searchAll(v){ if(v) openSearch(); }

// ===== 2. LOGIN SYSTEM - Firebase ছাড়া! =====
function checkLogin(){
  let user = localStorage.getItem('js_user');
  let screen = document.getElementById('loginScreen');
  if(!screen) return;
  if(user){
    screen.style.display='none';
    try{
      let u = JSON.parse(user);
      let pn = document.querySelector('#tab-profile h3');
      if(pn && u.name) pn.innerText = u.name + ' - JS';
    }catch(e){}
  } else {
    screen.style.display='flex';
  }
}
function doLogin(){
  let name = document.getElementById('loginName').value.trim();
  let pass = document.getElementById('loginPass').value.trim();
  let msg = document.getElementById('loginMsg');
  if(!name || !pass){ msg.innerText='❌ নাম + Password ২টাই লিখো!'; return; }
  let saved = JSON.parse(localStorage.getItem('js_accounts')||'[]');
  let found = saved.find(a=>a.user===name && a.pass===pass);
  if(name==='zakir' && pass==='1234') found = {name:'Zakir Hussain', user:'zakir'};
  if(found){
    localStorage.setItem('js_user', JSON.stringify({name: found.name, user: name}));
    msg.innerText='✅ Login হইছে! স্বাগতম '+found.name+'!';
    setTimeout(()=>{ document.getElementById('loginScreen').style.display='none'; location.reload(); },800);
  } else {
    msg.innerText='❌ ভুল Username / Password! নতুন হলে - নতুন Account খোলো! Demo: zakir / 1234';
  }
}
function showSignup(){
  document.getElementById('loginForm').classList.add('hidden');
  document.getElementById('signupForm').classList.remove('hidden');
}
function showLogin(){
  document.getElementById('signupForm').classList.add('hidden');
  document.getElementById('loginForm').classList.remove('hidden');
}
function doSignup(){
  let name=document.getElementById('suName').value.trim();
  let user=document.getElementById('suUser').value.trim();
  let pass=document.getElementById('suPass').value.trim();
  let skill=document.getElementById('suSkill') ? document.getElementById('suSkill').value : 'Python';
  let msg=document.getElementById('loginMsg');
  if(!name||!user||!pass){ msg.innerText='❌ ৩টা ঘরই পূরণ করো!'; return; }
  let saved=JSON.parse(localStorage.getItem('js_accounts')||'[]');
  if(saved.find(a=>a.user===user)){ msg.innerText='❌ এই Username আগেই আছে! অন্য Username দাও!'; return; }
  saved.push({name,user,pass,skill});
  localStorage.setItem('js_accounts', JSON.stringify(saved));
  localStorage.setItem('js_user', JSON.stringify({name,user,skill}));
  msg.innerText='✅ Account হইছে! স্বাগতম '+name+'!';
  setTimeout(()=>{ document.getElementById('loginScreen').style.display='none'; location.reload(); },800);
}
function guestLogin(){
  localStorage.setItem('js_user', JSON.stringify({name:'Guest', user:'guest'}));
  document.getElementById('loginScreen').style.display='none';
  alert('👀 Guest হিসাবে ঢুকলা! Post করতে চাইলে Login করতে হবে!');
}
function logout(){
  if(confirm('Logout করবা?')){
    localStorage.removeItem('js_user');
    location.reload();
  }
}

// ===== 3. SEARCH - ১০০% কাজ করবে! =====
let DATA = [
  {type:'people', title:'maya.codes', sub:'Python Developer • 12K Followers', tab:'profile', icon:'👩‍💻'},
  {type:'people', title:'dev_kaito', sub:'React Developer • 8K Followers', tab:'profile', icon:'👨‍💻'},
  {type:'people', title:'sara.builds', sub:'Full Stack • 5K Followers', tab:'profile', icon:'👩‍💻'},
  {type:'people', title:'Zakir Hussain - JS', sub:'Founder - JS SignalCraft', tab:'profile', icon:'👤'},
  {type:'code', title:'binary_search.py - Python', sub:'Binary Search - O(log n) - maya.codes', tab:'home', icon:'🐍'},
  {type:'code', title:'Calculator - Python Challenge', sub:'১০ লাইনে Calculator বানাও!', tab:'code', icon:'💻'},
  {type:'code', title:'Portfolio - Next.js + React', sub:'dev_kaito এর Portfolio Code', tab:'home', icon:'⚛️'},
  {type:'jobs', title:'Junior Python Dev - 30K - Dhaka', sub:'Dhaka • Remote • Apply Now', tab:'jobs', icon:'💼'},
  {type:'jobs', title:'React Dev - 45K - Remote', sub:'Remote • Full Time', tab:'jobs', icon:'💼'},
  {type:'learn', title:'Python ১ দিনে শিখো!', sub:'১০টা Lesson • ফ্রি', tab:'learn', icon:'🐍'},
  {type:'learn', title:'HTML + CSS - ওয়েবসাইট বানাও!', sub:'৮টা Lesson • ফ্রি', tab:'learn', icon:'🌐'},
  {type:'learn', title:'JavaScript - React এর বেস!', sub:'১২টা Lesson • ফ্রি', tab:'learn', icon:'⚡'},
];
let currentFilter = 'all';
function openSearch(){
  let o = document.getElementById('searchOverlay');
  if(o){ o.classList.remove('hidden'); setTimeout(()=>{ let inp=document.getElementById('realSearch'); if(inp) inp.focus(); },100); }
  else { let q = prompt('🔍 কি Search করবা? যেমন: maya, python, jobs'); if(q) doSearch(q); }
}
function closeSearch(){ let o=document.getElementById('searchOverlay'); if(o) o.classList.add('hidden'); }
function quickSearch(word){ let inp=document.getElementById('realSearch'); if(inp) inp.value=word; doSearch(word); }
function filterSearch(type, btn){
  currentFilter = type;
  document.querySelectorAll('.search-tabs button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  let inp=document.getElementById('realSearch'); doSearch(inp?inp.value:'');
}
function doSearch(q){
  let box = document.getElementById('searchResults');
  if(!box) return;
  q = (q||'').toLowerCase().trim();
  if(!q){ box.innerHTML='<p class="search-hint">👆 উপরে লিখো - যেমন: <b onclick="quickSearch(\'maya\')">maya</b> • <b onclick="quickSearch(\'python\')">python</b> • <b onclick="quickSearch(\'jobs\')">jobs</b></p>'; return; }
  let filtered = DATA.filter(d => (currentFilter==='all' || d.type===currentFilter) && (d.title.toLowerCase().includes(q) || d.sub.toLowerCase().includes(q)));
  if(filtered.length===0){ box.innerHTML='<p class="search-hint">❌ "'+q+'" - কিছু পাওয়া যায় নাই!</p>'; return; }
  box.innerHTML = filtered.map(d=>`<div class="search-item" onclick="goToResult('${d.tab}')"><span class="search-icon">${d.icon}</span><div><b>${d.title}</b><small>${d.sub}</small></div><span>→</span></div>`).join('');
}
function goToResult(tab){ closeSearch(); showTab(tab); }

// ===== 4. POST / FEED / LIKE / COMMENT =====
function like(btn){
  let s=btn.querySelector('span');
  if(s){ s.innerText=parseInt(s.innerText||'0')+1; }
  btn.style.color="#ff3b30";
}
function toggleComments(btn){
  let c = btn.closest('.feed').querySelector('.comments');
  if(c) c.classList.toggle('hidden');
}
function addComment(e,input){
  if(e.key==='Enter' && input.value){
    let d=document.createElement('div'); d.className='cm'; d.innerHTML='<b>you:</b> '+input.value;
    input.parentNode.insertBefore(d,input); input.value="";
  }
}
function sharePost(){ alert("✅ Share Hoise! Link Copy Hoise!"); }
function savePost(btn){
  btn.innerText="✅ Saved";
  let sl=document.getElementById('savedList'); if(sl) sl.innerText="✅ ১টা Post Saved!";
}
function copyCode(){ alert("📋 Code Copy Hoise!"); }
function runCode(){ alert("✅ Output: Found at index 7"); }
function runMyCode(){
  let c=document.getElementById('editor'); let o=document.getElementById('myOut');
  if(c && o) o.innerText="✅ Output: "+c.value.substring(0,80)+"... Run Hoise!";
}
function publishPost(){
  let inp=document.getElementById('postInput'); if(!inp) return;
  let v=inp.value.trim(); if(!v) return alert("কিছু লিখো!");
  let d=document.createElement('div'); d.className='feed';
  d.innerHTML='<div class="fh"><img src="https://i.pravatar.cc/80?img=12" class="av"><div><b>Zakir Hussain</b><small>Just now • 🌍</small></div></div><p>'+v+'</p><div class="fa"><button>❤️ 0</button><button>💬 0</button><button>🔗 Share</button></div>';
  let mp=document.getElementById('myPosts'); if(mp) mp.prepend(d);
  inp.value=""; alert("✅ Post Hoise!");
}
function addPost(t){ let inp=document.getElementById('postInput'); if(inp) inp.placeholder="তুমি "+t+" Post করতেছো... লিখো!"; }
function acceptFriend(b){ b.innerText="✅ Friends!"; b.style.background="#999"; }
function viewStory(n){ alert("📖 Story দেখতেছো - "+n+" এর কোড Story!"); }
function editProfile(){ let n=prompt("নতুন নাম লিখো:", "Zakir Hussain"); if(n) alert("✅ Profile Update Hoise! - "+n); }
function changeColor(c){ document.querySelectorAll('.run,.card button').forEach(b=>b.style.background=c); alert("🎨 রং বদলে গেছে! - "+c); }
function moveMenu(v){ let nav=document.getElementById('bottomNav'); if(!nav) return; if(v==='top') nav.classList.add('top'); else nav.classList.remove('top'); }
function toggleTheme(){ document.body.style.background = document.body.style.background==='rgb(255,255,255)' ? '#0f1419' : '#fff'; }

// ===== 5. MESSENGER - TERMINAL =====
function openMessenger(){ let m=document.getElementById('messenger'); if(m) m.classList.remove('hidden'); }
function closeMessenger(){ let m=document.getElementById('messenger'); if(m) m.classList.add('hidden'); }
function openChat(name){
  document.querySelectorAll('.msg-user').forEach(u=>u.classList.remove('active'));
  if(event && event.currentTarget) event.currentTarget.classList.add('active');
  let c=document.getElementById('chatMsgs'); if(c) c.innerHTML+='<div class="term-line"><span class="term-user">'+name+'@js:~$</span> hello!</div>';
}
function sendMsg(e){
  if(e.key==='Enter'){ let inp=document.getElementById('chatInput'); if(!inp.value) return; let c=document.getElementById('chatMsgs'); if(c) c.innerHTML+='<div class="term-line"><span class="term-me">you@js:~$</span> '+inp.value+'</div>'; inp.value=""; }
}
function sendCodeSnippet(){ let c=document.getElementById('chatMsgs'); if(c) c.innerHTML+='<div class="term-line"><span class="term-me">you@js:~$</span> &lt;code&gt; print("Hello") &lt;/code&gt; - Code পাঠাইছি!</div>'; }

// ===== 6. AUDIO CALL - VIDEO নাই! শুধু AUDIO! =====
let callTimer=null, sec=0, stream=null;
async function audioCall(name){
  let box=document.getElementById('callBox'); if(box) box.classList.remove('hidden');
  sec=0;
  if(callTimer) clearInterval(callTimer);
  callTimer=setInterval(()=>{ sec++; let m=String(Math.floor(sec/60)).padStart(2,'0'); let s=String(sec%60).padStart(2,'0'); let t=document.getElementById('callTimer'); if(t) t.innerText=m+":"+s; },1000);
  try{
    stream = await navigator.mediaDevices.getUserMedia({audio:true, video:false});
    alert("📞 Audio Call শুরু! - "+name+" এর সাথে! Video নাই, শুধু কথা হবে!");
  }catch(e){ alert("📞 Audio Call শুরু! (Mic Permission দিলে কথা যাবে) - "+name); }
}
function muteCall(){ alert("🎤 Mute Hoise! এখন তোমার কথা যাবে না!"); }
function endCall(){
  if(callTimer) clearInterval(callTimer);
  if(stream) stream.getTracks().forEach(t=>t.stop());
  let box=document.getElementById('callBox'); if(box) box.classList.add('hidden');
  alert("📞 Call শেষ!");
}

// ===== 7. START =====
document.addEventListener('DOMContentLoaded', ()=>{
  checkLogin();
  let inp = document.getElementById('postInput');
  if(inp) inp.addEventListener('keypress', (e)=>{
    if(e.key==='Enter' && inp.value.trim()!==""){ publishPost(); }
  });
  // সার্ভারে Visit পাঠাও - Firebase ছাড়া!
  fetch(SERVER + "/api/visit", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({page:"platform"})}).catch(()=>{});
});