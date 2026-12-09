// transformação da laranja Hibrido

function iniciarVideoCenario5(vid) {
  if (!vid || !vid.elt) return;
  vid.elt.muted = true;
  vid.noLoop();
  vid.time(0);
  tocarVideoSeguro(vid);
}

function desenharVideoComGlitch(vid, cx, cy, w, h) {
  if (!vid || !vid.elt || vid.elt.readyState < 2) return;

  const srcW = vid.width || vid.elt.videoWidth || 16;
  const srcH = vid.height || vid.elt.videoHeight || 9;

  const picoGlitch = random() < 0.10;
  const numFatias = picoGlitch ? floor(random(6, 14)) : floor(random(2, 6));
  const deslocMax = picoGlitch ? w * 0.12 : w * 0.035;

  const tremorBase = picoGlitch ? random(-deslocMax * 0.30, deslocMax * 0.30) : 0;
  image(vid, cx + tremorBase, cy, w, h);

  for (let i = 0; i < numFatias; i++) {
    const t0 = random(0, 0.92);
    const t1 = min(1, t0 + random(0.02, 0.09));

    const sy = floor(t0 * srcH);
    const sh = max(1, floor((t1 - t0) * srcH));

    const offsetX = random(-deslocMax, deslocMax);
    const offsetY = picoGlitch ? random(-6, 6) : random(-2, 2);

    const destH = (sh / srcH) * h;
    const destTopY = cy - h / 2 + (sy / srcH) * h + offsetY;
    const destCenterY = destTopY + destH / 2;

    image(vid, cx + offsetX, destCenterY, w, destH, 0, sy, srcW, sh);
  }
}

function cenario_5() {
  // vídeo
  if (!video_transformacao_cenario5_iniciado && video_transformacao_cenario5) {
    video_transformacao_cenario5_iniciado = true;
    iniciarVideoCenario5(video_transformacao_cenario5);

    if (animacao_promt_cenario5) {
      iniciarVideoCenario5(animacao_promt_cenario5);
    }

    video_transformacao_cenario5.onended(() => {
      video_transformacao_cenario5_iniciado = false;
      cenario_num = 9;
    });
  }

  // cor do fundo
  push();
    aplicarOrtho2D();
    noStroke();
    translate(0, 0, -1);
    fill(255);
    rect(-width / 2, -height / 2, width, height);
  pop();

  // video laranja deformada (com glitch)
  if (video_transformacao_cenario5) {
    const vidW = video_transformacao_cenario5.width || 16;
    const vidH = video_transformacao_cenario5.height || 9;
    const hVid = height * 0.6;
    const wVid = hVid * (vidW / vidH);

    push();
      aplicarOrtho2D();
      scale(1, -1, 1);
      imageMode(CENTER);
      desenharVideoComGlitch(video_transformacao_cenario5, 50, -height * 0.13, wVid, hVid);
    pop();
  }

  // animação da promt (inalterada)
  if (animacao_promt_cenario5) {
    const promptW = animacao_promt_cenario5.width || 16;
    const promptH = animacao_promt_cenario5.height || 9;
    const proporcao = promptW / promptH;

    const margem_base = 70;
    const margemLateral = max(20, width * 0.06);
    const larguraMax = min(width - margemLateral * 2, 1200);

    let hPrompt = constrain(height * 0.22, 52, 220);
    let wPrompt = hPrompt * proporcao;

    if (wPrompt > larguraMax) {
      wPrompt = larguraMax;
      hPrompt = wPrompt / proporcao;
    }

    const yPrompt = height / 2 - margem_base - hPrompt / 2;

    push();
      aplicarOrtho2D();
      scale(1, -1, 1);
      imageMode(CENTER);
      image(animacao_promt_cenario5, 0, yPrompt, wPrompt, hPrompt);
    pop();
  }
}