const ResultCard = (() => {
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawTree(ctx, x, y, scale, foliageColor) {
    ctx.fillStyle = '#6B4E37';
    ctx.fillRect(x - 5 * scale, y, 10 * scale, 26 * scale);
    ctx.fillStyle = foliageColor;
    ctx.beginPath();
    ctx.arc(x, y - 8 * scale, 24 * scale, 0, Math.PI * 2);
    ctx.arc(x - 16 * scale, y + 2 * scale, 16 * scale, 0, Math.PI * 2);
    ctx.arc(x + 16 * scale, y + 2 * scale, 16 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCard(result) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#F5F3EB';
    ctx.fillRect(0, 0, 1200, 800);

    roundRect(ctx, 26, 26, 1148, 748, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#CFE0CC';
    ctx.stroke();

    ctx.save();
    roundRect(ctx, 44, 44, 1112, 236, 20);
    ctx.clip();

    const bannerGrad = ctx.createLinearGradient(0, 44, 1156, 280);
    bannerGrad.addColorStop(0, '#174A24');
    bannerGrad.addColorStop(0.55, '#1F6330');
    bannerGrad.addColorStop(1, '#0B6E60');
    ctx.fillStyle = bannerGrad;
    ctx.fillRect(44, 44, 1112, 236);

    ctx.fillStyle = 'rgba(255, 224, 130, 0.16)';
    ctx.beginPath();
    ctx.arc(1030, 110, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 230, 150, 0.32)';
    ctx.beginPath();
    ctx.arc(1030, 110, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2B7A3E';
    ctx.beginPath();
    ctx.moveTo(44, 280);
    ctx.quadraticCurveTo(320, 196, 620, 246);
    ctx.quadraticCurveTo(910, 286, 1156, 206);
    ctx.lineTo(1156, 280);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#3A8F4E';
    ctx.beginPath();
    ctx.moveTo(44, 280);
    ctx.quadraticCurveTo(260, 238, 560, 264);
    ctx.quadraticCurveTo(880, 290, 1156, 244);
    ctx.lineTo(1156, 280);
    ctx.closePath();
    ctx.fill();

    drawTree(ctx, 112, 224, 1.05, '#256B34');
    drawTree(ctx, 186, 236, 0.78, '#308043');
    drawTree(ctx, 1020, 226, 0.95, '#1A5E4B');
    drawTree(ctx, 1094, 236, 0.74, '#24755E');

    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    roundRect(ctx, 84, 76, 360, 34, 17);
    ctx.fill();
    ctx.fillStyle = '#E6F7EA';
    ctx.font = '700 14px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('THE PLANET PROTECTORS  •  3R PARK CHALLENGE', 104, 98);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px "Outfit", sans-serif';
    ctx.fillText(result.playerName, 84, 162);

    ctx.fillStyle = '#D2F2DC';
    ctx.font = '500 20px "DM Sans", sans-serif';
    ctx.fillText(`Completed the Campus Park Cleanup  •  Rank: ${result.rank}`, 84, 198);

    ctx.restore();

    roundRect(ctx, 868, 128, 250, 96, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.stroke();
    ctx.fillStyle = '#D9F3E0';
    ctx.font = '700 13px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FINAL SCORE', 993, 158);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 40px "Outfit", sans-serif';
    ctx.fillText(String(result.score), 993, 204);

    const stats = [
      { label: 'TIME TAKEN', value: result.timeFormatted, sub: `+${result.speedBonus} speed pts`, accent: '#0B6E60', bg: '#EDF7F5' },
      { label: 'CORRECT', value: `${result.correct}`, sub: `out of ${result.totalItems} items`, accent: '#1E6B31', bg: '#EEF7F0' },
      { label: 'MISTAKES', value: `${result.mistakes}`, sub: 'wrong bin drops', accent: '#B54736', bg: '#FDF0EE' },
      { label: 'ACCURACY', value: `${result.accuracy}%`, sub: `Best streak: ${result.bestStreak}`, accent: '#8E6114', bg: '#FBF6E8' }
    ];

    const startX = 68;
    const cardW = 248;
    const gap = 24;
    const cardY = 318;

    stats.forEach((s, i) => {
      const x = startX + i * (cardW + gap);
      roundRect(ctx, x, cardY, cardW, 174, 18);
      ctx.fillStyle = s.bg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#E0E8DE';
      ctx.stroke();

      roundRect(ctx, x + 22, cardY + 22, 42, 6, 3);
      ctx.fillStyle = s.accent;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#536258';
      ctx.font = '700 14px "DM Sans", sans-serif';
      ctx.fillText(s.label, x + 22, cardY + 56);

      ctx.fillStyle = s.accent;
      ctx.font = '800 46px "Outfit", sans-serif';
      ctx.fillText(s.value, x + 22, cardY + 114);

      ctx.fillStyle = '#68776D';
      ctx.font = '500 15px "DM Sans", sans-serif';
      ctx.fillText(s.sub, x + 22, cardY + 148);
    });

    roundRect(ctx, 68, 524, 1064, 146, 18);
    ctx.fillStyle = '#F8FAF7';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#DCE6DA';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1E4628';
    ctx.font = '700 18px "Outfit", sans-serif';
    ctx.fillText('3R Sorting Breakdown', 98, 564);

    const pills = [
      { label: 'RECYCLE', count: result.binCounts.recycle, color: '#0B6E60', bg: '#DFF2EE' },
      { label: 'REUSE', count: result.binCounts.reuse, color: '#1E6B31', bg: '#E1F3E4' },
      { label: 'REDUCE', count: result.binCounts.reduce, color: '#B54736', bg: '#FBE5E1' }
    ];

    pills.forEach((pill, i) => {
      const px = 98 + i * 336;
      const py = 584;
      roundRect(ctx, px, py, 316, 58, 14);
      ctx.fillStyle = pill.bg;
      ctx.fill();

      ctx.fillStyle = pill.color;
      ctx.font = '800 16px "Outfit", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(pill.label, px + 22, py + 35);

      ctx.textAlign = 'right';
      ctx.font = '800 22px "Outfit", sans-serif';
      ctx.fillText(`${pill.count} items`, px + 294, py + 37);
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = '#4B5C51';
    ctx.font = '600 16px "DM Sans", sans-serif';
    ctx.fillText('Protect Our Campus, Protect Our Future!', 68, 728);

    const dateLabel = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    ctx.textAlign = 'right';
    ctx.fillStyle = '#738277';
    ctx.font = '500 15px "DM Sans", sans-serif';
    ctx.fillText(`Completed on ${dateLabel}`, 1132, 728);

    return canvas;
  }

  function download(result) {
    const canvas = drawCard(result);
    const safeName = (result.playerName || 'player')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'player';
    const link = document.createElement('a');
    link.download = `planet-protectors-${safeName}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return { download };
})();
