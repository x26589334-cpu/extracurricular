/* 얇은 머리용 모바일 메뉴 (메뉴정리.js) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.qn-burger');if(!b)return;var p=document.getElementById('qnPanel');if(!p)return;var o=p.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
