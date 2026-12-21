/* 선생님 카드 목록 (인수 사이트 공용, 2026-12-21) — 생성기 사이트관리/도구/인수학교/선생님카드.js 가 만든다 */
(function () {
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var AV = '<svg class="avatar-icon" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="20" fill="currentColor"/><path d="M12 92c0-26 17-42 38-42s38 16 38 42" fill="currentColor"/></svg>';
  function card(d, tpl, kakao) {
    var tags = (d.t || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    if (tpl === "sc") return '<a class="teacher-card" href="' + kakao + '" data-chat><div class="teacher-avatar-ring">' + AV + '<span class="teacher-badge">' + esc(d.b) + '</span></div><div class="teacher-info"><div class="subj">' + esc(d.s) + '</div><h3>' + esc(d.n) + ' 선생님</h3><p>' + esc(d.p) + '</p><ul class="teacher-tags">' + tags + '</ul></div></a>';
    return '<a class="review-card tc-card" href="' + kakao + '" data-chat><div class="tc-top"><span class="tc-badge">' + esc(d.b) + '</span><div><div class="tc-subj">' + esc(d.s) + '</div><h3>' + esc(d.n) + ' 선생님</h3></div></div><p>' + esc(d.p) + '</p><ul class="tc-tags">' + tags + '</ul></a>';
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = card; return; }
  function start() {
    var box = document.getElementById("tc"), D = window.TC_DATA;
    if (!box || !D) return;
    var grid = document.getElementById("tc-grid"), more = document.getElementById("tc-more"), cnt = document.getElementById("tc-count");
    var tpl = box.getAttribute("data-tpl"), kakao = box.getAttribute("data-kakao"), per = +box.getAttribute("data-per") || 24;
    var f = { k: "전체", g: "전체" }, shown = per, list = D;
    function apply() {
      list = D.filter(function (d) { return (f.k === "전체" || d.k.indexOf(f.k) >= 0) && (f.g === "전체" || d.g.indexOf(f.g) >= 0); });
      cnt.textContent = (f.k === "전체" && f.g === "전체" ? "함께하는 선생님 " : "조건에 맞는 선생님 ") + list.length + "명";
      grid.innerHTML = list.slice(0, shown).map(function (d) { return card(d, tpl, kakao); }).join("");
      more.hidden = shown >= list.length;
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".tc-f");
      if (!b) return;
      var k = b.getAttribute("data-f");
      f[k] = b.getAttribute("data-v");
      [].forEach.call(box.querySelectorAll('.tc-f[data-f="' + k + '"]'), function (x) { x.classList.toggle("on", x === b); });
      shown = per; apply();
    });
    more.addEventListener("click", function () { shown += per; apply(); });
    more.hidden = D.length <= per;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
