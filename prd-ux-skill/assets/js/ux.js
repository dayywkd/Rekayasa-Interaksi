function openBatteryModal() {
  var m = document.getElementById('battery-modal');
  if (m) m.style.display = 'flex';
}

function closeBatteryModal() {
  var m = document.getElementById('battery-modal');
  if (m) m.style.display = 'none';
}

function toggleUnitPath(unitId) {
  var el = document.getElementById('unit-path-' + unitId);
  var btn = document.getElementById('unit-toggle-' + unitId);
  if (!el || !btn) return;
  var hidden = el.style.display === 'none';
  el.style.display = hidden ? 'flex' : 'none';
  btn.textContent = hidden ? '▴ Ringkas' : '▾ Lihat Pelajaran';
}

function enableSubmitOnChoice(formId, btnId) {
  var form = document.getElementById(formId);
  var btn = document.getElementById(btnId);
  if (!form || !btn) return;
  var radios = form.querySelectorAll('input[type="radio"]');
  radios.forEach(function (r) {
    r.addEventListener('change', function () {
      btn.disabled = false;
      form.querySelectorAll('.opt-card').forEach(function (card) {
        card.classList.remove('selected');
      });
      var parentCard = r.closest('.opt-card');
      if (parentCard) parentCard.classList.add('selected');
    });
  });
}

function speakEnglish(text, rate, soundEnabled) {
  var badge = document.getElementById('audio-status-badge');
  var wave = document.getElementById('audio-waveform');
  if (badge) badge.textContent = '● Sedang memutar suara...';
  if (wave) wave.classList.add('playing');

  if (soundEnabled && window.AudioContext) {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.11);
    } catch (e) {}
  }

  var finish = function () {
    if (badge) badge.textContent = '● Audio siap diputar';
    if (wave) wave.classList.remove('playing');
  };

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      var utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'en-US';
      utt.rate = rate === 'slow' ? 0.62 : 0.94;
      utt.onend = finish;
      utt.onerror = finish;
      window.speechSynthesis.speak(utt);
      window.setTimeout(finish, rate === 'slow' ? 2300 : 1500);
      return;
    } catch (e) {}
  }
  window.setTimeout(finish, 900);
}

window.addEventListener('DOMContentLoaded', function () {
  enableSubmitOnChoice('lesson-form', 'lesson-check-btn');
  enableSubmitOnChoice('refill-form', 'refill-check-btn');
  var toast = document.querySelector('.toast-banner');
  if (toast) {
    window.setTimeout(function () {
      toast.style.display = 'none';
    }, 3000);
  }
});
