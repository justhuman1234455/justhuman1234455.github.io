// 게임 메뉴 버튼 같은 짧은 "딸깍" 소리를 Web Audio로 직접 합성해요 (외부 음원 파일 없음).
(function () {
  var ctx;
  function click() {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      var t = ctx.currentTime;
      // 1) 아주 짧은 노이즈 "틱"
      var len = Math.floor(ctx.sampleRate * 0.03);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
      var noise = ctx.createBufferSource(); noise.buffer = buf;
      var hp = ctx.createBiquadFilter(); hp.type = "bandpass"; hp.frequency.value = 2400; hp.Q.value = 1.2;
      var ng = ctx.createGain(); ng.gain.value = 0.5;
      noise.connect(hp).connect(ng).connect(ctx.destination);
      // 2) 낮게 떨어지는 "똑" 톤
      var osc = ctx.createOscillator(); osc.type = "square";
      osc.frequency.setValueAtTime(900, t); osc.frequency.exponentialRampToValueAtTime(320, t + 0.05);
      var og = ctx.createGain();
      og.gain.setValueAtTime(0.12, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      osc.connect(og).connect(ctx.destination);
      noise.start(t); osc.start(t); osc.stop(t + 0.08);
    } catch (e) {}
  }
  document.addEventListener("pointerdown", function (e) {
    if (e.button === 0 && e.target.closest("a, button, .btn, .slot")) click();
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("a, button")) click();
  });
})();
