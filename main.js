// JS - SignalCraft - Full Version - English - 15 Languages
const SERVER = "https://js-admin.onrender.com";

// ===== LANGUAGES - 15 - Default English =====
const LANGS = {
  en:{tagline:"Learn, Code, Build Your Career",login:"Login",new:"New?",create:"Create Account",guest:"Continue as Guest",post:"Post"},
  bn:{tagline:"শিখো, কোড করো, ক্যারিয়ার বানাও",login:"লগইন",new:"নতুন?",create:"অ্যাকাউন্ট খোলো",guest:"গেস্ট হিসাবে দেখো",post:"পোস্ট"},
  hi:{tagline:"Seekho, Code Karo, Career Banao",login:"Login",new:"Naya?",create:"Account Banao",guest:"Guest Ke Roop Me Dekho",post:"Post"},
  ur:{tagline:"Seekho, Code Karo, Career Banao",login:"Login",new:"Naya?",create:"Account Banao",guest:"Guest Ke Tor Par Dekho",post:"Post"},
  es:{tagline:"Aprende, Programa, Construye Tu Carrera",login:"Iniciar Sesión",new:"¿Nuevo?",create:"Crear Cuenta",guest:"Continuar como Invitado",post:"Publicar"},
  fr:{tagline:"Apprends, Code, Construis Ta Carrière",login:"Connexion",new:"Nouveau?",create:"Créer un Compte",guest:"Continuer en Invité",post:"Publier"},
  de:{tagline:"Lerne, Code, Baue Deine Karriere",login:"Anmelden",new:"Neu?",create:"Konto Erstellen",guest:"Als Gast Weitermachen",post:"Posten"},
  ar:{tagline:"تعلم، برمج، ابنِ مسيرتك",login:"تسجيل الدخول",new:"جديد؟",create:"إنشاء حساب",guest:"المتابعة كضيف",post:"نشر"},
  zh:{tagline:"学习、编程、成就职业",login:"登录",new:"新用户？",create:"创建账户",guest:"以游客继续",post:"发布"},
  ja:{tagline:"学ぶ、コードを書く、キャリアを築く",login:"ログイン",new:"新規？",create:"アカウント作成",guest:"ゲストとして続ける",post:"投稿"},
  ko:{tagline:"배우고, 코딩하고, 커리어를 쌓으세요",login:"로그인",new:"신규?",create:"계정 만들기",guest:"게스트로 계속",post:"게시"},
  pt:{tagline:"Aprenda, Programe, Construa Sua Carreira",login:"Entrar",new:"Novo?",create:"Criar Conta",guest:"Continuar como Convidado",post:"Publicar"},
  ru:{tagline:"Учись, Кодируй, Строй Карьеру",login:"Войти",new:"Новый?",create:"Создать Аккаунт",guest:"Продолжить как Гость",post:"Опубликовать"},
  tr:{tagline:"Öğren, Kodla, Kariyerini Kur",login:"Giriş Yap",new:"Yeni?",create:"Hesap Oluştur",guest:"Misafir Olarak Devam",post:"Paylaş"},
  id:{tagline:"Belajar, Ngoding, Bangun Karier",login:"Masuk",new:"Baru?",create:"Buat Akun",guest:"Lanjut Sebagai Tamu",post:"Posting"},
};
function changeLang(code){
  localStorage.setItem('js_lang', code);
  let t = LANGS[code] || LANGS.en;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ let k=el.getAttribute('data-i18n'); if(t[k]) el.innerText=t[k]; });
  let pb=document.querySelector('.post-now'); if(pb) pb.innerText='📤 '+t.post;
}

