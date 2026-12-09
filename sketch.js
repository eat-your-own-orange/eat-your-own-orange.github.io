
//sketch
let fonte;

let largura_marcador_ar = 105;
let altura_marcador_ar = 148;
let cenario_num = 1;

let video_stopmotion_cenario2;
let stopmotion_cenario2_iniciado = false;

let laranja_normal_cenario3;
let laranja_normal_cenario3_iniciado = false;

let video_transformacao_cenario4;
let video_transformacao_cenario4_iniciado = false;
let animacao_promt_cenario4;
let animacao_promt_cenario4_iniciado = false;

let video_transformacao_cenario5;
let video_transformacao_cenario5_iniciado = false;
let animacao_promt_cenario5;
let animacao_promt_cenario5_iniciado = false;

let video_transformacao_cenario6;
let video_transformacao_cenario6_iniciado = false;
let animacao_promt_cenario6;
let animacao_promt_cenario6_iniciado = false;

let video_transformacao_cenario7;
let video_transformacao_cenario7_iniciado = false;
let icon_voltar_cenario_7;

let video_transformacao_cenario8;
let video_transformacao_cenario8_iniciado = false;
let animacao_promt_cenario8;
let animacao_promt_cenario8_iniciado = false;

let video_transformacao_cenario9;
let video_transformacao_cenario9_iniciado = false;
let icon_voltar_cenario_9;

let video_transformacao_cenario10;
let video_transformacao_cenario10_iniciado = false;
let animacao_promt_cenario10;
let animacao_promt_cenario10_iniciado = false;

let video_transformacao_cenario11;
let video_transformacao_cenario11_iniciado = false;
let icon_voltar_cenario_11;

let video_transformacao_cenario12;
let video_transformacao_cenario12_iniciado = false;
let animacao_promt_cenario12;
let animacao_promt_cenario12_iniciado = false;

let wIcone, hIcone, xIcone, yIcone;


//Os videos irem de boas
function preparaVideo(vid, { loop = false, volume = 0 } = {}) {
  if (!vid || !vid.elt) return;
  vid.elt.muted = true;
  vid.elt.playsInline = true;
  vid.elt.setAttribute("playsinline", "");
  vid.elt.setAttribute("webkit-playsinline", "");
  vid.volume(volume);
  vid.hide();
  if (loop) {
    vid.loop();
  } else {
    vid.noLoop();
  }
}

function tocarVideoSeguro(vid) {
  if (!vid || !vid.elt) return;
  vid.elt.muted = true;
  vid.elt.playsInline = true;

  // Evita chamar play() se já estiver a reproduzir
  if (!vid.elt.paused) return;

  const p = vid.play();
  if (p && typeof p.catch === "function") {
    p.catch((err) => {
      if (err.name !== "AbortError") {
        console.warn("Erro ao reproduzir vídeo:", err);
      }
    });
  }
}

function aplicarOrtho2D() {
  resetMatrix();
  ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
}

