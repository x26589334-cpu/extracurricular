(function(){
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  if(burgerBtn && mobileNav){
    burgerBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      burgerBtn.classList.toggle('active', isOpen);
      burgerBtn.setAttribute('aria-expanded', isOpen);
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        burgerBtn.classList.remove('active');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();

document.querySelectorAll('.faq-q').forEach(q => {
  if(!q.parentElement.classList.contains('faq-item')) return;
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

function submitApplyForm(){
  const nameEl = document.getElementById('fName');
  const phoneEl = document.getElementById('fPhone');
  if(!nameEl || !phoneEl) return;
  const name = nameEl.value.trim();
  const phone = phoneEl.value.trim();
  if(!name || !phone){
    alert('학생 이름과 연락처를 입력해주세요.');
    return;
  }
  const gradeEl = document.getElementById('fGrade');
  const subjectEl = document.getElementById('fSubject');
  const messageEl = document.getElementById('fMessage');
  const grade = gradeEl ? gradeEl.value : '';
  const subject = subjectEl ? subjectEl.value : '';
  const message = messageEl ? messageEl.value.trim() : '';
  const summary =
    '[1등급만들기 무료 진단 신청]\n' +
    '학생 이름: ' + name + '\n' +
    '연락처: ' + phone + '\n' +
    '학년: ' + grade + '\n' +
    '희망 과목: ' + subject + '\n' +
    '남기신 말씀: ' + (message || '(없음)');

  fetch('https://script.google.com/macros/s/AKfycbznAb0ZOODlNp-ckR5fvkqtVQijwuJ9Gl0G4KxDrfp-K7zM4fcfMMp5qDhAbwNkvYQG/exec', {
    method: 'POST', mode: 'no-cors',
    body: (function(o){var p=new URLSearchParams();p.set('sheet','인수사이트');p.set('사이트','1등급만들기');p.set('_form','상담신청');p.set('이름',o.name||'');p.set('연락처',o.phone||'');p.set('학년',o.grade||'');p.set('과목',o.subject||'');p.set('내용',o.message||'');p.set('신청페이지',location.href);return p;})({ site: '1등급만들기', name: name, phone: phone, grade: grade, subject: subject, message: message || '(없음)' })
  }).catch(function(err){ console.error('구글시트 전송 실패:', err); });

  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(summary).then(function(){
      alert('신청 내용이 복사되었습니다.\n카카오톡 오픈채팅에 붙여넣기(꾹 눌러서 붙여넣기) 해주세요!');
    }).catch(function(){
      alert('아래 오픈채팅에서 다음 내용으로 신청해주세요:\n\n' + summary);
    });
  } else {
    alert('아래 오픈채팅에서 다음 내용으로 신청해주세요:\n\n' + summary);
  }
}

let helpSelectedSubject = '';
let helpSelectedGrade = '';

function openHelpModal(){
  const overlay = document.getElementById('helpModalOverlay');
  if(!overlay) return;
  overlay.classList.add('open');
  backToHelpStep1();
}

if(document.getElementById('helpModalOverlay')){
  openHelpModal();
}

function closeHelpModal(){
  const overlay = document.getElementById('helpModalOverlay');
  if(overlay) overlay.classList.remove('open');
}

function backToHelpStep1(){
  const step1 = document.getElementById('helpStep1');
  const step2 = document.getElementById('helpStep2');
  const step3 = document.getElementById('helpStep3');
  if(step1) step1.style.display = '';
  if(step2) step2.style.display = 'none';
  if(step3) step3.style.display = 'none';
  helpSelectedGrade = '';
  document.querySelectorAll('.help-pill').forEach(function(p){ p.classList.remove('selected'); });
}

function pickHelpSubject(subjectVal, subjectLabel, tagline){
  helpSelectedSubject = subjectVal;
  const step1 = document.getElementById('helpStep1');
  const step2 = document.getElementById('helpStep2');
  const step3 = document.getElementById('helpStep3');
  if(step1) step1.style.display = 'none';
  if(step2) step2.style.display = '';
  if(step3) step3.style.display = 'none';
  const title = document.getElementById('helpStep2Title');
  const taglineEl = document.getElementById('helpStep2Tagline');
  if(title) title.textContent = subjectLabel;
  if(taglineEl) taglineEl.textContent = tagline;
}

document.querySelectorAll('.help-pill').forEach(function(pill){
  pill.addEventListener('click', function(){
    document.querySelectorAll('.help-pill').forEach(function(p){ p.classList.remove('selected'); });
    pill.classList.add('selected');
    helpSelectedGrade = pill.getAttribute('data-grade');
  });
});

function submitHelpForm(){
  const name = document.getElementById('hName');
  const phone = document.getElementById('hPhone');
  const school = document.getElementById('hSchool');
  const address = document.getElementById('hAddress');
  const message = document.getElementById('hMessage');
  if(!name.value.trim() || !phone.value.trim() || !school.value.trim() || !address.value.trim()){
    alert('이름, 연락처, 학교, 주소를 입력해주세요.');
    return;
  }
  if(!helpSelectedGrade){
    alert('학년을 선택해주세요.');
    return;
  }
  const messageVal = (message.value.trim() ? message.value.trim() + '\n' : '') +
    '학교: ' + school.value.trim() + '\n' +
    '주소: ' + address.value.trim();

  fetch('https://script.google.com/macros/s/AKfycbznAb0ZOODlNp-ckR5fvkqtVQijwuJ9Gl0G4KxDrfp-K7zM4fcfMMp5qDhAbwNkvYQG/exec', {
    method: 'POST', mode: 'no-cors',
    body: (function(o){var p=new URLSearchParams();p.set('sheet','인수사이트');p.set('사이트','1등급만들기');p.set('_form','상담신청');p.set('이름',o.name||'');p.set('연락처',o.phone||'');p.set('학년',o.grade||'');p.set('과목',o.subject||'');p.set('내용',o.message||'');p.set('신청페이지',location.href);return p;})({ site: '1등급만들기', name: name.value.trim(), phone: phone.value.trim(), grade: helpSelectedGrade, subject: helpSelectedSubject, message: messageVal })
  }).catch(function(err){ console.error('구글시트 전송 실패:', err); });

  const step2 = document.getElementById('helpStep2');
  const step3 = document.getElementById('helpStep3');
  if(step2) step2.style.display = 'none';
  if(step3) step3.style.display = '';
}

function openSchoolInfo(btn){
  const name = btn.getAttribute('data-name');
  const address = btn.getAttribute('data-address');
  const phone = btn.getAttribute('data-phone');
  let overlay = document.getElementById('schoolInfoOverlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.id = 'schoolInfoOverlay';
    overlay.className = 'school-info-overlay';
    overlay.innerHTML =
      '<div class="school-info-modal">' +
        '<button type="button" class="school-info-close" aria-label="닫기" onclick="closeSchoolInfo()">&times;</button>' +
        '<h3 id="schoolInfoName"></h3>' +
        '<div class="school-info-row"><span class="label">📍 주소</span><span id="schoolInfoAddress"></span></div>' +
        '<div class="school-info-row"><span class="label">☎ 전화</span><span id="schoolInfoPhone"></span></div>' +
        '<p class="school-info-note" id="schoolInfoNote"></p>' +
      '</div>';
    overlay.addEventListener('click', function(e){ if(e.target === overlay) closeSchoolInfo(); });
    document.body.appendChild(overlay);
  }
  const hasInfo = address && phone;
  document.getElementById('schoolInfoName').textContent = name;
  document.getElementById('schoolInfoAddress').textContent = hasInfo ? address : '정보 준비 중';
  document.getElementById('schoolInfoPhone').textContent = hasInfo ? phone : '정보 준비 중';
  document.getElementById('schoolInfoNote').textContent = hasInfo ? '' : '정확한 정보는 전화·카카오톡 상담 시 바로 안내해드립니다.';
  overlay.classList.add('open');
}
function closeSchoolInfo(){
  const overlay = document.getElementById('schoolInfoOverlay');
  if(overlay) overlay.classList.remove('open');
}
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape') closeSchoolInfo();
});
