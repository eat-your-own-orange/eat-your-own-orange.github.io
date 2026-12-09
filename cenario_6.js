// transformação da laranja deformada

function iniciarVideoCenario6(vid) {
  if (!vid || !vid.elt) return;
  vid.elt.muted = true;
  vid.noLoop();
  vid.time(0);
  tocarVideoSeguro(vid);
}

function cenario_6() {
  // vídeo
  if (!video_transformacao_cenario6_iniciado && video_transformacao_cenario6) {
    video_transformacao_cenario6_iniciado = true;
    iniciarVideoCenario6(video_transformacao_cenario6);

    if (animacao_promt_cenario6) {
      iniciarVideoCenario6(animacao_promt_cenario6);
    }

    video_transformacao_cenario6.onended(() => {
      video_transformacao_cenario6_iniciado = false;
      cenario_num = 11;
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

  // video laranja deformada
  if (video_transformacao_cenario6) {
    
    const vidW = video_transformacao_cenario6.width || 16;
    const vidH = video_transformacao_cenario6.height || 9;
    const hVid = height * 0.6;
    const wVid = hVid * (vidW / vidH);

    push();
      aplicarOrtho2D();
      scale(1, -1, 1);
      imageMode(CENTER);
      image(video_transformacao_cenario6, 50, -height * 0.13, wVid, hVid);
    pop();
  }

// animação da promt
  if (animacao_promt_cenario6) {
    const promptW = animacao_promt_cenario6.width || 16;
    const promptH = animacao_promt_cenario6.height || 9;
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
      image(animacao_promt_cenario6, 0, yPrompt, wPrompt, hPrompt);
    pop();
  }
}