async function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  setAttributes("alpha", true);

  // CENARIO 1
  try {
    modelo_cenario_1 = await loadModel("assets/cenario_1/modelo_cenario_1.obj", true);
    if (modelo_cenario_1) {
      modelo_cenario_1.computeNormals();
    }
  } catch (err) {
    console.log("Erro ao carregar o modelo_cenario_1", err);
  }

  try {
    textura_cenario_1 = await loadImage("assets/cenario_1/textura_modelo_cenario_1.jpg");
  } catch (err) {
    console.log("Erro ao carregar a textura_modelo_cenario_1", err);
  }

  try {
    btn_textura_video_cenario_1 = await createVideo("assets/cenario_1/textura_btn_cenario.mp4");
    preparaVideo(btn_textura_video_cenario_1, { loop: true, volume: 0 });
    tocarVideoSeguro(btn_textura_video_cenario_1);
  } catch (err) {
    console.log("Erro ao carregar a btn_textura_video_cenario_1", err);
  }

  try {
    fonte = await loadFont("assets/outros/NectoMono-Regular.otf");
  } catch (err) {
    console.error("Erro ao carregar a fonte NectoMono", err);
  }

  // CENARIO 2
  video_stopmotion_cenario2 = createVideo("assets/cenario_2/video_stopmotion_cenario_2.mp4");
  preparaVideo(video_stopmotion_cenario2, { loop: false, volume: 0 });

  // CENARIO 3
  try {
    laranja_normal_cenario3 = createVideo("assets/cenario_3/laranja_normal_cenario_3.mp4");
    preparaVideo(laranja_normal_cenario3, { loop: true, volume: 0 });
  } catch (err) {
    console.log("Erro ao carregar o laranja_normal_cenario_3", err);
  }

  // CENARIO 4
  video_transformacao_cenario4 = createVideo("assets/cenario_4/trans_laranja_deformada_cenario_4.mp4");
  preparaVideo(video_transformacao_cenario4, { loop: false, volume: 0 });

  animacao_promt_cenario4 = createVideo("assets/cenario_4/animacao_promt_cenario_4.mp4");
  preparaVideo(animacao_promt_cenario4, { loop: false, volume: 0 });

  // CENARIO 5
  video_transformacao_cenario5 = createVideo("assets/cenario_5/trans_laranja_hibrido_cenario_5.mp4");
  preparaVideo(video_transformacao_cenario5, { loop: false, volume: 0 });

  animacao_promt_cenario5 = createVideo("assets/cenario_5/animacao_promt_cenario_5.mp4");
  preparaVideo(animacao_promt_cenario5, { loop: false, volume: 0 });

  // CENARIO 6
  video_transformacao_cenario6 = createVideo("assets/cenario_6/trans_laranja_invertida_cenario_6.mp4");
  preparaVideo(video_transformacao_cenario6, { loop: false, volume: 0 });

  animacao_promt_cenario6 = createVideo("assets/cenario_6/animacao_promt_cenario_6.mp4");
  preparaVideo(animacao_promt_cenario6, { loop: false, volume: 0 });

  // CENARIO 7
  video_transformacao_cenario7 = createVideo("assets/cenario_7/laranja_deformada_cenario_7.mp4");
  preparaVideo(video_transformacao_cenario7, { loop: true, volume: 0 });
  
  try {
    icon_voltar_cenario_7 = await loadImage("assets/cenario_7/icon_voltar_cenario_7.png");
  } catch (err) {
    console.log("Erro ao carregar o icon_voltar_cenario_7", err);
  }

  // CENARIO 9
  video_transformacao_cenario9 = createVideo("assets/cenario_9/laranja_hibrida_cenario_9.mp4");
  preparaVideo(video_transformacao_cenario9, { loop: true, volume: 0 });
  
  try {
    icon_voltar_cenario_9 = await loadImage("assets/cenario_9/icon_voltar_cenario_9.png");
  } catch (err) {
    console.log("Erro ao carregar o icon_voltar_cenario_9", err);
  }

  // CENARIO 11
  video_transformacao_cenario11 = createVideo("assets/cenario_11/laranja_invertida_cenario_11.mp4");
  preparaVideo(video_transformacao_cenario11, { loop: true, volume: 0 });
  
  try {
    icon_voltar_cenario_11 = await loadImage("assets/cenario_11/icon_voltar_cenario_11.png");
  } catch (err) {
    console.log("Erro ao carregar o icon_voltar_cenario_11", err);
  }

  // CENARIO 8
  video_transformacao_cenario8 = createVideo("assets/cenario_8/trans_laranja_deformada_cenario_8.mp4");
  preparaVideo(video_transformacao_cenario8, { loop: false, volume: 0 });

  animacao_promt_cenario8 = createVideo("assets/cenario_8/animacao_promt_cenario_8.mp4");
  preparaVideo(animacao_promt_cenario8, { loop: false, volume: 0 });


  // CENARIO 10
  video_transformacao_cenario10 = createVideo("assets/cenario_10/trans_laranja_deformada_cenario_10.mp4");
  preparaVideo(video_transformacao_cenario10, { loop: false, volume: 0 });
  
  animacao_promt_cenario10 = createVideo("assets/cenario_10/animacao_promt_cenario_10.mp4");
  preparaVideo(animacao_promt_cenario10, { loop: false, volume: 0 });

  // CENARIO 12
  video_transformacao_cenario12 = createVideo("assets/cenario_12/trans_laranja_invertida_cenario_12.mp4");
preparaVideo(video_transformacao_cenario12, { loop: false, volume: 0 });

  animacao_promt_cenario12 = createVideo("assets/cenario_12/animacao_promt_cenario_12.mp4");
  preparaVideo(animacao_promt_cenario12, { loop: false, volume: 0 });

  
  // CAMARA
  iniciarCamara();
}



