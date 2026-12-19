// 클릭 소리.
// 1) assets/sounds/click.mp3 파일이 있으면 그 소리를 재생해요 (직접 고른 무료 효과음을 넣을 때).
// 2) 없으면 "가방/상자를 여는" 느낌의 소리를 Web Audio로 직접 합성해요.
(function () {
  var base = (document.currentScript && document.currentScript.src.replace(/js\/click-sound\.js.*$/, "")) || "/assets/";
  var custom = new Audio(base + "sounds/click.mp3");
  var useCustom = false;
  custom.addEventListener("canplaythrough", function () { useCustom = true; }, { once: true });
  custom.preload = "auto";

  var ctx;
  function synth() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    var t = ctx.currentTime, out = ctx.createGain();
    out.gain.value = 0.6; out.connect(ctx.destination);
    // 천/가죽이 스치는 "샥" (필터 걸린 노이즈, 살짝 올라갔다 내려감)
    var len = Math.floor(ctx.sampleRate * 0.12);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      var k = i / len;
      d[i] = (Math.random() * 2 - 1) * Math.min(1, k * 12) * Math.pow(1 - k, 2);
    }
    var n = ctx.createBufferSource(); n.buffer = buf;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(900, t); bp.frequency.linearRampToValueAtTime(2200, t + 0.1);
    var ng = ctx.createGain(); ng.gain.value = 0.55;
    n.connect(bp).connect(ng).connect(out);
    // 나무 뚜껑이 열리는 "통" (짧은 저음 2개)
    [[0.0, 180, 0.22], [0.045, 240, 0.14]].forEach(function (p) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(p[1], t + p[0]);
      o.frequency.exponentialRampToValueAtTime(p[1] * 0.6, t + p[0] + 0.09);
      g.gain.setValueAtTime(0.0001, t + p[0]);
      g.gain.exponentialRampToValueAtTime(p[2], t + p[0] + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p[0] + 0.1);
      o.connect(g).connect(out); o.start(t + p[0]); o.stop(t + p[0] + 0.12);
    });
    n.start(t);
  }
  var lastPlay = 0, current = null;
  function play() {
    if (Date.now() - lastPlay < 120) return;   // 연달아 두 번 울리지 않게
    lastPlay = Date.now();
    try {
      if (current) { current.pause(); current = null; }
      if (useCustom) { current = custom.cloneNode(); current.volume = 0.7; current.play(); }
      else synth();
    } catch (e) {}
  }
  var playedAt = 0;
  document.addEventListener("pointerdown", function (e) {
    if (e.button === 0 && e.target.closest("a, button, .btn, .slot") && !e.target.closest(".grass-block")) { play(); playedAt = Date.now(); }
  });
  // 같은 사이트 안의 링크는 소리가 들리도록 아주 잠깐(0.25초) 기다렸다가 이동해요.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || a.target === "_blank") return;
    if (a.origin !== location.origin || a.getAttribute("href").charAt(0) === "#") return;
    e.preventDefault();
    var wait = Math.max(0, 250 - (Date.now() - playedAt));
    setTimeout(function () { location.href = a.href; }, wait);
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("a, button")) play();
  });
})();
