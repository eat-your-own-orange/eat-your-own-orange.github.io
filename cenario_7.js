// laranja defromada point

function cenario_7() {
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
  if (!video_transformacao_cenario7_iniciado && video_transformacao_cenario7) {
    video_transformacao_cenario7_iniciado = true;
    video_transformacao_cenario7.loop();
    tocarVideoSeguro(video_transformacao_cenario7);
  }

  push();
  resetMatrix();
  ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
  noStroke();

  if (
    video_transformacao_cenario7 &&
    video_transformacao_cenario7.elt &&
    video_transformacao_cenario7.elt.readyState >= 2
  ) {
    push();
    scale(-1, -1, 1);
    imageMode(CENTER);
    let hVid = height * 0.6;
    let wVid =
      (hVid * (video_transformacao_cenario7.width || 16)) /
      (video_transformacao_cenario7.height || 9);
    image(video_transformacao_cenario7, 40, -height * 0.13, wVid, hVid);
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

  let margem_interna_7 = 10;
  wIcone = h1 - margem_interna_7 * 2;
  hIcone = wIcone;
  xIcone = x1 + w1 - wIcone - margem_interna_7;
  yIcone = y1 + margem_interna_7;
  let centro_y_7 = -(y1 + h1 / 2);

  // caixa do texto: começa na margem esquerda e vai até perto do ícone
  const espacoTexto = 12;
  const textoX = x1 + margem_interna_7;
  const textoY = -(y1 + h1) + margem_interna_7 / 2;
  const larguraTexto = max(60, xIcone - espacoTexto - textoX);
  const alturaTexto = h1 - margem_interna_7;

  push();
  scale(1, -1, 1);
  if (fonte) textFont(fonte);
  textSize(14);
  textAlign(CENTER, CENTER);
  fill(255);
  text(
    "Deform an orange in a natural way",
    textoX,
    textoY,
    larguraTexto,
    alturaTexto
  );

  if (icon_voltar_cenario_7) {
    imageMode(CENTER);
    image(
      icon_voltar_cenario_7,
      xIcone + wIcone / 2,
      centro_y_7,
      wIcone,
      hIcone
    );
  }
  pop();
}