function draw() 
{
  clear();
  if (!pronto) return;

  definirCamara();
  atualizarVisibilidadeCamara();

  // No cenário 1 mantém o comportamento AR normal com marcador
  if (cenario_num === 1) 
  {
    if (!matriz || !modelo_cenario_1) return;
    irParaMarcador();
  }

  // A partir do cenário 2, corre livremente sem depender do marcador
  gestorCenarios();
}

function atualizarVisibilidadeCamara() 
{
  const cam = document.getElementById("camara");
  if (!cam) return;

  if (cenario_num >= 2) 
  {
    cam.style.display = "none";
  } 
  else 
  {
    cam.style.display = "block";
  }
}


function gestorCenarios() 
{
  if (cenario_num === 1) 
  {
    cenario_1();
  }
  else
  if (cenario_num === 2) 
  {
    cenario_2();
  }
  else
  if (cenario_num === 3) 
  {
    cenario_3();
  }
   else
  if (cenario_num === 4) 
  {
    cenario_4();
  }
   else
  if (cenario_num === 5) 
  {
    cenario_5();
  }
   else
  if (cenario_num === 6) 
  {
    cenario_6();
  }
   else
  if (cenario_num === 7) 
  {
    cenario_7();
  }
    
     else
  if (cenario_num === 8) 
  {
    cenario_8();
  } 
     else
  if (cenario_num === 9) 
  {
    cenario_9();
  }
     else
  if (cenario_num === 10) 
  {
    cenario_10();
  }
     else
  if (cenario_num === 11) 
  {
    cenario_11();
  }
     else
  if (cenario_num === 12) 
  {
    cenario_12();
  }
}


function windowResized() 
{
  resizeCanvas(windowWidth, windowHeight);
}

function mouseReleased() {
  if (cenario_num === 3) {
    if (
      mouseX >= width / 2 + x1 &&
      mouseX <= width / 2 + x1 + w1 &&
      mouseY >= height / 2 - (y1 + h1) &&
      mouseY <= height / 2 - y1
    ) {
    if (laranja_normal_cenario3) laranja_normal_cenario3.pause();
      laranja_normal_cenario3_iniciado = false;
      cenario_num = 4;
    } else if (
      mouseX >= width / 2 + x2 &&
      mouseX <= width / 2 + x2 + w2 &&
      mouseY >= height / 2 - (y2 + h2) &&
      mouseY <= height / 2 - y2
    ) {
      cenario_num = 5;
    } else if (
      mouseX >= width / 2 + x3 &&
      mouseX <= width / 2 + x3 + w3 &&
      mouseY >= height / 2 - (y3 + h3) &&
      mouseY <= height / 2 - y3
    ) {
      cenario_num = 6;
    }
  } else if (cenario_num === 7) {
    if (
      mouseX >= width / 2 + xIcone &&
      mouseX <= width / 2 + xIcone + wIcone &&
      mouseY >= height / 2 - (yIcone + hIcone) &&
      mouseY <= height / 2 - yIcone
    ) {
      if (video_transformacao_cenario7) {
        video_transformacao_cenario7.pause();
      }
      video_transformacao_cenario7_iniciado = false;
      cenario_num = 8;
    } 
  } else if (cenario_num === 9) {
    if (
      mouseX >= width / 2 + xIcone &&
      mouseX <= width / 2 + xIcone + wIcone &&
      mouseY >= height / 2 - (yIcone + hIcone) &&
      mouseY <= height / 2 - yIcone
    ) {
      if (video_transformacao_cenario9) {
        video_transformacao_cenario9.pause();
      }
      video_transformacao_cenario9_iniciado = false;
      cenario_num = 10;
    } 
  } else if (cenario_num === 11) {
    if (
      mouseX >= width / 2 + xIcone &&
      mouseX <= width / 2 + xIcone + wIcone &&
      mouseY >= height / 2 - (yIcone + hIcone) &&
      mouseY <= height / 2 - yIcone
    ) {
      if (video_transformacao_cenario11) {
        video_transformacao_cenario11.pause();
      }
      video_transformacao_cenario11_iniciado = false;
      cenario_num = 12;
    } 
  } 
} 
