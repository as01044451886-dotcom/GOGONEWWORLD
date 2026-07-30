(function () {
  'use strict';

  const scenes = [
    'title-screen',
    'scene-departure',
    'scene-voyage',
    'scene-discovery',
    'scene-ending'
  ];

  let currentScene = 0;
  let isPlaying = false;

  const startBtn = document.getElementById('start-btn');
  const replayBtn = document.getElementById('replay-btn');
  const progressFill = document.getElementById('progress-fill');

  function showScene(index) {
    scenes.forEach((id, i) => {
      const el = document.getElementById(id);
      el.classList.toggle('active', i === index);
    });
    currentScene = index;
    progressFill.style.width = `${(index / (scenes.length - 1)) * 100}%`;
  }

  function showNarration(sceneId, delay = 0) {
    const container = document.getElementById(sceneId);
    if (!container) return;

    const texts = container.querySelectorAll('.narration-text');
    texts.forEach((text, i) => {
      setTimeout(() => {
        text.classList.add('visible');
      }, delay + i * 2000);
    });
  }

  function resetScene() {
    document.querySelectorAll('.narration-text').forEach(el => {
      el.classList.remove('visible');
    });

    const columbus = document.getElementById('columbus');
    columbus.classList.remove('walking', 'columbus-board');
    columbus.style.opacity = '1';
    columbus.style.left = '30%';

    const shipDep = document.getElementById('ship-departure');
    shipDep.classList.remove('ship-sail-out', 'ship-bob');

    const shipVoyage = document.getElementById('ship-voyage');
    shipVoyage.classList.remove('ship-cross-ocean', 'ship-bob');
    shipVoyage.style.left = '-150px';

    const america = document.getElementById('america-land');
    america.classList.remove('visible');

    const glow = document.getElementById('golden-glow');
    glow.classList.remove('visible');

    const columbusShip = document.getElementById('columbus-ship');
    columbusShip.classList.remove('visible');

    const americaDot = document.querySelector('.america-dot');
    if (americaDot) americaDot.classList.remove('visible');

    document.getElementById('days').textContent = '0';
  }

  /* ===== Scene 1: Departure ===== */
  function playDeparture() {
    showScene(1);
    showNarration('narration-1', 500);

    const columbus = document.getElementById('columbus');
    const ship = document.getElementById('ship-departure');

    setTimeout(() => {
      columbus.classList.add('walking');
    }, 1500);

    setTimeout(() => {
      columbus.classList.add('columbus-board');
    }, 3500);

    setTimeout(() => {
      ship.classList.add('ship-bob', 'ship-sail-out');
    }, 6000);

    setTimeout(() => playVoyage(), 11000);
  }

  /* ===== Scene 2: Voyage ===== */
  function playVoyage() {
    showScene(2);
    showNarration('narration-2', 500);

    const ship = document.getElementById('ship-voyage');
    const daysEl = document.getElementById('days');
    const americaDot = document.querySelector('.america-dot');

    ship.classList.add('ship-bob', 'ship-cross-ocean');

    let day = 0;
    const dayInterval = setInterval(() => {
      day += 1;
      daysEl.textContent = day;
      if (day >= 35) clearInterval(dayInterval);
    }, 220);

    setTimeout(() => {
      americaDot.classList.add('visible');
    }, 6000);

    setTimeout(() => playDiscovery(), 10000);
  }

  /* ===== Scene 3: Discovery ===== */
  function playDiscovery() {
    showScene(3);

    const america = document.getElementById('america-land');
    const glow = document.getElementById('golden-glow');
    const columbusShip = document.getElementById('columbus-ship');

    setTimeout(() => {
      america.classList.add('visible');
    }, 500);

    setTimeout(() => {
      glow.classList.add('visible');
      columbusShip.classList.add('visible');
    }, 3000);

    showNarration('narration-3', 3500);

    setTimeout(() => playEnding(), 12000);
  }

  /* ===== Scene 4: Ending ===== */
  function playEnding() {
    showScene(4);
    isPlaying = false;
  }

  /* ===== Controls ===== */
  function startStory() {
    if (isPlaying) return;
    isPlaying = true;
    resetScene();
    playDeparture();
  }

  startBtn.addEventListener('click', startStory);

  replayBtn.addEventListener('click', () => {
    resetScene();
    showScene(0);
    isPlaying = false;
  });

  showScene(0);
})();
