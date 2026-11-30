(function () {
  "use strict";

  var loader = document.currentScript;
  var badges = document.querySelectorAll(".visitor-counter");
  if (!loader || !badges.length) return;

  function setTitle(message) {
    for (var i = 0; i < badges.length; i++) badges[i].title = message;
  }

  if (window.location.hostname !== loader.getAttribute("data-counter-host")) {
    setTitle("本地或测试环境不计数；正式网站上线后显示真实统计");
    return;
  }

  var script = document.createElement("script");
  script.async = true;
  script.src = loader.getAttribute("data-counter-source");
  script.referrerPolicy = "no-referrer-when-downgrade";
  script.onerror = function () {
    setTitle("统计服务暂不可用，请稍后再试");
  };
  document.head.appendChild(script);
})();
