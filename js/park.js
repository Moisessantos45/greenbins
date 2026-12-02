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

    let scale = 1;
    let tx = 0;
    let ty = 0;

    const pointers = new Map();
    let panPointerId = null;
    let panLastX = 0;
    let panLastY = 0;
    let pinchLastDist = 0;
    let pinchLastMidX = 0;
    let pinchLastMidY = 0;

    function clamp(val, min, max) {
      return Math.min(max, Math.max(min, val));
    }

    function apply(animate) {
      const rect = stage.getBoundingClientRect();
      scale = clamp(scale, MIN_SCALE, MAX_SCALE);
      const minTx = Math.min(0, rect.width * (1 - scale));
      const minTy = Math.min(0, rect.height * (1 - scale));
      tx = clamp(tx, minTx, 0);
      ty = clamp(ty, minTy, 0);

      if (scale <= 1.001) {
        scale = 1;
        tx = 0;
        ty = 0;
      }

      world.classList.toggle('is-animating', Boolean(animate));
      world.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      stage.classList.toggle('is-zoomed', scale > 1.01);

      if (zoomResetBtn) {
        zoomResetBtn.textContent = `${Math.round(scale * 100)}%`;
      }
      if (zoomOutBtn) {
        zoomOutBtn.disabled = scale <= MIN_SCALE + 0.01;
      }
      if (zoomInBtn) {
        zoomInBtn.disabled = scale >= MAX_SCALE - 0.01;
      }
    }

    function zoomAt(nextScale, clientX, clientY, animate) {
      const rect = stage.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const wx = (px - tx) / scale;
      const wy = (py - ty) / scale;
      const clamped = clamp(nextScale, MIN_SCALE, MAX_SCALE);
      tx = px - wx * clamped;
      ty = py - wy * clamped;
      scale = clamped;
      apply(animate);
    }

    function zoomBy(delta, animate) {
      const rect = stage.getBoundingClientRect();
      zoomAt(scale + delta, rect.left + rect.width / 2, rect.top + rect.height / 2, animate);
    }

    function reset(animate) {
      scale = 1;
      tx = 0;
      ty = 0;
      apply(animate);
    }

    function getPairMetrics() {
      const list = Array.from(pointers.values());
      const a = list[0];
      const b = list[1];
      return {
        dist: Math.hypot(b.x - a.x, b.y - a.y),
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2
      };
    }

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.zoom-controls') || e.target.closest('.feedback-pill')) return;

      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 2) {
        panPointerId = null;
        stage.classList.remove('is-panning');
        if (onPinchStart) {
          onPinchStart();
        }
        const pair = getPairMetrics();
        pinchLastDist = pair.dist;
        pinchLastMidX = pair.midX;
        pinchLastMidY = pair.midY;
        return;
      }

      if (pointers.size === 1 && scale > 1.01 && !e.target.closest('.trash-item')) {
        panPointerId = e.pointerId;
        panLastX = e.clientX;
        panLastY = e.clientY;
        stage.classList.add('is-panning');
        try {
          stage.setPointerCapture(e.pointerId);
        } catch (_) {
        }
      }
    });

    stage.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size >= 2) {
        const pair = getPairMetrics();
        if (pinchLastDist > 4) {
          const factor = pair.dist / pinchLastDist;
          tx += pair.midX - pinchLastMidX;
          ty += pair.midY - pinchLastMidY;
          zoomAt(scale * factor, pair.midX, pair.midY, false);
        }
        pinchLastDist = pair.dist;
        pinchLastMidX = pair.midX;
        pinchLastMidY = pair.midY;
        return;
      }

      if (panPointerId === e.pointerId && scale > 1.01) {
        tx += e.clientX - panLastX;
        ty += e.clientY - panLastY;
        panLastX = e.clientX;
        panLastY = e.clientY;
        apply(false);
      }
    });

    function endPointer(e) {
      pointers.delete(e.pointerId);
      if (panPointerId === e.pointerId) {
        panPointerId = null;
        stage.classList.remove('is-panning');
        if (stage.hasPointerCapture && stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      }
      if (pointers.size < 2) {
        pinchLastDist = 0;
      }
    }

    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);

    stage.addEventListener(
      'wheel',
      (e) => {
        if (e.target.closest('.zoom-controls')) return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        zoomAt(scale * factor, e.clientX, e.clientY, false);
      },
      { passive: false }
    );

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => zoomBy(STEP, true));
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => zoomBy(-STEP, true));
    }
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', () => reset(true));
    }

    window.addEventListener('resize', () => apply(false));
    apply(false);

    return {
      reset,
      zoomBy,
      getScale: () => scale,
      isPinching: () => pointers.size >= 2
    };
  }

  return { shuffle, generatePlacements, spawnSparkles, createZoomController };
})();
