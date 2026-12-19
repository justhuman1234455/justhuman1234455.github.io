// 홈의 잔디 블록: 한 번 누르면 부서지며 소리가 나요. 새로고침(F5)하면 다시 생겨요.
(function () {
  var btn = document.querySelector(".grass-block");
  if (!btn) return;
  var base = document.currentScript.src.replace(/js\/grass-break\.js.*$/, "");
  var COLORS = ["#68ac48", "#58983c", "#7cbe54", "#865a3a", "#764e32", "#966844", "#62402a"];

  // assets/sounds/grass-break.mp3 가 있으면 그 파일, 없으면 직접 합성한 "바스락-퍽" 소리
  var file = new Audio(base + "sounds/grass-break.mp3"), fileOk = false;
  file.preload = "auto";
  file.addEventListener("canplaythrough", function () { fileOk = true; }, { once: true });

  function synth() {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var t = ctx.currentTime;
    // 짧은 노이즈 알갱이 여러 개 = 풀/흙이 부서지는 바스락 소리
    [0, 0.025, 0.05, 0.085, 0.12].forEach(function (off, i) {
      var len = Math.floor(ctx.sampleRate * (0.05 + Math.random() * 0.03));
      var buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 3);
      var src = ctx.createBufferSource(); src.buffer = buf;
      var f = ctx.createBiquadFilter(); f.type = "bandpass";
      f.frequency.value = 700 + Math.random() * 1400; f.Q.value = 0.8;
      var g = ctx.createGain(); g.gain.value = 0.7 * (1 - i * 0.15);
      src.connect(f).connect(g).connect(ctx.destination);
      src.start(t + off);
    });
    // 묵직한 "퍽"
    var o = ctx.createOscillator(), og = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.12);
    og.gain.setValueAtTime(0.35, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    o.connect(og).connect(ctx.destination); o.start(t); o.stop(t + 0.16);
    setTimeout(function () { ctx.close(); }, 600);
  }

  function sound() {
    try { if (fileOk) { file.currentTime = 0; file.play(); } else synth(); } catch (e) {}
  }

  function burst() {
    var r = btn.getBoundingClientRect(), bits = [];
    for (var i = 0; i < 18; i++) {
      var el = document.createElement("div");
      el.className = "block-bit";
      var s = 8 + Math.floor(Math.random() * 3) * 4;
      el.style.width = el.style.height = s + "px";
      el.style.background = COLORS[i < 6 ? Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 4)];
      document.body.appendChild(el);
      bits.push({ el: el, x: r.left + r.width / 2 - s / 2 + (Math.random() - .5) * r.width * .6,
        y: r.top + r.height / 2 - s / 2 + (Math.random() - .5) * r.height * .6,
        vx: (Math.random() - .5) * 7, vy: -3 - Math.random() * 5 });
    }
    var start = performance.now();
    (function step(now) {
      var k = (now - start) / 700;
      bits.forEach(function (b) {
        b.vy += 0.45; b.x += b.vx; b.y += b.vy;
        b.el.style.transform = "translate(" + Math.round(b.x) + "px," + Math.round(b.y) + "px)";
        b.el.style.opacity = String(Math.max(0, 1 - k * k));
        b.el.style.left = b.el.style.top = "0";
      });
      if (k < 1) requestAnimationFrame(step);
      else bits.forEach(function (b) { b.el.remove(); });
    })(start);
  }

  btn.addEventListener("click", function () {
    if (btn.classList.contains("broken")) return;
    btn.classList.add("hit");
    sound();
    setTimeout(function () {
      burst();
      btn.classList.add("broken");
      btn.disabled = true;
      btn.setAttribute("aria-label", "부서진 잔디 블록 (새로고침하면 다시 생겨요)");
    }, 180);
  });
})();