// ===== TABS =====
function showTab(n,btn){ document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active')); let el=document.getElementById('tab-'+n); if(el) el.classList.add('active'); if(btn){ document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); } let m=document.getElementById('sideMenu'); if(m) m.classList.add('hidden'); }
function toggleMenu(){ document.getElementById('sideMenu').classList.toggle('hidden'); }

// ===== LOGIN =====
function checkLogin(){
  let user=localStorage.getItem('js_user'); let s=document.getElementById('loginScreen'); if(!s) return;
  if(user){ s.style.display='none'; try{ let u=JSON.parse(user); let pn=document.querySelector('#tab-profile h3'); if(pn&&u.name) pn.innerText=u.name+' - JS'; }catch(e){} }
  else s.style.display='flex';
  let lang=localStorage.getItem('js_lang')||'en'; let sel=document.getElementById('langSelect'); if(sel) sel.value=lang; changeLang(lang);
  loadProfilePic();
}
function doLogin(){
  let name=document.getElementById('loginName').value.trim(); let pass=document.getElementById('loginPass').value.trim(); let msg=document.getElementById('loginMsg');
  if(!name||!pass){ msg.innerText='Please enter username and password!'; return; }
  let saved=JSON.parse(localStorage.getItem('js_accounts')||'[]');
  let found=saved.find(a=>a.user===name&&a.pass===pass);
  if(name==='zakir'&&pass==='1234') found={name:'Zakir Hussain',user:'zakir'};
  if(found){ localStorage.setItem('js_user',JSON.stringify({name:found.name,user:name})); msg.innerText='Welcome '+found.name+'!'; setTimeout(()=>{ document.getElementById('loginScreen').style.display='none'; location.reload(); },700); }
  else msg.innerText='Wrong username / password! Try Demo: zakir / 1234 or Create Account!';
}
function showSignup(){ document.getElementById('loginForm').classList.add('hidden'); document.getElementById('signupForm').classList.remove('hidden'); }
function showLogin(){ document.getElementById('signupForm').classList.add('hidden'); document.getElementById('loginForm').classList.remove('hidden'); }
function doSignup(){
  let name=document.getElementById('suName').value.trim(); let user=document.getElementById('suUser').value.trim(); let pass=document.getElementById('suPass').value.trim(); let msg=document.getElementById('loginMsg');
  if(!name||!user||!pass){ msg.innerText='Please fill all fields!'; return; }
  let saved=JSON.parse(localStorage.getItem('js_accounts')||'[]');
  if(saved.find(a=>a.user===user)){ msg.innerText='This username already exists!'; return; }
  saved.push({name,user,pass}); localStorage.setItem('js_accounts',JSON.stringify(saved)); localStorage.setItem('js_user',JSON.stringify({name,user}));
  msg.innerText='Account created! Welcome '+name+'!'; setTimeout(()=>{ document.getElementById('loginScreen').style.display='none'; location.reload(); },700);
}
function guestLogin(){ localStorage.setItem('js_user',JSON.stringify({name:'Guest',user:'guest'})); document.getElementById('loginScreen').style.display='none'; }
function logout(){ if(confirm('Logout?')){ localStorage.removeItem('js_user'); location.reload(); } }

// ===== SEARCH =====
let DATA=[
  {type:'people',title:'maya.codes',sub:'Python Developer • 12K Followers',tab:'profile',icon:'👩‍💻'},
  {type:'people',title:'dev_kaito',sub:'React Developer • 8K Followers',tab:'profile',icon:'👨‍💻'},
  {type:'people',title:'sara.builds',sub:'Full Stack • 5K Followers',tab:'profile',icon:'👩‍💻'},
  {type:'code',title:'binary_search.py - Python',sub:'Binary Search - O(log n)',tab:'home',icon:'🐍'},
  {type:'code',title:'Calculator - Python Challenge',sub:'Build Calculator in 10 lines!',tab:'code',icon:'💻'},
  {type:'jobs',title:'Junior Python Dev - Dhaka',sub:'Dhaka • Remote',tab:'jobs',icon:'💼'},
  {type:'jobs',title:'React Dev - Remote',sub:'Remote • Full Time',tab:'jobs',icon:'💼'},
  {type:'learn',title:'Python in 1 Day',sub:'10 Lessons • Free',tab:'learn',icon:'🐍'},
  {type:'learn',title:'HTML + CSS',sub:'8 Lessons • Free',tab:'learn',icon:'🌐'},
];
let currentFilter='all';
function openSearch(){ let o=document.getElementById('searchOverlay'); if(o){ o.classList.remove('hidden'); setTimeout(()=>{ let i=document.getElementById('realSearch'); if(i) i.focus(); },100); } }
function closeSearch(){ let o=document.getElementById('searchOverlay'); if(o) o.classList.add('hidden'); }
function filterSearch(t,b){ currentFilter=t; document.querySelectorAll('.search-tabs button').forEach(x=>x.classList.remove('active')); if(b) b.classList.add('active'); let inp=document.getElementById('realSearch'); doSearch(inp?inp.value:''); }
function doSearch(q){
  let box=document.getElementById('searchResults'); if(!box) return;
  q=(q||'').toLowerCase().trim();
  if(!q){ box.innerHTML='<p class="search-hint">Type above to search - e.g. maya, python, jobs</p>'; return; }
  let f=DATA.filter(d=>(currentFilter==='all'||d.type===currentFilter)&&(d.title.toLowerCase().includes(q)||d.sub.toLowerCase().includes(q)));
  if(f.length===0){ box.innerHTML='<p class="search-hint">No results for "'+q+'"</p>'; return; }
  box.innerHTML=f.map(d=>`<div class="search-item" onclick="goToResult('${d.tab}')"><span class="search-icon">${d.icon}</span><div><b>${d.title}</b><small>${d.sub}</small></div><span>→</span></div>`).join('');
}
function goToResult(tab){ closeSearch(); showTab(tab); }

// ===== POST / FEED / EXTRA ACTIONS =====
function like(btn){ let s=btn.querySelector('span'); if(s) s.innerText=parseInt(s.innerText||'0')+1; btn.style.color="#ff3b30"; }
function toggleComments(btn){ let c=btn.closest('.feed').querySelector('.comments'); if(c) c.classList.toggle('hidden'); }
function addComment(e,input){ if(e.key==='Enter'&&input.value){ let d=document.createElement('div'); d.className='cm'; d.innerHTML='<b>you:</b> '+input.value; input.parentNode.insertBefore(d,input); input.value=""; } }
function sharePost(){ showToast('Link copied! Shared!'); }
function savePost(btn){ btn.innerText="✅ Saved"; let sl=document.getElementById('savedList'); if(sl) sl.innerText="✅ 1 Post Saved!"; }
function copyCode(){ showToast('Code copied!'); }
function runCode(){ let o=document.querySelector('.out'); if(o) o.innerText='✅ Output: Found at index 7'; }
function runMyCode(){ let c=document.getElementById('editor'); let o=document.getElementById('myOut'); if(c&&o) o.innerText='✅ Output: '+c.value.substring(0,80)+'...'; }
function joinGroup(b){ b.innerText='✅ Joined!'; b.style.background='#999'; }
function buyNow(b){ b.innerText='✅ Ordered!'; showToast('Order placed!'); }
function applyJob(b){ b.innerText='✅ Applied!'; showToast('Application sent!'); }
function joinChallenge(b){ b.innerText='✅ Joined Challenge!'; }
function startLearn(b){ b.innerText='▶️ Learning...'; showToast('Lesson started!'); }
function joinEvent(b){ b.innerText='✅ Interested!'; }
function showToast(msg){
  let t=document.createElement('div'); t.innerText=msg; t.style.cssText='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#00e676;color:#000;padding:10px 18px;border-radius:20px;font-weight:bold;z-index:999';
  document.body.appendChild(t); setTimeout(()=>t.remove(),2000);
}

// ===== PHOTO / VIDEO UPLOAD =====
let selectedFileURL='';
function previewFile(e){
  let file=e.target.files[0]; if(!file) return;
  let reader=new FileReader();
  reader.onload=function(ev){
    selectedFileURL=ev.target.result;
    let isVideo=file.type.startsWith('video');
    document.getElementById('filePreview').innerHTML=isVideo?'<video src="'+selectedFileURL+'" controls style="width:100%;border-radius:10px;margin-top:8px"></video><p>✅ Video ready! Now Post!</p>':'<img src="'+selectedFileURL+'" style="width:100%;border-radius:10px;margin-top:8px"><p>✅ Photo ready! Now Post!</p>';
  };
  reader.readAsDataURL(file);
}
function publishPost(){
  let inp=document.getElementById('postInput'); if(!inp) return;
  let v=inp.value.trim(); if(!v&&!selectedFileURL) return;
  let media='';
  if(selectedFileURL){ if(selectedFileURL.startsWith('data:video')) media='<video src="'+selectedFileURL+'" controls style="width:100%;border-radius:10px;margin:8px 0"></video>'; else media='<img src="'+selectedFileURL+'" style="width:100%;border-radius:10px;margin:8px 0">'; }
  let d=document.createElement('div'); d.className='feed';
  let pic=localStorage.getItem('js_profile_pic')||'https://i.pravatar.cc/80?img=12';
  d.innerHTML='<div class="fh"><img src="'+pic+'" class="av"><div><b>Zakir Hussain</b><small>Just now • 🌍</small></div></div><p>'+v+'</p>'+media+'<div class="fa"><button>❤️ 0</button><button>💬 0</button><button>🔗 Share</button></div>';
  let mp=document.getElementById('myPosts'); if(mp) mp.prepend(d);
  inp.value=""; document.getElementById('filePreview').innerHTML=''; selectedFileURL='';
  showToast('✅ Posted!');
}
function addPost(t){ let inp=document.getElementById('postInput'); if(inp) inp.placeholder='You are posting '+t+'...'; }
function acceptFriend(b){ b.innerText="✅ Friends!"; }
function viewStory(n){ showToast('Viewing '+n+' Story...'); }
function editProfile(){ let n=prompt("New Name:", "Zakir Hussain"); if(n){ let pn=document.querySelector('#tab-profile h3'); if(pn) pn.innerText=n+' - JS'; } }
function changeColor(c){ document.querySelectorAll('.run,.card button').forEach(b=>b.style.background=c); }
function moveMenu(v){ let nav=document.getElementById('bottomNav'); if(!nav) return; if(v==='top') nav.classList.add('top'); else nav.classList.remove('top'); }
function toggleTheme(){ document.body.style.background=document.body.style.background==='rgb(255,255,255)'?'#0f1419':'#fff'; document.body.style.color=document.body.style.color==='rgb(0,0,0)'?'#fff':'#000'; }
function toggleNoti(b){ b.innerText=b.innerText==='ON'?'OFF':'ON'; }

// ===== PROFILE PHOTO + COVER =====
function changeProfilePic(e){
  let file=e.target.files[0]; if(!file) return;
  let reader=new FileReader();
  reader.onload=function(ev){
    let url=ev.target.result;
    let big=document.getElementById('myProfilePic'); if(big) big.src=url;
    let top=document.getElementById('topProfilePic'); if(top) top.src=url;
    let home=document.getElementById('homeProfilePic'); if(home) home.src=url;
    localStorage.setItem('js_profile_pic', url);
    showToast('✅ Profile photo changed!');
  };
  reader.readAsDataURL(file);
}
function changeCover(e){
  let file=e.target.files[0]; if(!file) return;
  let reader=new FileReader();
  reader.onload=function(ev){
    document.getElementById('coverImg').src=ev.target.result;
    localStorage.setItem('js_cover_pic', ev.target.result);
    showToast('✅ Cover photo changed!');
  };
  reader.readAsDataURL(file);
}
function loadProfilePic(){
  let saved=localStorage.getItem('js_profile_pic'); if(saved){
    let big=document.getElementById('myProfilePic'); if(big) big.src=saved;
    let top=document.getElementById('topProfilePic'); if(top) top.src=saved;
    let home=document.getElementById('homeProfilePic'); if(home) home.src=saved;
  }
  let cover=localStorage.getItem('js_cover_pic'); if(cover){ let c=document.getElementById('coverImg'); if(c) c.src=cover; }
}

// ===== MESSENGER =====
function openMessenger(){ let m=document.getElementById('messenger'); if(m) m.classList.remove('hidden'); }
function closeMessenger(){ let m=document.getElementById('messenger'); if(m) m.classList.add('hidden'); }
function openChat(name){ document.querySelectorAll('.msg-user').forEach(u=>u.classList.remove('active')); if(event&&event.currentTarget) event.currentTarget.classList.add('active'); let c=document.getElementById('chatMsgs'); if(c) c.innerHTML+='<div class="term-line"><span class="term-user">'+name+'@js:~$</span> hello!</div>'; }
function sendMsg(e){ if(e.key==='Enter'){ let inp=document.getElementById('chatInput'); if(!inp.value) return; let c=document.getElementById('chatMsgs'); if(c) c.innerHTML+='<div class="term-line"><span class="term-me">you@js:~$</span> '+inp.value+'</div>'; inp.value=""; } }
function sendCodeSnippet(){ let c=document.getElementById('chatMsgs'); if(c) c.innerHTML+='<div class="term-line"><span class="term-me">you@js:~$</span> &lt;code&gt; print("Hello") &lt;/code&gt; - Code sent!</div>'; }

// ===== AUDIO CALL - NO ALERT! NO VIDEO! =====
let callTimer=null, sec=0, stream=null, currentCallName='';
async function audioCall(name){
  currentCallName=name;
  let box=document.getElementById('callBox');
  if(box){
    box.classList.remove('hidden');
    box.innerHTML=`<div class="call-ui"><img src="https://i.pravatar.cc/100?img=47" class="call-avatar"><h3>${name}</h3><p id="callStatus">📞 Calling... Ringing...</p><p class="call-timer" id="callTimer">00:00</p><div class="call-controls"><button class="call-btn-mute" onclick="muteCall()">🎤 Mute</button><button class="call-btn-speaker" onclick="toggleSpeaker()">🔊 Speaker</button><button class="call-btn-end" onclick="endCall()">🔴 End</button></div><small>Audio Only - No Video</small></div>`;
  }
  sec=0; if(callTimer) clearInterval(callTimer);
  callTimer=setInterval(()=>{ sec++; let m=String(Math.floor(sec/60)).padStart(2,'0'); let s=String(sec%60).padStart(2,'0'); let t=document.getElementById('callTimer'); if(t) t.innerText=m+":"+s; let st=document.getElementById('callStatus'); if(st&&sec===3) st.innerText='🟢 Connected - Talk now!'; },1000);
  try{ stream=await navigator.mediaDevices.getUserMedia({audio:true, video:false}); }catch(e){ console.log('Mic permission needed'); }
}
function toggleSpeaker(){ let st=document.getElementById('callStatus'); if(st) st.innerText='🔊 Speaker ON!'; }
function muteCall(){ let st=document.getElementById('callStatus'); if(st) st.innerText='🔇 Muted'; if(stream) stream.getAudioTracks().forEach(t=>t.enabled=false); }
function endCall(){ if(callTimer) clearInterval(callTimer); if(stream) stream.getTracks().forEach(t=>t.stop()); let box=document.getElementById('callBox'); if(box){ box.innerHTML='<p style="text-align:center;padding:10px">📞 Call ended with '+currentCallName+' - '+sec+' seconds ✅</p>'; setTimeout(()=>box.classList.add('hidden'),2000); } }

// ===== START =====
document.addEventListener('DOMContentLoaded', ()=>{
  checkLogin();
  let inp=document.getElementById('postInput');
  if(inp) inp.addEventListener('keypress',(e)=>{ if(e.key==='Enter'&&inp.value.trim()!=="") publishPost(); });
});