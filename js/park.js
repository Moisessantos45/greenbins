const ParkScene = (() => {
  const DESKTOP_SPOTS = [
    { x: 10, y: 22 },
    { x: 19, y: 17 },
    { x: 28, y: 26 },
    { x: 38, y: 18 },
    { x: 48, y: 23 },
    { x: 58, y: 17 },
    { x: 68, y: 24 },
    { x: 78, y: 18 },
    { x: 89, y: 24 },
    { x: 12, y: 41 },
    { x: 22, y: 38 },
    { x: 33, y: 44 },
    { x: 44, y: 38 },
    { x: 54, y: 44 },
    { x: 65, y: 39 },
    { x: 76, y: 45 },
    { x: 87, y: 40 },
    { x: 10, y: 62 },
    { x: 20, y: 58 },
    { x: 31, y: 65 },
    { x: 42, y: 59 },
    { x: 52, y: 64 },
    { x: 63, y: 58 },
    { x: 74, y: 65 },
    { x: 86, y: 61 },
    { x: 14, y: 80 },
    { x: 26, y: 83 },
    { x: 38, y: 78 },
    { x: 50, y: 84 },
    { x: 62, y: 79 },
    { x: 73, y: 83 },
    { x: 85, y: 80 }
  ];

  const COMPACT_SPOTS = [
    { x: 13, y: 12 },
    { x: 37, y: 11 },
    { x: 63, y: 12 },
    { x: 87, y: 11 },
    { x: 15, y: 27 },
    { x: 39, y: 25 },
    { x: 61, y: 28 },
    { x: 85, y: 26 },
    { x: 12, y: 42 },
    { x: 36, y: 41 },
    { x: 64, y: 43 },
    { x: 88, y: 41 },
    { x: 15, y: 57 },
    { x: 39, y: 56 },
    { x: 61, y: 58 },
    { x: 85, y: 57 },
    { x: 13, y: 72 },
    { x: 37, y: 71 },
    { x: 63, y: 73 },
    { x: 87, y: 71 },
    { x: 16, y: 87 },
    { x: 39, y: 86 },
    { x: 62, y: 87 },
    { x: 84, y: 86 }
  ];

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function generatePlacements(count) {
    const isCompact = window.innerWidth <= 900;
    const pool = isCompact ? COMPACT_SPOTS : DESKTOP_SPOTS;
    const spots = shuffle(pool).slice(0, count);
    const maxJitterX = isCompact ? 3.2 : 4.0;
    const maxJitterY = isCompact ? 2.8 : 4.2;

    return spots.map((spot) => {
      const jitterX = (Math.random() - 0.5) * maxJitterX;
      const jitterY = (Math.random() - 0.5) * maxJitterY;
      const x = Math.min(90, Math.max(10, spot.x + jitterX));
      const y = isCompact
        ? Math.min(89, Math.max(9, spot.y + jitterY))
        : Math.min(86, Math.max(16, spot.y + jitterY));
      const rot = Math.round((Math.random() - 0.5) * 40);
      const scale = +(0.93 + Math.random() * 0.14).toFixed(2);
      return { x, y, rot, scale };
    });
  }

  function spawnSparkles(x, y, color) {
    const count = 9;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'park-sparkle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 26 + Math.random() * 28;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.background = color;
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist - 12}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 520);
    }
  }

  function createZoomController({ stage, world, zoomInBtn, zoomOutBtn, zoomResetBtn, onPinchStart }) {
    const MIN_SCALE = 1;
    const MAX_SCALE = 2.6;
    const STEP = 0.35;
    let pinching = false;

    document.addEventListener(
      'gesturestart',
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );

    document.addEventListener(
      'gesturechange',
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );

    document.addEventListener(
      'gestureend',
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );

    document.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length > 1) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    document.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    const pz = typeof window.panzoom === 'function'
      ? window.panzoom(world, {
          maxZoom: MAX_SCALE,
          minZoom: MIN_SCALE,
          bounds: true,
          boundsPadding: 0.25,
          zoomDoubleClickSpeed: 1,
          beforeMouseDown(e) {
            return Boolean(e.target && e.target.closest('.trash-item'));
          },
          onTouch(e) {
            if (e.touches && e.touches.length >= 2) {
              pinching = true;
              if (onPinchStart) {
                onPinchStart();
              }
              return true;
            }
            if (e.target && e.target.closest('.trash-item')) {
              return false;
            }
            return true;
          }
        })
      : null;

    function syncUI() {
      const scale = pz ? pz.getTransform().scale : 1;
      stage.classList.toggle('is-zoomed', scale > 1.01);
      if (zoomResetBtn) {
        zoomResetBtn.textContent = `${Math.round(scale * 100)}%`;
      }
      if (zoomOutBtn) {
        zoomOutBtn.disabled = scale <= MIN_SCALE + 0.02;
      }
      if (zoomInBtn) {
        zoomInBtn.disabled = scale >= MAX_SCALE - 0.02;
      }
    }

    function reset() {
      if (!pz) return;
      pz.moveTo(0, 0);
      pz.zoomAbs(0, 0, 1);
      syncUI();
    }

    function zoomBy(delta) {
      if (!pz) return;
      const rect = stage.getBoundingClientRect();
      const current = pz.getTransform().scale;
      const target = Math.min(MAX_SCALE, Math.max(MIN_SCALE, current + delta));
      if (target <= 1.01) {
        reset();
        return;
      }
      pz.zoomAbs(rect.width / 2, rect.height / 2, target);
      syncUI();
    }

    if (pz) {
      pz.on('transform', syncUI);
      pz.on('panstart', () => stage.classList.add('is-panning'));
      pz.on('panend', () => stage.classList.remove('is-panning'));
    }

    stage.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length >= 2) {
          pinching = true;
          if (onPinchStart) {
            onPinchStart();
          }
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchend',
      (e) => {
        if (e.touches.length < 2) {
          pinching = false;
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchcancel',
      () => {
        pinching = false;
      },
      { passive: true }
    );

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => zoomBy(STEP));
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => zoomBy(-STEP));
    }
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', () => reset());
    }

    syncUI();

    return {
      reset,
      zoomBy,
      getScale: () => (pz ? pz.getTransform().scale : 1),
      isPinching: () => pinching
    };
  }

  return { shuffle, generatePlacements, spawnSparkles, createZoomController };
})();
