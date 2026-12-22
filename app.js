'use strict';
const personal=window.AZKA_PERSONAL||{};
const main=document.getElementById('main'), progress=document.getElementById('progress'), dots=document.getElementById('progressDots'), stageCount=document.getElementById('stageCount');
const music=document.getElementById('music'), sound=document.getElementById('sound'), soundLabel=document.getElementById('soundLabel'), ambient=document.getElementById('ambient'), burst=document.getElementById('burst');
let stage=1, version=0, received=0, musicOn=false, musicTouched=false, heartTaps=0, timer, selection=null, wishBusy=false, runawayCleanup=null;
music.volume=.45;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const e=(s)=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const button=(label,action,cls='primary')=>'<button type="button" class="'+cls+'" data-action="'+action+'">'+label+'</button>';
const flourish='<div class="flourish" aria-hidden="true">✦</div>';
const heart='<div class="heart-jewel" aria-hidden="true">♡</div>';
const back=(n)=>button('Go back','stage:'+n,'back');
const stageCard=(html,extra='')=>'<section class="stage stage-card '+extra+'" aria-labelledby="stageTitle">'+html+'</section>';
const choices=(arr)=>'<div class="choices">'+arr.map(([emoji,label,id])=>'<button type="button" class="choice" data-action="'+id+'"><span class="emoji" aria-hidden="true">'+emoji+'</span><strong>'+label+'</strong></button>').join('')+'</div>';
const title=(k,t)=>'<p class="kicker">'+k+'</p><h2 id="stageTitle">'+t+'</h2>'+flourish;
const yesno=(yes,no)=>'<div class="yesno"><button type="button" class="primary" data-action="'+yes+'">YES ♥</button><button type="button" class="secondary runaway" data-action="'+no+'">NO</button></div>';
function audioState(on){musicOn=on;sound.setAttribute('aria-pressed',String(on));sound.setAttribute('aria-label',on?'Pause romantic music':'Play romantic music');soundLabel.textContent=on?'Music on':'Music off';}
async function playMusic(){try{await music.play();audioState(true)}catch{audioState(false)}}
function pauseMusic(){music.pause();audioState(false)}
sound.addEventListener('click',()=>{musicTouched=true;if(musicOn)pauseMusic();else playMusic()});
document.getElementById('home').addEventListener('click',()=>go(1));
music.addEventListener('pause',()=>audioState(false));music.addEventListener('play',()=>audioState(true));
function random(min,max){return min+Math.random()*(max-min)}
function createAtmosphere(){if(reduced)return;for(let i=0;i<22;i++){const el=document.createElement('i');el.className='petal';el.style.cssText='--x:'+random(0,100)+'%;--s:'+random(6,17)+'px;--blur:'+random(0,.7)+'px;--dur:'+random(14,29)+'s;--delay:-'+random(0,27)+'s';ambient.append(el)}for(let i=0;i<34;i++){const el=document.createElement('i');el.className='spark';el.style.cssText='--x:'+random(0,100)+'%;--y:'+random(0,100)+'%;--s:'+random(2,4)+'px;--delay:-'+random(0,6)+'s';ambient.append(el)}for(let i=0;i<9;i++){const el=document.createElement('i');el.className='floating';el.textContent='♡';el.style.cssText='--x:'+random(1,98)+'%;--s:'+random(16,28)+'px;--dur:'+random(15,23)+'s;--delay:-'+random(0,23)+'s';ambient.append(el)}}
createAtmosphere();
function celebrate(x=innerWidth/2,y=innerHeight/2,n=30){if(reduced)return;let palette=['#ffc3d1','#ff719c','#fff1b5','#f5bdb7','#fff7de'];for(let i=0;i<n;i++){let el=document.createElement('span');el.className='burstpiece';el.textContent=['♥','♡','✦','✧','•'][i%5];el.style.cssText='--left:'+x+'px;--top:'+y+'px;--size:'+random(12,27)+'px;--color:'+palette[i%palette.length]+';--dx:'+random(-Math.min(innerWidth/2,480),Math.min(innerWidth/2,480))+'px;--dy:'+random(-360,250)+'px;--rot:'+random(-180,180)+'deg;--time:'+random(.85,2.1)+'s';burst.append(el);setTimeout(()=>el.remove(),2400)}}
function stars(){if(reduced)return;for(let i=0;i<8;i++){let el=document.createElement('i');el.className='shooting';el.style.cssText='--x:'+random(-30,35)+'%;--y:'+random(35,100)+'%;--delay:'+i*.27+'s';burst.append(el);setTimeout(()=>el.remove(),5000)}}
function updateProgress(){stageCount.textContent=stage+' / 8';progress.setAttribute('aria-valuenow',stage);dots.innerHTML=Array.from({length:8},(_,i)=>'<span class="'+(i+1===stage?'active':i+1<stage?'done':'')+'"></span>').join('')}
function setHTML(html){if(runawayCleanup){runawayCleanup();runawayCleanup=null}main.innerHTML=html;version++;wireRunaway();main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
function stopTimers(){clearInterval(timer);timer=null;wishBusy=false}
function go(n){stopTimers();stage=n;updateProgress();render();if(n===1){received=0;heartTaps=0;selection=null}}
function render(){
if(stage===1){setHTML('<section class="stage welcome" aria-labelledby="stageTitle">'+heart+'<p class="kicker">A little birthday surprise, only for you</p><h1 id="stageTitle">For my <em>one &amp; only.</em></h1><div class="signature">Azka Bint e Afzal</div>'+flourish+'<p class="copy">Madam gg, aaj ka din sirf apka hai. Thori si masti, dher sara pyaar aur kuch surprises apka intezaar kar rahe hain. ❤️</p>'+button('Click krain madam gg <span class="button-heart" aria-hidden="true">♥</span>','start')+'<p class="hint">Turn on the sound for the full experience.</p></section>');return}
if(stage===2){setHTML(stageCard('<div class="tiny-heart">♥</div>'+title('A little warm-up','Aaj ka mood kaisa hai, <em>meri jaan?</em>')+'<p class="copy">Sach sach batana, birthday girl!</p>'+choices([['🥰','Extra cute','mood:cute'],['😌','Full princess mode','mood:princess'],['😜','Thori si shararat','mood:shararat']])+'<div class="buttons">'+back(1)+'</div>'));return}
if(stage===3){setHTML(stageCard(title('Sach sach batana','Ap asal main <em>kesi hain?</em>')+'<p class="copy">Main to apko janta hoon... lekin ap khud kya kehti hain? 🤭</p>'+choices([['👑','Drama Queen','personality:drama'],['🥺','Innocent','personality:innocent'],['😈','Trouble Maker','personality:trouble']])+'<div class="buttons">'+back(2)+'</div>'));return}
if(stage===4){setHTML(stageCard('<div class="reaction-emoji">🫶</div>'+title('One little promise','Meri jaan, aj sirf <em>muskurana hai.</em>')+'<p class="copy">Birthday wali smile dekhne ko milegi na? 😌</p>'+yesno('stage:5','smile:no')+back(3)));return}
if(stage===5){const giftLabels=['For your heart','Just for you','A secret surprise'];setHTML(stageCard(title('Surprise time','Choose your <em>little gift.</em>')+'<p class="copy">Teen gifts hain madam gg... koi bhi aik khol kr dekhein! 🎀</p><div class="gifts">'+giftLabels.map((label,i)=>'<button class="gift" type="button" data-action="gift:'+i+'" aria-label="Open gift '+(i+1)+': '+label+'"><span class="present" aria-hidden="true"><span class="box-body"></span><span class="lid"></span><span class="bow"></span><span class="knot"></span></span><span class="gift-label">'+label+'</span></button>').join('')+'</div>'+back(4)));return}
if(stage===6){heartTaps=0;setHTML(stageCard(title('A little magic','Dher sara <em>pyaar!</em>')+'<p class="copy" id="heartStatus">Is dil ko teen baar tap krain... phir dekhein magic! 💗</p><div class="heart-game"><span class="heart-ring"></span><span class="heart-ring ring2"></span><button class="beating" type="button" data-action="heart:tap" aria-label="Send a heart">♥</button></div><div class="heart-score" aria-label="Hearts sent"><span>♥</span><span>♥</span><span>♥</span></div><div class="buttons" id="heartNext">'+back(5)+'</div>'));return}
if(stage===7){setHTML(stageCard(title('A letter for my love','Something from <em>my heart.</em>')+'<p class="copy">Ye khat sirf apke liye, meri jaan.</p><button type="button" class="envelope" data-action="letter:open" aria-label="Open your letter"><span class="seal">♥</span></button><div class="buttons">'+button('Open your letter','letter:open')+'</div><div class="buttons">'+back(6)+'</div>'));return}
if(stage===8){setHTML('<section class="stage final-stage" aria-labelledby="stageTitle">'+heart+'<p class="intro">Meri jaan, My love,</p><p class="sub">mera dil pr raj krnay wali piyari c meri mohabbbat ko<br>meri trf say</p><h1 id="stageTitle">Happyyy Birthdayyy</h1><div class="signature">Azka Bint e Afzal</div>'+flourish+'<div id="wishArea"><p class="wishcopy">Close your eyes and make a little wish, my love.</p>'+button('Click to make your wish <span aria-hidden="true">✧</span>','wish')+'</div><div class="buttons">'+back(7)+'</div></section>');celebrate(innerWidth/2,innerHeight*.38,38);stars();return}
}
const moods={cute:['🥰','Awwww meri cute si jaan!','Aj apki cute si muskurahat sab se special hai.'],princess:['👑','Bilkul, princess sahibaa!','Aj to poori duniya apke naam.'],shararat:['😜','Hawww, shararti madam!','Aj apki shararat bhi allowed hai. 😂']};
const personalities={
drama:['😂','Hawwww! Ap drama queen hain, mujhe aj pta chla! 😂','Toh kya ap meri favorite drama queen hain?','Hawww, ab jawab badalna hai? 😂'],
innocent:['🥺','Hain na! Meri terha innocent ho na ap! 🥺❤️','Hai na, madam gg?','Awwww! No kyuuu? 🥺'],
trouble:['🙈','Nahin nahin... aisa to possible hi nahi... ye to script main hi nahi tha! 😂','Phir bhi meri sab se pyari trouble maker?','Hawww! Script dobara likhni paregi 😂']
};
function moodResponse(key){let m=moods[key];setHTML(stageCard('<div class="reaction-emoji">'+m[0]+'</div><h2 id="stageTitle">'+m[1]+'</h2>'+flourish+'<p class="copy">'+m[2]+'</p>'+button('Agla surprise','stage:3')+'<div class="buttons">'+back(2)+'</div>'));celebrate()}
function personalityResponse(key){selection=key;let p=personalities[key];setHTML(stageCard('<div class="reaction-emoji">'+p[0]+'</div><h2 id="stageTitle" class="reaction">'+p[1]+'</h2><p class="copy">'+p[2]+'</p>'+yesno('stage:4','personality:no')+back(3)));celebrate()}
function personalityNo(){let p=personalities[selection];setHTML(stageCard('<div class="reaction-emoji">🥺</div><h2 id="stageTitle">'+p[3]+'</h2>'+flourish+'<p class="copy">Chalain madam gg, phir se select krain.</p>'+button('Dobara choose krain','stage:3')))}
function wireRunaway(){
  const b=main.querySelector('.runaway');if(!b||reduced)return;
  const zone=b.parentElement,yes=zone.querySelector('.primary');
  let started=false,paused=false,disposed=false,movement,phase,side=0;
  const desktop=matchMedia('(hover:hover) and (pointer:fine)').matches;
  // Keep each destination inside the question's button area, and below YES.
  function move(){
    if(disposed)return;
    const maxX=Math.max(0,zone.clientWidth-b.offsetWidth-2);
    const maxY=Math.max(0,zone.clientHeight-b.offsetHeight-2);
    const lowerY=Math.min(maxY,yes.offsetTop+yes.offsetHeight+6);
    side=1-side;
    const x=side?random(maxX*.68,maxX):random(0,maxX*.26);
    const y=random(lowerY,maxY);
    b.style.transform='translate('+Math.round(x-b.offsetLeft)+'px,'+Math.round(y-b.offsetTop)+'px)';
  }
  function run(){
    if(disposed)return;
    paused=false;move();
    movement=setInterval(move,310);
    phase=setTimeout(()=>{
      clearInterval(movement);
      // Wait for the final 230ms transition, then pause for a full second.
      phase=setTimeout(()=>{
        if(disposed)return;
        paused=true;
        phase=setTimeout(run,1000);
      },240);
    },random(2400,4300));
  }
  function start(){if(started||disposed)return;started=true;run()}
  if(desktop)b.addEventListener('pointerenter',start);
  // On a touch screen the first tap starts the chase. During each halt, NO
  // can be tapped normally. Keyboard/screen-reader activation always works.
  b.addEventListener('click',ev=>{
    if(ev.detail===0)return;
    if(!started){start();ev.preventDefault();ev.stopImmediatePropagation();return}
    if(!paused){ev.preventDefault();ev.stopImmediatePropagation()}
  },true);
  runawayCleanup=()=>{disposed=true;clearInterval(movement);clearTimeout(phase)};
}
const giftLines=[['A gift straight from my heart','Apka muskurana hi mera sab se khoobsurat tohfa hai. ❤️'],['A little piece of my world','Ap meri zindagi ka sab se pyara surprise hain. 💗'],['My favorite person, always','Har gift se zyada special meri jaan hain, sirf ap. 🥰']];
function revealGift(i){received|=(1<<i);let g=giftLines[i];const face=personal.photo?'<div class="photo-frame photo-frame-'+i+'"><span class="photo-flower" aria-hidden="true">🌹</span><img class="giftphoto" src="'+e(personal.photo)+'" alt="Noman’s mirror selfie"><p style="color:#793b50;font-family:Signature;font-size:24px;margin-top:5px">Just for you ♡</p></div>':'<div class="missing-asset">Preview: Noman’s original mirror selfie is still needed for this gift.</div>';
setHTML(stageCard('<p class="kicker">Your gift, with love</p><h2 id="stageTitle">'+g[0]+'</h2>'+face+'<p class="copy">'+g[1]+'</p><div class="buttons">'+button('Next surprise','stage:6')+button('Open another gift','stage:5','secondary')+'</div>'));celebrate(innerWidth/2,innerHeight*.43,55)}
function heartTap(b){if(heartTaps>=3)return;heartTaps++;const r=b.getBoundingClientRect();celebrate(r.x+r.width/2,r.y+r.height/2,35);document.querySelectorAll('.heart-score span').forEach((el,i)=>el.classList.toggle('filled',i<heartTaps));document.getElementById('heartStatus').textContent=['','One for my princess! 💕','One for meri pyari si jaan! 🥺','And a whole heart full of love, only for you! ❤️'][heartTaps];if(heartTaps===3){document.getElementById('heartNext').insertAdjacentHTML('afterbegin',button('Aik aur surprise','stage:7'));stars();}}
function portraitFrames(){
  return '<div class="portrait-tribute"><div class="portrait-ornament" aria-hidden="true">❦</div><div class="portraits">'+personal.photos.map((src,i)=>'<figure class="romantic-portrait" style="--tilt:'+(i===0?'-5deg':'5deg')+'"><div class="portrait-inner"><img src="'+e(src)+'" alt="Azka in her '+(i===0?'rose-pink':'mint-green')+' outfit"></div><span aria-hidden="true" class="portrait-rose">🌹</span><span aria-hidden="true" class="corner-flourish">❦</span></figure>').join('')+'</div><div class="portrait-caption">My beautiful Azka ♡</div></div>';
}
function openLetter(page=1){
 let body=page===1?'<p>'+e(personal.letterOne[0])+'</p><p>'+e(personal.letterOne[1])+'</p><p class="funny-line"><strong>'+e(personal.letterOne[2])+'</strong></p><p>'+e(personal.letterOne[3])+'</p>':'<p>'+e(personal.letterTwo)+'</p>'+portraitFrames();
 setHTML(stageCard(title(page===1?'A letter for my love':'From my heart to yours',page===1?'A little wish for <em>you.</em>':'My forever <em>and always.</em>')+'<article class="letter vintage-paper"><span class="paper-decoration" aria-hidden="true">❦</span>'+body+'<div class="paper-seal" aria-hidden="true">♥</div></article><div class="buttons">'+(page===1?button('Next','letter:next')+button('Close letter','stage:7','secondary'):button('Finally','stage:8')+button('Previous letter','letter:open','secondary'))+'</div>','letter-stage'));celebrate();
}
function makeWish(){if(wishBusy)return;wishBusy=true;let count=3;let myVersion=version;const area=document.getElementById('wishArea');area.innerHTML='<p class="wishcopy" aria-live="polite">Make your wish…</p><div class="countdown" role="status">3</div>';timer=setInterval(()=>{if(myVersion!==version){stopTimers();return}count--;if(count){area.querySelector('.countdown').textContent=String(count)}else{clearInterval(timer);timer=null;wishBusy=false;area.innerHTML='<div class="wish-reveal"><p class="kicker">A little birthday magic ✦</p><div class="signature">May all your wishes come true.</div><p class="copy">Hamesha khush rahain, meri jaan. ❤️</p>'+button('Make another wish','wish','secondary')+'</div>';celebrate(innerWidth/2,innerHeight/2,90);stars()}},1000)}
main.addEventListener('click',ev=>{
const b=ev.target.closest('button[data-action]');if(!b||b.disabled)return;const a=b.dataset.action;let [type,val]=a.split(':');
if(type==='stage'){go(Number(val));return}
if(type==='start'){if(!musicTouched){musicTouched=true;playMusic()}celebrate();go(2)}
if(type==='mood')moodResponse(val);
if(type==='personality'){if(val==='no')personalityNo();else personalityResponse(val)}
if(type==='smile'&&val==='no'){setHTML(stageCard('<div class="reaction-emoji">🥺</div><h2 id="stageTitle">Awww! No kyuuu? 🥺</h2>'+flourish+'<p class="copy">Dobara wapas jao aur smile kr k ao madam gg! 🥺</p>'+button('Wapas jao','stage:4')))}
if(type==='gift'){const i=Number(val),id=version;main.querySelectorAll('.gift').forEach(el=>el.disabled=true);b.classList.add('opening');const r=b.getBoundingClientRect();celebrate(r.x+r.width/2,r.y+r.height/2,22);setTimeout(()=>{if(version===id)revealGift(i)},reduced?0:520)}
if(type==='heart')heartTap(b);
if(type==='letter')openLetter(val==='next'?2:1);
if(type==='wish')makeWish();
});
go(1);
