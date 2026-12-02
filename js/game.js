(() => {
  const TOTAL_ITEMS = TRASH_ITEMS.length;
  const ITEMS_PER_BIN = {
    recycle: TRASH_ITEMS.filter((i) => i.bin === 'recycle').length,
    reuse: TRASH_ITEMS.filter((i) => i.bin === 'reuse').length,
    reduce: TRASH_ITEMS.filter((i) => i.bin === 'reduce').length
  };

  const state = {
    playerName: '',
    isPlaying: false,
    score: 0,
    streak: 0,
    bestStreak: 0,
    sortedCount: 0,
    mistakes: 0,
    firstTryCorrect: 0,
    hadErrorIds: new Set(),
    binCounts: { recycle: 0, reuse: 0, reduce: 0 },
    selectedItemId: null,
    startTimeMs: 0,
    lastSortTimeMs: 0,
    elapsedMs: 0,
    timerId: null,
    lastResult: null
  };

  const parkStage = document.getElementById('parkStage');
  const parkWorld = document.getElementById('parkWorld');
  const parkFloor = document.getElementById('parkFloor');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomResetBtn = document.getElementById('zoomResetBtn');
  const playerTag = document.getElementById('playerTag');
  const timerDisplay = document.getElementById('timerDisplay');
  const scoreDisplay = document.getElementById('scoreDisplay');
  const progressDisplay = document.getElementById('progressDisplay');
  const mistakesDisplay = document.getElementById('mistakesDisplay');

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundOnIcon = document.getElementById('soundOnIcon');
  const soundOffIcon = document.getElementById('soundOffIcon');

  const feedbackBanner = document.getElementById('feedbackBanner');
  const feedbackText = document.getElementById('feedbackText');

  const startOverlay = document.getElementById('startOverlay');
  const startForm = document.getElementById('startForm');
  const playerNameInput = document.getElementById('playerNameInput');
  const nameError = document.getElementById('nameError');

  const endOverlay = document.getElementById('endOverlay');
  const rankBadge = document.getElementById('rankBadge');
  const endPlayerLine = document.getElementById('endPlayerLine');
  const finalScore = document.getElementById('finalScore');
  const finalSpeedBonus = document.getElementById('finalSpeedBonus');
  const finalTime = document.getElementById('finalTime');
  const finalCorrect = document.getElementById('finalCorrect');
  const finalFirstTry = document.getElementById('finalFirstTry');
  const finalWrong = document.getElementById('finalWrong');
  const finalAccuracy = document.getElementById('finalAccuracy');
  const endMessage = document.getElementById('endMessage');

  const downloadResultBtn = document.getElementById('downloadResultBtn');
  const downloadBtnText = document.getElementById('downloadBtnText');
  const playAgainBtn = document.getElementById('playAgainBtn');
  const changePlayerBtn = document.getElementById('changePlayerBtn');

  const bins = Array.from(document.querySelectorAll('.recycle-bin'));

  let activeDrag = null;

  function removeDragGhost() {
    if (activeDrag && activeDrag.ghost) {
      activeDrag.ghost.remove();
      activeDrag.ghost = null;
    }
  }

  function cancelActiveDrag() {
    if (!activeDrag) return;
    const { node, pointerId } = activeDrag;
    removeDragGhost();
    node.classList.remove('is-lifting');
    if (node.hasPointerCapture && node.hasPointerCapture(pointerId)) {
      node.releasePointerCapture(pointerId);
    }
    clearBinHighlights();
    activeDrag = null;
  }

  const parkZoom = ParkScene.createZoomController({
    stage: parkStage,
    world: parkWorld,
    zoomInBtn,
    zoomOutBtn,
    zoomResetBtn,
    onPinchStart: cancelActiveDrag
  });

  function formatTime(ms) {
    const totalSec = Math.floor(ms / 1000);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function updateHUD() {
    timerDisplay.textContent = formatTime(state.elapsedMs);
    scoreDisplay.textContent = state.score;
    progressDisplay.textContent = `${state.sortedCount}/${TOTAL_ITEMS}`;
    mistakesDisplay.textContent = state.mistakes;

    Object.keys(ITEMS_PER_BIN).forEach((binKey) => {
      const el = document.getElementById(`count-${binKey}`);
      if (el) {
        el.textContent = `${state.binCounts[binKey]}/${ITEMS_PER_BIN[binKey]}`;
      }
    });
  }

  function setFeedback(type, message) {
    feedbackBanner.classList.remove('is-correct', 'is-wrong');
    if (type === 'correct') {
      feedbackBanner.classList.add('is-correct');
    } else if (type === 'wrong') {
      feedbackBanner.classList.add('is-wrong');
    }
    feedbackText.textContent = message;
  }

  function showScorePopup(x, y, text, isPositive) {
    const popup = document.createElement('div');
    popup.className = `score-popup ${isPositive ? 'positive' : 'negative'}`;
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    popup.textContent = text;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 800);
  }

  function getBinAtPoint(x, y) {
    for (const bin of bins) {
      const rect = bin.getBoundingClientRect();
      if (x >= rect.left - 8 && x <= rect.right + 8 && y >= rect.top - 16 && y <= rect.bottom + 8) {
        return bin;
      }
    }
    return null;
  }

  function highlightHoveredBin(x, y) {
    const active = getBinAtPoint(x, y);
    bins.forEach((bin) => {
      bin.classList.toggle('drag-over', bin === active);
    });
  }

  function clearBinHighlights() {
    bins.forEach((bin) => bin.classList.remove('drag-over'));
  }

  function clearSelection() {
    state.selectedItemId = null;
    document.querySelectorAll('.trash-item.selected').forEach((el) => el.classList.remove('selected'));
    bins.forEach((b) => b.classList.remove('bin-ready'));
  }

  function selectItem(itemId) {
    if (state.selectedItemId === itemId) {
      clearSelection();
      return;
    }
    clearSelection();
    state.selectedItemId = itemId;
    const node = parkFloor.querySelector(`.trash-item[data-id="${itemId}"]`);
    if (node) {
      node.classList.add('selected');
      bins.forEach((b) => b.classList.add('bin-ready'));
      SoundFX.play('pickup');
    }
  }

  function createDragGhost(item, x, y) {
    const ghost = document.createElement('div');
    ghost.className = 'trash-drag-ghost';
    ghost.style.left = `${x}px`;
    ghost.style.top = `${y}px`;
    ghost.innerHTML = `
      <span class="trash-drag-tag">${item.name}</span>
      <span class="trash-item-art">${item.svg}</span>
    `;
    document.body.appendChild(ghost);
    return ghost;
  }

  function attachPointerControls(node, item) {
    node.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) {
          e.stopPropagation();
        }
      },
      { passive: true }
    );

    node.addEventListener('pointerdown', (e) => {
      if (!state.isPlaying || !e.isPrimary || parkZoom.isPinching()) return;
      e.preventDefault();
      cancelActiveDrag();
      node.setPointerCapture(e.pointerId);
      activeDrag = {
        node,
        item,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        dragging: false,
        ghost: null
      };
    });

    node.addEventListener('pointermove', (e) => {
      if (!activeDrag || activeDrag.node !== node || activeDrag.pointerId !== e.pointerId) return;
      if (parkZoom.isPinching()) {
        cancelActiveDrag();
        return;
      }

      const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
      if (!activeDrag.dragging && dist >= 6) {
        activeDrag.dragging = true;
        clearSelection();
        SoundFX.play('pickup');
        node.classList.add('is-lifting');
        activeDrag.ghost = createDragGhost(item, e.clientX, e.clientY);
      }

      if (activeDrag.dragging && activeDrag.ghost) {
        activeDrag.ghost.style.left = `${e.clientX}px`;
        activeDrag.ghost.style.top = `${e.clientY}px`;
        highlightHoveredBin(e.clientX, e.clientY);
      }
    });

    function release(e) {
      if (!activeDrag || activeDrag.node !== node || activeDrag.pointerId !== e.pointerId) return;
      const wasDragging = activeDrag.dragging;
      removeDragGhost();
      node.classList.remove('is-lifting');
      if (node.hasPointerCapture(e.pointerId)) {
        node.releasePointerCapture(e.pointerId);
      }
      clearBinHighlights();
      activeDrag = null;

      if (!wasDragging) {
        if (e.type === 'pointerup') {
          selectItem(item.id);
        }
        return;
      }

      const targetBin = e.type === 'pointerup' ? getBinAtPoint(e.clientX, e.clientY) : null;
      if (targetBin) {
        handleSortAttempt(item, targetBin, e.clientX, e.clientY);
      }
    }

    node.addEventListener('pointerup', release);
    node.addEventListener('pointercancel', release);
  }

  function renderParkItems() {
    parkFloor.innerHTML = '';
    const items = ParkScene.shuffle(TRASH_ITEMS);
    const spots = ParkScene.generatePlacements(items.length);

    items.forEach((item, index) => {
      const spot = spots[index];
      const node = document.createElement('div');
      node.className = spot.y < 26 ? 'trash-item tag-below' : 'trash-item';
      node.dataset.id = item.id;
      node.dataset.bin = item.bin;
      node.dataset.x = spot.x.toFixed(2);
      node.dataset.y = spot.y.toFixed(2);
      node.style.left = `${spot.x.toFixed(2)}%`;
      node.style.top = `${spot.y.toFixed(2)}%`;
      node.style.setProperty('--rot', `${spot.rot}deg`);
      node.style.setProperty('--scale', String(spot.scale));
      node.setAttribute('aria-label', item.name);
      node.innerHTML = `
        <span class="trash-item-tag">${item.name}</span>
        <span class="trash-item-art">${item.svg}</span>
      `;
      attachPointerControls(node, item);
      parkFloor.appendChild(node);
    });
  }

  function handleSortAttempt(item, binEl, popupX, popupY) {
    const chosenBin = binEl.dataset.bin;

    if (chosenBin === item.bin) {
      const now = performance.now();
      const deltaSec = (now - state.lastSortTimeMs) / 1000;
      state.lastSortTimeMs = now;

      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }

      const quickBonus = Math.max(10, Math.round(90 - deltaSec * 12));
      const streakBonus = Math.min((state.streak - 1) * 15, 75);
      const earned = 100 + quickBonus + streakBonus;

      state.score += earned;
      state.sortedCount += 1;
      state.binCounts[chosenBin] += 1;

      if (!state.hadErrorIds.has(item.id)) {
        state.firstTryCorrect += 1;
      }

      clearSelection();

      const itemNode = parkFloor.querySelector(`.trash-item[data-id="${item.id}"]`);
      if (itemNode) {
        itemNode.remove();
      }

      binEl.classList.remove('animate-bounce-bin');
      void binEl.offsetWidth;
      binEl.classList.add('animate-bounce-bin');

      SoundFX.play('correct');
      ParkScene.spawnSparkles(popupX, popupY, BIN_CONFIG[chosenBin].accent);
      showScorePopup(popupX, popupY - 12, `+${earned}`, true);
      setFeedback('correct', item.correctMsg);
      updateHUD();

      if (state.sortedCount >= TOTAL_ITEMS) {
        finishGame();
      }
    } else {
      state.mistakes += 1;
      state.streak = 0;
      state.hadErrorIds.add(item.id);
      state.score = Math.max(0, state.score - 25);

      binEl.classList.remove('animate-shake-bin');
      void binEl.offsetWidth;
      binEl.classList.add('animate-shake-bin');

      SoundFX.play('wrong');
      showScorePopup(popupX, popupY - 12, '-25', false);
      setFeedback('wrong', item.wrongHint);
      updateHUD();
    }
  }

  function startStopwatch() {
    stopStopwatch();
    state.startTimeMs = performance.now();
    state.lastSortTimeMs = state.startTimeMs;
    state.elapsedMs = 0;

    state.timerId = setInterval(() => {
      if (!state.isPlaying) return;
      state.elapsedMs = performance.now() - state.startTimeMs;
      timerDisplay.textContent = formatTime(state.elapsedMs);
    }, 200);
  }

  function stopStopwatch() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startGame() {
    state.isPlaying = true;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.sortedCount = 0;
    state.mistakes = 0;
    state.firstTryCorrect = 0;
    state.hadErrorIds = new Set();
    state.binCounts = { recycle: 0, reuse: 0, reduce: 0 };
    state.selectedItemId = null;
    state.elapsedMs = 0;

    playerTag.textContent = `Player: ${state.playerName}`;
    startOverlay.classList.add('hidden');
    endOverlay.classList.add('hidden');
    downloadBtnText.textContent = 'Download Result Image';

    cancelActiveDrag();
    parkZoom.reset(false);
    renderParkItems();
    updateHUD();
    setFeedback(
      'neutral',
      `Go, ${state.playerName}! Find all ${TOTAL_ITEMS} hidden materials in the park and sort them into Recycle, Reuse, or Reduce.`
    );
    startStopwatch();
  }

  function finishGame() {
    state.isPlaying = false;
    state.elapsedMs = performance.now() - state.startTimeMs;
    stopStopwatch();

    const elapsedSec = state.elapsedMs / 1000;
    const speedBonus = Math.max(0, Math.round(1600 - elapsedSec * 12));
    state.score += speedBonus;
    updateHUD();

    const totalAttempts = state.sortedCount + state.mistakes;
    const accuracy = totalAttempts > 0 ? Math.round((state.sortedCount / totalAttempts) * 100) : 100;

    let rank = 'Green Explorer';
    if (accuracy >= 90 && elapsedSec <= 95) {
      rank = 'Park Guardian';
    } else if (accuracy >= 78 || elapsedSec <= 130) {
      rank = 'Eco Champion';
    }

    const timeFormatted = formatTime(state.elapsedMs);

    state.lastResult = {
      playerName: state.playerName,
      rank,
      score: state.score,
      speedBonus,
      timeFormatted,
      correct: state.sortedCount,
      firstTryCorrect: state.firstTryCorrect,
      mistakes: state.mistakes,
      accuracy,
      bestStreak: state.bestStreak,
      totalItems: TOTAL_ITEMS,
      binCounts: { ...state.binCounts }
    };

    rankBadge.textContent = rank;
    endPlayerLine.textContent = `${state.playerName} • Campus Park 3R Cleanup`;
    finalScore.textContent = String(state.score);
    finalSpeedBonus.textContent = `+${speedBonus} speed bonus`;
    finalTime.textContent = timeFormatted;
    finalCorrect.textContent = String(state.sortedCount);
    finalFirstTry.textContent = `${state.firstTryCorrect} on first try`;
    finalWrong.textContent = String(state.mistakes);
    finalAccuracy.textContent = `${accuracy}% accuracy`;
    endMessage.textContent =
      state.mistakes === 0
        ? 'Flawless protection! If everyone sorted this carefully, our campus park would stay completely spotless.'
        : 'Great park preservation! If we keep practicing the 3Rs every day, our community will create far less waste.';

    SoundFX.play('win');
    endOverlay.classList.remove('hidden');
  }

  bins.forEach((bin) => {
    bin.addEventListener('click', () => {
      if (!state.isPlaying || !state.selectedItemId) return;
      const item = TRASH_ITEMS.find((entry) => entry.id === state.selectedItemId);
      if (!item) return;
      const rect = bin.getBoundingClientRect();
      handleSortAttempt(item, bin, rect.left + rect.width / 2, rect.top + 14);
    });
  });

  startForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const trimmed = playerNameInput.value.trim();
    if (!trimmed) {
      nameError.classList.remove('hidden');
      playerNameInput.classList.remove('invalid');
      void playerNameInput.offsetWidth;
      playerNameInput.classList.add('invalid');
      playerNameInput.focus();
      return;
    }
    nameError.classList.add('hidden');
    playerNameInput.classList.remove('invalid');
    state.playerName = trimmed;
    startGame();
  });

  playerNameInput.addEventListener('input', () => {
    if (playerNameInput.value.trim()) {
      nameError.classList.add('hidden');
      playerNameInput.classList.remove('invalid');
    }
  });

  playAgainBtn.addEventListener('click', () => {
    startGame();
  });

  changePlayerBtn.addEventListener('click', () => {
    endOverlay.classList.add('hidden');
    startOverlay.classList.remove('hidden');
    playerNameInput.value = '';
    playerNameInput.focus();
  });

  downloadResultBtn.addEventListener('click', () => {
    if (!state.lastResult) return;
    ResultCard.download(state.lastResult);
    downloadBtnText.textContent = 'Image Downloaded!';
    setTimeout(() => {
      downloadBtnText.textContent = 'Download Result Image';
    }, 2200);
  });

  soundToggleBtn.addEventListener('click', () => {
    const muted = SoundFX.toggleMute();
    soundOnIcon.classList.toggle('hidden', muted);
    soundOffIcon.classList.toggle('hidden', !muted);
  });

  renderParkItems();
  updateHUD();
  playerNameInput.focus();
})();
