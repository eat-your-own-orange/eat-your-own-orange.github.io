// transformação da laranja deformada

function iniciarVideoCenario4(vid) {
  if (!vid || !vid.elt) return;
  vid.elt.muted = true;
  vid.elt.playsInline = true;
  vid.noLoop();
  vid.time(0);
  tocarVideoSeguro(vid);
}

function videoProntoParaDesenhar(vid) {
  if (!vid || !vid.elt) return false;
  return (
    vid.elt.readyState >= 2 &&
    vid.elt.videoWidth > 0 &&
    vid.elt.videoHeight > 0
  );
}

function cenario_4() {
  // vídeo
  if (!video_transformacao_cenario4_iniciado && video_transformacao_cenario4) {
    video_transformacao_cenario4_iniciado = true;
    iniciarVideoCenario4(video_transformacao_cenario4);

    if (animacao_promt_cenario4) {
      iniciarVideoCenario4(animacao_promt_cenario4);
    }

    video_transformacao_cenario4.onended(() => {
      video_transformacao_cenario4_iniciado = false;
      animacao_promt_cenario4_iniciado = false;
      cenario_num = 7;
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
  if (videoProntoParaDesenhar(video_transformacao_cenario4)) {
    const vidW = video_transformacao_cenario4.elt.videoWidth || 16;
    const vidH = video_transformacao_cenario4.elt.videoHeight || 9;
    const hVid = height * 0.6;
    const wVid = hVid * (vidW / vidH);

    push();
      aplicarOrtho2D();
      scale(1, -1, 1);
      imageMode(CENTER);
      image(video_transformacao_cenario4, 50, -height * 0.13, wVid, hVid);
    pop();
  }

  // animação da promt
  if (videoProntoParaDesenhar(animacao_promt_cenario4)) {
    const promptW = animacao_promt_cenario4.elt.videoWidth || 16;
    const promptH = animacao_promt_cenario4.elt.videoHeight || 9;
    const proporcao = promptW / promptH;

    const margem_base = 70;
    const margemLateral = max(20, width * 0.06);
    const larguraMax = min(width - margemLateral * 2, 200);

    let hPrompt = constrain(height * 0.22, 42, 220);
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
      image(animacao_promt_cenario4, 0, yPrompt, wPrompt, hPrompt);
    pop();
  }
}