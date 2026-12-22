/* 상담 채널: 채널톡 + [data-chat] 버튼 (인수 사이트 공용, 2026-12-15) */
(function () {
  var w = window, d = document; if (w.ChannelIO) return;
  var ch = function () { ch.c(arguments); }; ch.q = []; ch.c = function (a) { ch.q.push(a); }; w.ChannelIO = ch;
  function load() {
    if (w.ChannelIOInitialized) return; w.ChannelIOInitialized = true;
    var s = d.createElement("script"); s.async = true; s.src = "https://cdn.channel.io/plugin/ch-plugin-web.js";
    d.head.appendChild(s);
  }
  if (d.readyState === "complete") load(); else w.addEventListener("load", load);
  // 휴대폰에서 아래 고정 버튼 줄이 보이면 채널톡 기본 버튼은 숨긴다(줄 안에 채팅 버튼이 있다).
  var bar = d.querySelector(".mobile-cta-bar"), hide = !!(bar && bar.offsetParent !== null);
  ChannelIO("boot", { pluginKey: "86b5d8d7-c6c2-473b-a07d-75e9c8480449", hideChannelButtonOnBoot: hide });
  d.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("[data-chat]") : null;
    if (!a) return; e.preventDefault(); ChannelIO("showMessenger");
  });
})();
/*qp*/(function(){var s=document.createElement("script");s.src="/assets/quick.js?v=20261222b";s.defer=true;document.head.appendChild(s);})();/*/qp*/
