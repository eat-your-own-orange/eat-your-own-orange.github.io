// laranja hibrida point


function cenario_9() {
  // cor do fundo
  push();
  resetMatrix();
  ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
  noStroke();
  translate(0, 0, -1);
  fill(255);
  rect(-width / 2, -height / 2, width, height);
  pop();

  // video
  if (!video_transformacao_cenario9_iniciado && video_transformacao_cenario9) {
    video_transformacao_cenario9_iniciado = true;
    video_transformacao_cenario9.loop();
    tocarVideoSeguro(video_transformacao_cenario9);
  }

  push();
  resetMatrix();
  ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
  noStroke();

  if (
    video_transformacao_cenario9 &&
    video_transformacao_cenario9.elt &&
    video_transformacao_cenario9.elt.readyState >= 2
  ) {
    push();
    scale(-1, -1, 1);
    imageMode(CENTER);
    let hVid = height * 0.6;
    let wVid =
      (hVid * (video_transformacao_cenario9.width || 16)) /
      (video_transformacao_cenario9.height || 9);
    image(video_transformacao_cenario9, 40, -height * 0.13, wVid, hVid);
    pop();
  }

// caixa com a prompt + icon a direita
  const margem_base = 70;
  w1 = min(width - 80, 600);
  h1 = 68;
  x1 = -w1 / 2;
  y1 = -height / 2 + margem_base;
  fill(150);
  rect(x1, y1, w1, h1);

  let margem_interna_9 = 10;
  wIcone = h1 - margem_interna_9 * 2;
  hIcone = wIcone;
  xIcone = x1 + w1 - wIcone - margem_interna_9;
  yIcone = y1 + margem_interna_9;
  let centro_y_9 = -(y1 + h1 / 2);

  // caixa do texto: começa na margem esquerda e vai até perto do ícone
  const espacoTexto = 12;
  const textoX = x1 + margem_interna_9;
  const textoY = -(y1 + h1) + margem_interna_9 / 2;
  const larguraTexto = max(60, xIcone - espacoTexto - textoX);
  const alturaTexto = h1 - margem_interna_9;

  push();
  scale(1, -1, 1);
  if (fonte) textFont(fonte);
  textSize(14);
  textAlign(CENTER, CENTER);
  fill(255);
  text(
    "Create an orange that combines with another fruit to become a hybrid; choose a fruit that is very different from an orange.",
    textoX,
    textoY,
    larguraTexto,
    alturaTexto
  );

  if (icon_voltar_cenario_9) {
    imageMode(CENTER);
    image(
      icon_voltar_cenario_9,
      xIcone + wIcone / 2,
      centro_y_9,
      wIcone,
      hIcone
    );
  }
  pop();
}