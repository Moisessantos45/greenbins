const ParkScene = (() => {
  const PARK_SPOTS = [
    { x: 8, y: 24 },
    { x: 16, y: 18 },
    { x: 25, y: 26 },
    { x: 35, y: 19 },
    { x: 46, y: 22 },
    { x: 57, y: 18 },
    { x: 68, y: 24 },
    { x: 79, y: 19 },
    { x: 90, y: 25 },
    { x: 11, y: 42 },
    { x: 21, y: 39 },
    { x: 32, y: 45 },
    { x: 43, y: 38 },
    { x: 53, y: 44 },
    { x: 64, y: 39 },
    { x: 75, y: 46 },
    { x: 86, y: 40 },
    { x: 93, y: 48 },
    { x: 7, y: 63 },
    { x: 17, y: 58 },
    { x: 28, y: 65 },
    { x: 39, y: 59 },
    { x: 50, y: 64 },
    { x: 61, y: 57 },
    { x: 72, y: 66 },
    { x: 83, y: 60 },
    { x: 92, y: 67 },
    { x: 12, y: 80 },
    { x: 24, y: 83 },
    { x: 36, y: 78 },
    { x: 48, y: 84 },
    { x: 60, y: 79 },
    { x: 71, y: 83 },
    { x: 84, y: 80 }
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
    const spots = shuffle(PARK_SPOTS).slice(0, count);
    return spots.map((spot) => {
      const jitterX = (Math.random() - 0.5) * 4.4;
      const jitterY = (Math.random() - 0.5) * 4.8;
      const x = Math.min(93, Math.max(6, spot.x + jitterX));
      const y = Math.min(86, Math.max(17, spot.y + jitterY));
      const rot = Math.round((Math.random() - 0.5) * 46);
      const scale = +(0.92 + Math.random() * 0.16).toFixed(2);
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

  return { shuffle, generatePlacements, spawnSparkles };
})();
