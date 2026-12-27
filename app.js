const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];let toastTimer;function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function openDialog(id){const d=$(id);if(d&&typeof d.showModal==='function')d.showModal()}
function showPage(page){const titles={home:['سلام، به جوانا خوش اومدی ✦','اینجا ایده‌ها دیده می‌شن و دوستی‌ها شکل می‌گیرن.'],explore:['بگرد و کشف کن','آدم‌ها، ایده‌ها و موضوع‌های تازه منتظر تو هستن.'],reels:['ویدیوهای جوانا','لحظه‌های کوتاه و خلاقیت‌های بی‌پایان.'],messages:['پیام‌های تو','گفت‌وگوهای تازه به‌زودی اینجا در دسترس قرار می‌گیرن.'],challenges:['چالش‌های جوانا','ایده‌هات رو به تجربه‌های تازه تبدیل کن.'],market:['بازارچه جوانا','خرید و فروش امن و ساده؛ به‌زودی.'],profile:['پروفایل تو','داستان خودت رو بساز و با بقیه به اشتراک بذار.']};const t=titles[page]||titles.home;$('#pageTitle').textContent=t[0];$('#pageSubtitle').textContent=t[1];$$('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));if(page!=='home')toast('بخش «'+t[0]+'» در نسخه‌های بعدی کامل می‌شه.')}
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function composer(){openDialog('#composer')}$('#createBtn').addEventListener('click',composer);$('#mobileCreate').addEventListener('click',composer);$('#addStory').addEventListener('click',()=>toast('ساخت استوری به‌زودی فعال می‌شه.'));$('#allStories').addEventListener('click',()=>toast('استوری‌های بیشتر به‌زودی اضافه می‌شن.'));
$('#loginBtn').addEventListener('click',()=>openDialog('#authModal'));$('#sideJoin').addEventListener('click',()=>openDialog('#authModal'));$('#demoLogin').addEventListener('click',()=>toast('اتصال ثبت‌نام واقعی در مرحله بعد انجام می‌شه.'));
$('#postText').addEventListener('input',e=>$('#charCount').textContent=e.target.value.length+' / ۵۰۰');$('#postForm').addEventListener('submit',e=>{e.preventDefault();const text=$('#postText').value.trim();if(!text){toast('اول چیزی بنویس 🙂');return}const card=document.createElement('article');card.className='post-card';card.innerHTML='<div class="post-head"><div class="user-line"><div class="avatar avatar-self">ش</div><div><b>شما</b><small>همین الان</small></div></div></div><p class="post-text"></p><div class="post-stats"><span>❤ ۰ پسند</span><span>۰ دیدگاه</span></div><div class="post-actions"><button class="action-btn like-btn">♡ <span>پسند</span></button><button class="action-btn comment-btn">▢ <span>دیدگاه</span></button><button class="action-btn share-btn">↗ <span>بازنشر</span></button><button class="action-btn save-btn">♧</button></div>';card.querySelector('.post-text').textContent=text;$('#feed').prepend(card);$('#composer').close();$('#postText').value='';$('#charCount').textContent='۰ / ۵۰۰';bindPost(card);toast('پست به پیش‌نمایش اضافه شد؛ برای انتشار عمومی باید حساب کاربری متصل شود.')});
$('#addPhoto').addEventListener('click',()=>toast('بارگذاری عکس در مرحله اتصال فضای ذخیره‌سازی فعال می‌شه.'));
function bindPost(card){card.querySelector('.like-btn')?.addEventListener('click',e=>{const b=e.currentTarget;b.classList.toggle('liked');b.innerHTML=b.classList.contains('liked')?'♥ <span>پسند شد</span>':'♡ <span>پسند</span>'});card.querySelector('.comment-btn')?.addEventListener('click',()=>toast('دیدگاه‌ها پس از راه‌اندازی حساب‌ها فعال می‌شن.'));card.querySelector('.share-btn')?.addEventListener('click',()=>toast('بازنشر به‌زودی فعال می‌شه.'));card.querySelector('.save-btn')?.addEventListener('click',e=>{e.currentTarget.classList.toggle('liked');toast('وضعیت ذخیره‌سازی تغییر کرد.')});card.querySelector('.play-btn')?.addEventListener('click',()=>toast('پخش‌کننده موسیقی در نسخه بعدی اضافه می‌شه.'))}$$('.post-card').forEach(bindPost);
$$('.feed-tab').forEach(b=>b.addEventListener('click',()=>{$$('.feed-tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.filter!=='for-you')toast('این فید پس از اتصال حساب‌ها شخصی‌سازی می‌شه.')}));$('#joinChallenge').addEventListener('click',()=>toast('ثبت‌نام چالش به‌زودی فعال می‌شه.'));$('#refreshTrends').addEventListener('click',()=>toast('موضوع‌های محبوب تازه‌سازی شدند.'));$('#filterBtn').addEventListener('click',()=>toast('فیلترهای پیشرفته به‌زودی اضافه می‌شن.'));$('#notificationBtn').addEventListener('click',()=>toast('هنوز اعلان تازه‌ای نداری.'));
$('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim())toast('جست‌وجوی «'+e.target.value.trim()+'» پس از اتصال پایگاه داده فعال می‌شه.')});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus()}});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
/* JAVANA live backend integration. Requires a separate Supabase project and schema.sql. */
(function(){
 const ready=!!(window.supabase&&window.JAVANA_SUPABASE_URL&&window.JAVANA_SUPABASE_ANON_KEY&&!window.JAVANA_SUPABASE_URL.includes('PASTE_')&&!window.JAVANA_SUPABASE_ANON_KEY.includes('PASTE_'));
 if(!ready){const hint=document.querySelector('#authHint');if(hint)hint.textContent='برای فعال‌سازی، آدرس و کلید عمومی پروژه جدید جوانا را در supabase-config.js قرار بده.';return;}
 const db=window.supabase.createClient(window.JAVANA_SUPABASE_URL,window.JAVANA_SUPABASE_ANON_KEY);
 let user=null;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function authMessage(m){const h=document.querySelector('#authHint');if(h)h.textContent=m;}
 function updateUserUI(u){user=u;const box=document.querySelector('.mini-profile');if(box&&u){const name=u.user_metadata?.display_name||u.email?.split('@')[0]||'عضو جوانا';box.innerHTML='<div class="avatar avatar-self">'+esc(name.slice(0,1))+'</div><div><b>'+esc(name)+'</b><small>@'+esc(u.user_metadata?.username||'member')+'</small></div>';const b=document.querySelector('#loginBtn');if(b)b.textContent='خروج از حساب';}}
 async function loadLiveFeed(){
  const feed=document.querySelector('#feed');if(!feed)return;
  const {data:posts,error}=await db.from('posts').select('id,user_id,body,media_url,media_type,created_at').order('created_at',{ascending:false}).limit(40);
  if(error){toast('بارگذاری پست‌ها ناموفق بود: '+error.message);return;}
  if(!posts?.length){feed.innerHTML='<div class="side-card"><h3>هنوز پستی منتشر نشده ✨</h3><p>اولین پست جوانا رو تو منتشر کن.</p></div>';return;}
  const ids=[...new Set(posts.map(p=>p.user_id))];
  const {data:profiles}=await db.from('profiles').select('id,username,display_name,avatar_url').in('id',ids);
  const byId=Object.fromEntries((profiles||[]).map(p=>[p.id,p]));
  const {data:likes}=await db.from('likes').select('post_id,user_id').in('post_id',posts.map(p=>p.id));
  const {data:comments}=await db.from('comments').select('post_id').in('post_id',posts.map(p=>p.id));
  feed.innerHTML=posts.map(p=>{
   const profile=byId[p.user_id]||{};const mine=(likes||[]).some(l=>l.post_id===p.id&&l.user_id===user?.id);
   const count=(likes||[]).filter(l=>l.post_id===p.id).length;const cc=(comments||[]).filter(c=>c.post_id===p.id).length;
   const media=p.media_url?(p.media_type==='video'?'<video controls playsinline src="'+esc(p.media_url)+'"></video>':'<img class="live-media" src="'+esc(p.media_url)+'" alt="رسانه پست">'):'';
   return '<article class="post-card live-post" data-id="'+p.id+'"><div class="post-head"><div class="user-line"><div class="avatar avatar-purple">'+esc((profile.display_name||profile.username||'ج').slice(0,1))+'</div><div><b>'+esc(profile.display_name||profile.username||'عضو جوانا')+'</b><small>@'+esc(profile.username||'member')+' · '+new Date(p.created_at).toLocaleString('fa-IR')+'</small></div></div></div><p class="post-text">'+esc(p.body).replace(/\n/g,'<br>')+'</p>'+media+'<div class="post-stats"><span>'+count+' پسند</span><span>'+cc+' دیدگاه</span></div><div class="post-actions"><button class="action-btn live-like '+(mine?'liked':'')+'" data-id="'+p.id+'">'+(mine?'♥':'♡')+' <span>پسند</span></button><button class="action-btn live-comment" data-id="'+p.id+'">▢ <span>دیدگاه</span></button></div></article>';
  }).join('');
  feed.querySelectorAll('.live-like').forEach(b=>b.addEventListener('click',async()=>{
   if(!user){toast('اول وارد حساب شو');return;}
   const id=b.dataset.id;const exists=b.classList.contains('liked');
   const res=exists?await db.from('likes').delete().eq('post_id',id).eq('user_id',user.id):await db.from('likes').insert({post_id:id,user_id:user.id});
   if(res.error){toast('ثبت پسند ناموفق: '+res.error.message);return;}await loadLiveFeed();
  }));
  feed.querySelectorAll('.live-comment').forEach(b=>b.addEventListener('click',async()=>{
   if(!user){toast('اول وارد حساب شو');return;}const body=prompt('دیدگاهت رو بنویس:');if(!body?.trim())return;
   const res=await db.from('comments').insert({post_id:b.dataset.id,user_id:user.id,body:body.trim()});
   if(res.error)toast('ثبت دیدگاه ناموفق: '+res.error.message);else{toast('دیدگاه ثبت شد');await loadLiveFeed();}
  }));
 }
 async function publishLivePost(body){
  if(!user){toast('برای انتشار پست اول وارد حساب شو');openDialog('#authModal');return false;}
  const {error}=await db.from('posts').insert({user_id:user.id,body});
  if(error){toast('انتشار ناموفق: '+error.message);return false;}
  await loadLiveFeed();toast('پست با موفقیت منتشر شد');return true;
 }
 document.querySelector('#postForm')?.addEventListener('submit',async e=>{
  e.preventDefault();const body=document.querySelector('#postText').value.trim();if(!body)return;
  if(await publishLivePost(body)){document.querySelector('#composer').close();document.querySelector('#postText').value='';document.querySelector('#charCount').textContent='۰ / ۵۰۰';}
 });
 async function signIn(){const email=document.querySelector('#authEmail').value.trim();const password=document.querySelector('#authPassword').value;if(!email||!password){authMessage('ایمیل و رمز عبور را وارد کن.');return;}
  const {data,error}=await db.auth.signInWithPassword({email,password});if(error){authMessage(error.message);return;}updateUserUI(data.user);document.querySelector('#authModal').close();toast('خوش برگشتی!');await loadLiveFeed();}
 async function signUp(){const email=document.querySelector('#authEmail').value.trim();const password=document.querySelector('#authPassword').value;const username=document.querySelector('#authUsername').value.trim().toLowerCase();const display_name=document.querySelector('#authDisplayName').value.trim();
  if(!email||!password||password.length<8||username.length<3){authMessage('ایمیل معتبر، نام کاربری حداقل ۳ حرف و رمز حداقل ۸ کاراکتر لازم است.');return;}
  const {data,error}=await db.auth.signUp({email,password,options:{data:{username,display_name}}});if(error){authMessage(error.message);return;}
  if(data.session){updateUserUI(data.user);document.querySelector('#authModal').close();toast('حساب جوانا ساخته شد!');await loadLiveFeed();}else authMessage('حساب ساخته شد. ایمیلت را برای تأیید بررسی کن، سپس وارد شو.');
 }
 document.querySelector('#signInBtn')?.addEventListener('click',signIn);document.querySelector('#signUpBtn')?.addEventListener('click',signUp);
 const login=document.querySelector('#loginBtn');if(login)login.addEventListener('click',async()=>{if(user){await db.auth.signOut();updateUserUI(null);toast('خارج شدی');}else openDialog('#authModal');});
 db.auth.getSession().then(async({data})=>{if(data.session){updateUserUI(data.session.user);await loadLiveFeed();}});
 db.auth.onAuthStateChange(async(_event,session)=>{updateUserUI(session?.user||null);if(session?.user)await loadLiveFeed();});
 window.JAVANA_BACKEND_READY=true;
})();
