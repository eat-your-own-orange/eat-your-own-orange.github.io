


const MARCADOR = "assets/targets.mind";
const LARGURA_MM = 105;   // largura da página impressa (A6 = 105 mm)

let camara;
let controlador;
let dimensoes_marcador;
let matriz = null;
let pronto = false;



function iniciarCamara()
{
  camara = createCapture({ audio: false, video: { facingMode: { ideal: "environment" } } });
  camara.id("camara");
  camara.elt.setAttribute("playsinline", "");
  camara.elt.setAttribute("autoplay", "");
  camara.elt.setAttribute("muted", "");
  camara.elt.muted = true;
  camara.elt.addEventListener("loadedmetadata", iniciarAR, { once: true });
}



async function iniciarAR()
{
  const imagemCamara = camara.elt;
  imagemCamara.setAttribute("width", imagemCamara.videoWidth);
  imagemCamara.setAttribute("height", imagemCamara.videoHeight);

  let espera = 0;
  while (!(window.MINDAR && window.MINDAR.IMAGE && window.MINDAR.IMAGE.Controller)) 
  {
    if (espera++ > 100) 
    {
      console.error("A biblioteca MindAR não carregou.");
      return;
    }
    await new Promise(r => setTimeout(r, 100));
  }

  controlador = new window.MINDAR.IMAGE.Controller
  ({
    inputWidth: imagemCamara.videoWidth,
    inputHeight: imagemCamara.videoHeight,
    maxTrack: 1,
    onUpdate: (dados) => 
    {
      if (dados.type !== "updateMatrix") return;
      matriz = dados.worldMatrix;
    }
  });

  try 
  {
    const { dimensions } = await controlador.addImageTargets(MARCADOR);
    dimensoes_marcador = dimensions[0];
  } 
  catch (erro) {
    console.error("Não foi possível carregar o " + MARCADOR + ".", erro);
    return;
  }

  await controlador.dummyRun(imagemCamara);
  controlador.processVideo(imagemCamara);
  pronto = true;
  console.log("MindAR pronto: aponte para a página.");
}



function definirCamara()
{
  const proj = controlador.getProjectionMatrix();
  const imagemCamara = camara.elt;
  const proporcaoCamara = imagemCamara.videoWidth / imagemCamara.videoHeight;
  const proporcaoEcra = width / height;
  const alturaCamaraNoEcra = proporcaoCamara > proporcaoEcra ? height : width / proporcaoCamara;
  const fovy = 2 * Math.atan((1 / proj[5]) * (height / alturaCamaraNoEcra));
  const near = proj[14] / (proj[10] - 1);
  const far = proj[14] / (proj[10] + 1);
  perspective(fovy, width / height, near, far);
  camera(0, 0, 0, 0, 0, -1, 0, 1, 0);
}



function irParaMarcador()
{
  scale(1, -1, 1);
  applyMatrix(...matriz);
  translate(dimensoes_marcador[0] / 2, dimensoes_marcador[1] / 2, 0);
  const s = dimensoes_marcador[0] / LARGURA_MM;
  scale(s, -s, s);
}


