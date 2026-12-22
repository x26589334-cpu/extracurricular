/* 1등급만들기 — 간편선택 팝업 (생성기 출력물: 사이트관리/도구/인수학교/구성/간편선택.js, 손으로 고치지 말 것) */
window.QCFG={"site":"1등급만들기","ep":"https://script.google.com/macros/s/AKfycbznAb0ZOODlNp-ckR5fvkqtVQijwuJ9Gl0G4KxDrfp-K7zM4fcfMMp5qDhAbwNkvYQG/exec","kakao":"https://open.kakao.com/o/svHm7W8b","sub":"과목만 고르시면 맞는 선생님을 찾아 연락드립니다","tiles":[["과목 선택 컨설팅","🧭","과목 선택 컨설팅 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["국어","📖","국어 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["수학","📐","수학 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["영어","🔤","영어 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["사회탐구","🗺️","사회탐구 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["과학탐구","🔬","과학탐구 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["한국사","🏛️","한국사 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"],["코딩","💻","코딩 상담 — 아래에 남겨 주시면 맞는 선생님을 찾아 연락드립니다"]],"grades":["중1","중2","중3","고1","고2","고3"],"glabel":"학년","modes":null,"school":"학교 *","schoolReq":true,"addr":false,"etc":true,"links":[["/guide.html","가이드"],["/schools.html","학교안내"],["/areas/","학년별 과외"]],"css":".q-modal{display:none;position:fixed;inset:0;z-index:2147483000;background:rgba(20,24,34,.55);backdrop-filter:blur(3px);align-items:center;justify-content:center;padding:18px}\n.q-modal.open{display:flex}\n.quick{position:relative;width:100%;max-width:540px;max-height:calc(100vh - 36px);overflow-y:auto;background:#fff;border:1px solid #e3e6ec;border-radius:20px;padding:24px 22px 20px;box-shadow:0 40px 90px -30px rgba(20,24,34,.55);color:#1b1f2a;font-family:inherit;text-align:left;line-height:1.5;box-sizing:border-box}\n.quick *{box-sizing:border-box}\n.q-close{position:absolute;top:10px;right:12px;background:none;border:none;color:#6b7280;font-size:22px;line-height:1;cursor:pointer;font-family:inherit;padding:6px}\n.q-close:hover{color:#1b1f2a}\n.q-fab{position:fixed;left:16px;bottom:16px;z-index:59;background:#fff;border:1px solid var(--qa);color:var(--qk,var(--qa));font-family:inherit;font-weight:700;font-size:14px;padding:11px 17px;border-radius:999px;cursor:pointer;box-shadow:0 14px 30px -14px rgba(20,24,34,.5)}\n.quick .q-step{display:none}\n.quick .q-step.on{display:block}\n.q-title{font-size:21px;font-weight:800;color:#1b1f2a;margin:0 0 4px;padding-right:28px}\n.q-title small{display:block;font-weight:400;font-size:14px;color:#6b7280;margin-top:5px}\n.q-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}\n.q-tiles button{font-family:inherit;cursor:pointer;background:#f5f7fa;border:1px solid #e3e6ec;color:#1b1f2a;font-weight:700;font-size:14px;padding:14px 6px;border-radius:14px;line-height:1.35;transition:border-color .15s,background .15s,transform .12s;word-break:keep-all}\n.q-tiles button:hover{border-color:var(--qa);background:#fff;transform:translateY(-1px)}\n.q-tiles button b{display:block;font-size:20px;margin-bottom:5px}\n.q-etc{display:block;width:100%;margin-top:8px;background:none;border:1px dashed #cfd5df;color:#4b5563;font-family:inherit;font-size:14px;font-weight:700;padding:11px;border-radius:12px;cursor:pointer}\n.q-etc:hover{border-color:var(--qa);color:var(--qa)}\n.q-chat{display:block;text-align:center;margin-top:10px;font-size:13.5px;color:#6b7280;text-decoration:underline}\n.q-back{background:none;border:none;color:#6b7280;font-size:13.5px;cursor:pointer;font-family:inherit;padding:0;margin-bottom:10px}\n.q-chosen{font-size:18px;font-weight:800;color:var(--qk,var(--qa));margin-bottom:3px}\n.q-hint{color:#6b7280;font-size:13.5px;margin-bottom:6px}\n.q-lbl{display:block;font-size:13.5px;font-weight:700;color:#4b5563;margin:12px 0 6px}\n.q-chips{display:flex;flex-wrap:wrap;gap:6px}\n.q-chips button{font-family:inherit;cursor:pointer;background:#fff;border:1px solid #e3e6ec;color:#1b1f2a;font-size:13.5px;font-weight:700;padding:8px 13px;border-radius:999px;transition:all .15s}\n.q-chips button.sel{background:var(--qa);border-color:var(--qa);color:var(--qt,#fff)}\n.quick input,.quick textarea{display:block;width:100%;background:#fff;border:1px solid #e3e6ec;border-radius:12px;color:#1b1f2a;font-family:inherit;font-size:15px;padding:12px 13px;margin:0 0 8px}\n.quick textarea{resize:none;height:64px}\n.quick input:focus,.quick textarea:focus{outline:none;border-color:var(--qa)}\n.q-row2{display:flex;gap:8px}\n.q-submit{width:100%;font-family:inherit;cursor:pointer;background:var(--qa);border:none;color:var(--qt,#fff);font-weight:700;font-size:16px;padding:15px;border-radius:999px;margin-top:8px}\n.q-submit[disabled]{opacity:.65;cursor:default}\n.q-done{text-align:center;padding:24px 8px}\n.q-done b{display:block;font-size:20px;color:#1b1f2a;margin-bottom:8px}\n.q-done p{color:#6b7280;font-size:14.5px;line-height:1.75;margin:0}\n.q-done p a{color:var(--qk,var(--qa));font-weight:700}\n.q-links{margin-top:18px;padding-top:15px;border-top:1px solid #e3e6ec}\n.q-links .q-lt{font-size:13.5px;color:#6b7280;margin-bottom:9px}\n.q-links a{display:inline-block;background:#f5f7fa;border:1px solid #e3e6ec;color:#1b1f2a;font-size:13.5px;font-weight:700;text-decoration:none;padding:8px 13px;border-radius:999px;margin:0 5px 6px 0}\n@media(max-width:480px){.q-tiles{grid-template-columns:repeat(2,1fr)}.q-tiles.q-many{grid-template-columns:repeat(3,1fr)}.q-many button{font-size:12.5px;padding:11px 3px}.q-many button b{font-size:17px;margin-bottom:3px}.quick{padding:22px 16px 16px}.q-title{font-size:19px}}"};
(function(){
  var C=window.QCFG;if(!C||window.__qpick)return;window.__qpick=1;var d=document;
  function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
  function esc(s){return String(s==null?'':s).replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c];});}
  function isQ(a){return a.matches('.qn-q,[data-quick]')||(a.textContent||'').replace(/\s+/g,' ').trim()==='빠른 상담';}
  function qbtn(){var l=d.querySelectorAll('.qn-q,[data-quick],a,button');for(var i=0;i<l.length;i++){if(isQ(l[i])&&l[i].offsetParent!==null)return l[i];}return null;}
  function dark(c){var m=/oklch\(([\d.]+)(%?)/.exec(c);if(m)return parseFloat(m[1])/(m[2]?100:1)<0.6;m=/rgba?\((\d+)\D+(\d+)\D+(\d+)/.exec(c);return m?(0.299*m[1]+0.587*m[2]+0.114*m[3])<150:true;}
  /* 색: 사이트 "빠른 상담" 버튼의 바탕색과 글자색을 그대로 쓴다. 바탕이 밝으면(노랑 등) 글자·강조는 진한 색 */
  function theme(e){var b=qbtn()||d.querySelector('.nav-cta')||d.querySelector('[data-chat]'),qa='#2b59c3',qt='#fff';
    if(b){var cs=getComputedStyle(b),bg=cs.backgroundColor;if(bg&&!/rgba\(0, 0, 0, 0\)|transparent|rgb\(255, 255, 255\)/.test(bg)){qa=bg;qt=dark(bg)?'#fff':(dark(cs.color)?cs.color:'#1b1f2a');}
      else if(cs.color&&dark(cs.color))qa=cs.color;}
    e.style.setProperty('--qa',qa);e.style.setProperty('--qt',qt);e.style.setProperty('--qk',qt==='#fff'?qa:'#1b1f2a');}
  function init(){
    var st=el('style');st.textContent=C.css;d.head.appendChild(st);
    var modal=el('div','q-modal');theme(modal);
    var etc=C.etc?'<button type="button" class="q-etc" data-s="추천받고 싶어요" data-h="상황을 적어 주시면 맞는 수업을 추천해 드립니다">어떤 수업이 맞을지 모르겠어요 → 추천받기</button>':'';
    var box=el('div','quick');
    box.innerHTML='<button type="button" class="q-close" aria-label="닫기">✕</button>'+
     '<div class="q-step q-s1 on"><div class="q-title">어떤 도움이 필요하세요?<small>'+esc(C.sub)+'</small></div>'+
     '<div class="q-tiles'+(C.tiles.length>9?' q-many':'')+'">'+C.tiles.map(function(t){return '<button type="button" data-s="'+esc(t[0])+'" data-h="'+esc(t[2])+'"><b>'+t[1]+'</b>'+esc(t[0])+'</button>';}).join('')+'</div>'+etc+
     '<a href="'+C.kakao+'" class="q-chat" data-chat>바로 채팅으로 물어보기</a></div>'+
     '<div class="q-step q-s2"><button type="button" class="q-back">← 다시 고르기</button><div class="q-chosen"></div><div class="q-hint"></div>'+
     '<span class="q-lbl">'+esc(C.glabel)+'</span><div class="q-chips q-grades">'+C.grades.map(function(g){return '<button type="button">'+esc(g)+'</button>';}).join('')+'</div>'+
     (C.modes?'<span class="q-lbl">수업 방식</span><div class="q-chips q-modes">'+C.modes.map(function(g){return '<button type="button">'+esc(g)+'</button>';}).join('')+'</div>':'')+
     '<span class="q-lbl">연락처</span><div class="q-row2"><input type="text" id="q_name" placeholder="이름 *" autocomplete="name"><input type="tel" id="q_phone" placeholder="연락처 *" autocomplete="tel"></div>'+
     (C.school?'<input type="text" id="q_school" placeholder="'+esc(C.school)+'">':'')+
     (C.addr?'<input type="text" id="q_addr" placeholder="주소 (자택 도로명 주소) *" autocomplete="street-address">':'')+
     '<textarea id="q_memo" placeholder="특이사항 * (원하시는 요일·시간, 지금 상황 등)"></textarea><button type="button" class="q-submit">바로 신청하기</button></div>'+
     '<div class="q-step q-s3"><div class="q-done"><b>✅ 신청이 접수되었습니다</b><p>확인 후 곧 연락드리겠습니다.<br>급하시면 <a href="'+C.kakao+'" data-chat>채팅으로 문의</a>해 주세요.</p>'+
     (C.links.length?'<div class="q-links"><div class="q-lt">연락 기다리는 동안 둘러보세요 👀</div>'+C.links.map(function(l){return '<a href="'+l[0]+'">'+esc(l[1])+'</a>';}).join('')+'</div>':'')+'</div></div>';
    modal.appendChild(box);d.body.appendChild(modal);
    var s1=box.querySelector('.q-s1'),s2=box.querySelector('.q-s2'),s3=box.querySelector('.q-s3'),subject='',grade='',mode='';
    function show(x){[s1,s2,s3].forEach(function(e){e.classList.remove('on');});x.classList.add('on');box.scrollTop=0;}
    function open(){theme(modal);modal.classList.add('open');if(typeof gtag==='function')gtag('event','quick_open');}
    function close(){modal.classList.remove('open');}
    window.qpickOpen=open;
    /* 머리의 "빠른 상담" 버튼(.qn-q)·[data-quick] 은 이 창을 연다 — 채팅은 창 안 버튼으로 */
    d.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a,button'):null;
      if(!a||box.contains(a)||!isQ(a)||/^tel:/.test(a.getAttribute('href')||''))return;e.preventDefault();e.stopPropagation();open();},true);
    if(!qbtn()){var fab=el('button','q-fab','⚡ 어떤 도움이 필요하세요?');fab.type='button';theme(fab);fab.addEventListener('click',open);d.body.appendChild(fab);
      var bar=d.querySelector('.mobile-cta-bar');if(bar&&bar.offsetParent!==null)fab.style.bottom=(bar.offsetHeight+12)+'px';}
    box.querySelector('.q-close').addEventListener('click',close);
    modal.addEventListener('click',function(e){if(e.target===modal)close();});
    box.addEventListener('click',function(e){if(e.target.closest('[data-chat]'))close();});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    /* 처음 들어온 방문자에게만 한 번 자동으로 연다(같은 방문 중에는 다시 열지 않음) */
    try{if(!sessionStorage.getItem('qpick')){sessionStorage.setItem('qpick','1');setTimeout(open,1400);}}catch(_){}
    box.querySelectorAll('[data-s]').forEach(function(b){b.addEventListener('click',function(){subject=b.getAttribute('data-s');
      box.querySelector('.q-chosen').textContent=subject;box.querySelector('.q-hint').textContent=b.getAttribute('data-h')||'';show(s2);
      if(typeof gtag==='function')gtag('event','quick_pick',{tile:subject});});});
    box.querySelector('.q-back').addEventListener('click',function(){show(s1);});
    function chips(sel,set){var list=box.querySelectorAll(sel+' button');list.forEach(function(b){b.addEventListener('click',function(){list.forEach(function(x){x.classList.remove('sel');});b.classList.add('sel');set(b.textContent);});});}
    chips('.q-grades',function(v){grade=v;});if(C.modes)chips('.q-modes',function(v){mode=v;});
    box.querySelector('.q-submit').addEventListener('click',function(){
      var btn=this,v=function(id){var e=d.getElementById(id);return e?e.value.trim():'';};
      var need=[['q_name','이름'],['q_phone','연락처']];if(C.schoolReq)need.push(['q_school','학교']);if(C.addr)need.push(['q_addr','주소']);need.push(['q_memo','특이사항']);
      for(var i=0;i<need.length;i++){if(!v(need[i][0])){alert(need[i][1]+'을(를) 입력해 주세요.');d.getElementById(need[i][0]).focus();return;}}
      if(!grade){alert(C.glabel+'을(를) 골라 주세요.');return;}
      btn.disabled=true;btn.textContent='접수 중…';
      /* 원래 상담 폼과 같은 허브·같은 사이트 이름으로 보낸다(탭은 허브가 사이트 이름으로 정함) */
      var p=new URLSearchParams();p.set('sheet','인수사이트');p.set('사이트',C.site);p.set('_form','간편선택');
      p.set('이름',v('q_name'));p.set('연락처',v('q_phone'));p.set('학년',grade);p.set('과목',subject);
      if(C.school)p.set('학교',v('q_school'));if(C.addr)p.set('주소',v('q_addr'));if(C.modes)p.set('수업방식',mode);
      p.set('내용','[간편선택] '+v('q_memo'));p.set('신청페이지',location.href);
      fetch(C.ep,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:p.toString()}).catch(function(){});
      if(typeof gtag==='function')gtag('event','quick_submit',{tile:subject,grade:grade});show(s3);});
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
