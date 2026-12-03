


let largura_marcador_ar = 105;
let altura_marcador_ar = 148;
let cenario_num = 1;

let video_stopmotion_cenario2;
let stopmotion_cenario2_iniciado = false;

let video_transformacao_cenario4;
let transformacao_cenario4_iniciado = false;

let video_transformacao_cenario7;
let transformacao_cenario7_iniciado = false;


async function setup() 
{
  createCanvas (windowWidth, windowHeight, WEBGL);
  setAttributes("alpha", true);


  // CENARIO 1
  try 
  {
    modelo_cenario_1 = await loadModel("assets/cenario_1/modelo_cenario_1.obj", true);
  }
  catch (err) 
  {
    console.log("Erro ao carregar o modelo_cenario_1");
  }
  modelo_cenario_1.computeNormals();
  
  try 
  {
    textura_cenario_1 = await loadImage("assets/cenario_1/textura_modelo_cenario_1.jpg");
  }
  catch (err) 
  {
    console.log("Erro ao carregar a textura_modelo_cenario_1");
  }

  try 
  {
    btn_textura_video_cenario_1 = await createVideo("assets/cenario_1/textura_btn_cenario.mp4");
  }
  catch (err) 
  {
    console.log("Erro ao carregar a btn_textura_video_cenario_1");
  }
  btn_textura_video_cenario_1.hide();
  //btn_textura_video_cenario_1.loop();
  btn_textura_video_cenario_1.play();

    try {
    fonte = await loadFont("assets/outros/NectoMono-Regular.otf");
  } catch (err) {
    console.error("Erro ao carregar a fonte NectoMono", err);
  }

  // CENARIO 2
  video_stopmotion_cenario2 = createVideo("assets/cenario_2/Stopmotion.mp4");
  video_stopmotion_cenario2.hide();
  video_stopmotion_cenario2.volume(0);

  // CENARIO 3

  // CENARIO 4
  video_transformacao_cenario4 = createVideo("assets/cenario_4/trans_laranja_deformada_cenario_4.mp4");
  video_transformacao_cenario4.elt.muted = true;
  video_transformacao_cenario4.hide();
  video_transformacao_cenario4.volume(0);
  

  // CENARIO 5

  // CENARIO 6

  // CENARIO 7

  video_transformacao_cenario7 = createVideo("assets/cenario_7/laranja_deformada_cenario_7.mp4");
  video_transformacao_cenario7.hide();
  video_transformacao_cenario7.volume(0);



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
    /*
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
*/
}



function windowResized() 
{
  resizeCanvas(windowWidth, windowHeight);
}



  function mouseReleased() 
  {
    if (cenario_num === 3) {
      if (
        mouseX >= width/2 + x1 &&
        mouseX <= width/2 + x1 +w1 &&
        mouseY >= height/2 - (y1 + h1) &&
        mouseY <= height/2 - y1
      ) {
        cenario_num = 4;
      } else if (
        mouseX >= width/2 + x2 &&
        mouseX <= width/2 + x2 +w2 &&
        mouseY >= height/2 -(y2 + h2) &&
        mouseY <= height/2 - y2
      ) { 
        cenario_num = 5;
      } else if (
        mouseX >= width/2 + x3 &&
        mouseX <= width/2 + x3 +w3 &&
        mouseY >= height/2 - (y3 + h3) &&
        mouseY <= height/2 - y3
      ) {
        cenario_num = 6;
      }
    } 

    else if (cenario_num === 7) 
      {
        if (
          mouseX >= width/2 + x4 &&
          mouseX <= width/2 + x4 +w4 &&
          mouseY >= height/2 - (y4 + h4) &&
          mouseY <= height / 2 - y4
      ) {
      if (video_transformacao_cenario7)
        {
          video_transformacao_cenario7.pause();
        }
        transformacao_cenario7_iniciado = false;
        cenario_num = 3;
    }
  }
}