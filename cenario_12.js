
// REVRSE da transformação da laranja - ivertido

function iniciarVideoCenario12(vid) {
  if (!vid || !vid.elt) return;
  vid.elt.muted = true;
  vid.noLoop();
  vid.time(0);
  tocarVideoSeguro(vid);
}

function aplicarOrtho2D() {
  resetMatrix();
  ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
}

function cenario_12() {
  // vídeo
  if (!video_transformacao_cenario12_iniciado && video_transformacao_cenario12) {
    video_transformacao_cenario12_iniciado = true;
    iniciarVideoCenario12(video_transformacao_cenario12);

    if (animacao_promt_cenario12) {
      iniciarVideoCenario12(animacao_promt_cenario12);
    }

    video_transformacao_cenario12.onended(() => {
      video_transformacao_cenario12_iniciado = false;
      cenario_num = 3;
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
  if (video_transformacao_cenario12) {
    const vidW = video_transformacao_cenario12.width || 16;
    const vidH = video_transformacao_cenario12.height || 9;
    const hVid = height * 0.6;
    const wVid = hVid * (vidW / vidH);

    push();
      aplicarOrtho2D();
      scale(1, -1, 1);
      imageMode(CENTER);
      image(video_transformacao_cenario12, 50, -height * 0.13, wVid, hVid);
    pop();
  }

  // animação da promt
  if (animacao_promt_cenario12) {
    const promptW = animacao_promt_cenario12.width || 16;
    const promptH = animacao_promt_cenario12.height || 9;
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
      image(animacao_promt_cenario12, 0, yPrompt, wPrompt, hPrompt);
    pop();
  } 
}