const SERVER="https://js-admin.onrender.com";
let callTimer=null, sec=0, stream=null;
function showTab(n,btn){document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));document.getElementById('tab-'+n).classList.add('active');if(btn){document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');}document.getElementById('sideMenu').classList.add('hidden');}
function toggleMenu(){document.getElementById('sideMenu').classList.toggle('hidden')}
function logout(){if(confirm("Logout করবা?")) location.reload();}
function searchAll(v){if(v) console.log("Search:",v);}
function like(btn){let s=btn.querySelector('span');s.innerText=parseInt(s.innerText)+1;btn.style.color="#ff3b30";}
function toggleComments(btn){btn.closest('.feed').querySelector('.comments').classList.toggle('hidden')}
function addComment(e,input){if(e.key==='Enter'&&input.value){let d=document.createElement('div');d.className='cm';d.innerHTML='<b>you:</b> '+input.value;input.parentNode.insertBefore(d,input);input.value="";}}
function sharePost(){alert("✅ Share Hoise! Link Copy Hoise!");}
function savePost(btn){btn.innerText="✅ Saved";document.getElementById('savedList').innerText="✅ ১টা Post Saved!";}
function copyCode(){alert("📋 Code Copy Hoise!");}
function runCode(){alert("✅ Output: Found at index 7");}
function runMyCode(){let c=document.getElementById('editor').value;document.getElementById('myOut').innerText="✅ Output: "+c.substring(0,80)+"... Run Hoise!";}
function publishPost(){let v=document.getElementById('postInput').value;if(!v) return alert("কিছু লিখো!");let d=document.createElement('div');d.className='feed';d.innerHTML='<div class="fh"><img src="https://i.pravatar.cc/80?img=12" class="av"><div><b>Zakir Hussain</b><small>Just now • 🌍</small></div></div><p>'+v+'</p><div class="fa"><button>❤️ 0</button><button>💬 0</button><button>🔗 Share</button></div>';document.getElementById('myPosts').prepend(d);document.getElementById('postInput').value="";alert("✅ Post Hoise!");}
function addPost(t){document.getElementById('postInput').placeholder="তুমি "+t+" Post করতেছো... লিখো!";}
function acceptFriend(b){b.innerText="✅ Friends!";b.style.background="#999";}
function viewStory(n){alert("📖 Story দেখতেছো - "+n+" এর কোড Story!");}
function editProfile(){let n=prompt("নতুন নাম লিখো:", "Zakir Hussain"); if(n) alert("✅ Profile Update Hoise! - "+n);}
function changeColor(c){document.documentElement.style.setProperty('--main',c);document.querySelectorAll('.run,.card button').forEach(b=>b.style.background=c);alert("🎨 রং বদলে গেছে! - "+c);}
function moveMenu(v){let nav=document.getElementById('bottomNav');if(v==='top') nav.classList.add('top');else nav.classList.remove('top');}
function toggleTheme(){document.body.style.background=document.body.style.background==='rgb(255,255,255)'?'#0f1419':'#fff';document.body.style.color=document.body.style.color==='rgb(0,0,0)'?'#fff':'#000';}
// MESSENGER - TERMINAL
function openMessenger(){document.getElementById('messenger').classList.remove('hidden')}
function closeMessenger(){document.getElementById('messenger').classList.add('hidden')}
function openChat(name){document.querySelectorAll('.msg-user').forEach(u=>u.classList.remove('active'));event.currentTarget.classList.add('active');let c=document.getElementById('chatMsgs');c.innerHTML+='<div class="term-line"><span class="term-user">'+name+'@js:~$</span> hello!</div>';}
function sendMsg(e){if(e.key==='Enter'){let inp=document.getElementById('chatInput');if(!inp.value) return;let c=document.getElementById('chatMsgs');c.innerHTML+='<div class="term-line"><span class="term-me">you@js:~$</span> '+inp.value+'</div>';inp.value="";}}
function sendCodeSnippet(){let c=document.getElementById('chatMsgs');c.innerHTML+='<div class="term-line"><span class="term-me">you@js:~$</span> &lt;code&gt; print("Hello") &lt;/code&gt; - Code পাঠাইছি!</div>';}
// AUDIO CALL - VIDEO নাই! শুধু AUDIO!
async function audioCall(name){
  document.getElementById('callBox').classList.remove('hidden');
  sec=0; callTimer=setInterval(()=>{sec++;let m=String(Math.floor(sec/60)).padStart(2,'0');let s=String(sec%60).padStart(2,'0');document.getElementById('callTimer').innerText=m+":"+s;},1000);
  try{
    stream = await navigator.mediaDevices.getUserMedia({audio:true, video:false}); // VIDEO FALSE! শুধু AUDIO!
    alert("📞 Audio Call শুরু! - "+name+" এর সাথে! Video নাই, শুধু কথা হবে!");
  }catch(e){ alert("📞 Audio Call শুরু! (Mic Permission দিলে কথা যাবে) - "+name); }
}
function muteCall(){alert("🎤 Mute Hoise! এখন তোমার কথা যাবে না!");}
function endCall(){clearInterval(callTimer);if(stream) stream.getTracks().forEach(t=>t.stop());document.getElementById('callBox').classList.add('hidden');alert("📞 Call শেষ!");}