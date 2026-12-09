// reverse transformação da laranja deformada

function iniciarVideoCenario8(vid) {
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

function cenario_8() {
  // vídeo
  if (!video_transformacao_cenario8_iniciado && video_transformacao_cenario8) {
    video_transformacao_cenario8_iniciado = true;
    iniciarVideoCenario8(video_transformacao_cenario8);

    if (animacao_promt_cenario8) {
      iniciarVideoCenario8(animacao_promt_cenario8);
    }

    video_transformacao_cenario8.onended(() => {
      video_transformacao_cenario8_iniciado = false;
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
  if (video_transformacao_cenario8) {
    const vidW = video_transformacao_cenario8.width || 16;
    const vidH = video_transformacao_cenario8.height || 9;
    const hVid = height * 0.6;
    const wVid = hVid * (vidW / vidH);

    push();
      aplicarOrtho2D();
      scale(1, -1, 1);
      imageMode(CENTER);
      image(video_transformacao_cenario8, 50, -height * 0.13, wVid, hVid);
    pop();
  }

  // animação da promt
  if (animacao_promt_cenario8) {
    const promptW = animacao_promt_cenario8.width || 16;
    const promptH = animacao_promt_cenario8.height || 9;
    const proporcao = promptW / promptH;

    const margem_base = 70;
    const margemLateral = max(20, width * 0.06); 
    const larguraMax = min(width - margemLateral * 2, 200);
    

    let hPrompt = constrain(height * 0.12, 42, 120);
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
      image(animacao_promt_cenario8, 0, yPrompt, wPrompt, hPrompt);
    pop();
  } 
}