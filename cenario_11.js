
// laranja ivertido point


function cenario_11() {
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
  if (!video_transformacao_cenario11_iniciado && video_transformacao_cenario11) {
    video_transformacao_cenario11_iniciado = true;
    video_transformacao_cenario11.loop();
    tocarVideoSeguro(video_transformacao_cenario11);
  }

  push();
  resetMatrix();
  ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
  noStroke();

  if (
    video_transformacao_cenario11 &&
    video_transformacao_cenario11.elt &&
    video_transformacao_cenario11.elt.readyState >= 2
  ) {
    push();
    scale(-1, -1, 1);
    imageMode(CENTER);
    let hVid = height * 0.6;
    let wVid =
      (hVid * (video_transformacao_cenario11.width || 16)) /
      (video_transformacao_cenario11.height || 9);
    image(video_transformacao_cenario11, 40, -height * 0.13, wVid, hVid);
    pop();
  }

  const margem_base = 70;
  w1 = min(width - 80, 600);
  h1 = 100; 
  x1 = -w1 / 2;
  y1 = -height / 2 + margem_base;
  fill(150);
  rect(x1, y1, w1, h1);

  let margem_interna_11 = 10;
  wIcone = min(32, h1 - margem_interna_11 * 2);
  hIcone = wIcone;
  xIcone = x1 + w1 - wIcone - margem_interna_11;
  yIcone = y1 + margem_interna_11;
  let centro_y_11 = -(y1 + h1 / 2);
  let yCentroWebGL = -centro_y_11;
  yIcone = yCentroWebGL - hIcone / 2; 

  const espacoTexto = 12;
  const textoX = x1 + margem_interna_11;
  const textoY = -(y1 + h1) + margem_interna_11 / 2;
  const larguraTexto = max(60, xIcone - espacoTexto - textoX);
  const alturaTexto = h1 - margem_interna_11;

  push();
  scale(1, -1, 1);
  if (fonte) textFont(fonte);
  textSize(13);
  textAlign(CENTER, CENTER);
  fill(255);
  text(
    "An inverted orange, in the peel area the orange buds appear and vice versa. He makes a cut in half, showing both parts so you can see the peel coming out of the orange. the outside only shows orange segments. Makes the image as naturalistic as possible with natural lights.",
    textoX,
    textoY,
    larguraTexto,
    alturaTexto
  );

  if (icon_voltar_cenario_11) {
    imageMode(CENTER);
    image(
      icon_voltar_cenario_11,
      xIcone + wIcone / 2,
      centro_y_11,
      wIcone,
      hIcone
    );
  }
  pop();
}