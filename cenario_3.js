
// laranja point + 3 botões

let w1, h1, x1, y1; // caixa 'deformada'
let w2, h2, x2, y2; // caixa 'hibrida'
let w3, h3, x3, y3; // caixa 'invertido'

function cenario_3()
{

  // cor do fundo
  push();
    resetMatrix();
    ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
    noStroke();
    translate(0, 0, -1);
     fill(255);
     rect(-width / 2, -height / 2, width, height);
  pop();
  
//video
if (!laranja_normal_cenario3_iniciado && laranja_normal_cenario3) 
  {
    laranja_normal_cenario3_iniciado = true;
    laranja_normal_cenario3.elt.muted = true;
    laranja_normal_cenario3.loop();
    tocarVideoSeguro(laranja_normal_cenario3);
  }

  push();
    resetMatrix();
    ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
    noStroke();
  
    if (laranja_normal_cenario3)
    {
        push();
        scale (1,-1,1);
        imageMode(CENTER);
        let hVid = height * 0.6; //AUMENTO AQUII 
        let wVid = hVid * ((laranja_normal_cenario3.width || 16)) /
        (laranja_normal_cenario3. height || 9);
        image(laranja_normal_cenario3, 0, -height * 0.13, wVid, hVid);
      pop();
    }
    

    // caixas de texto
    const margem_lateral = max(20, width * 0.08);
    const largura_caixa = constrain(width * 0.72, 220, min(width - margem_lateral * 2, 460));
    const altura_caixa = constrain(height * 0.06, 40, 64);
    const espacamento = constrain(height * 0.08, 52, 85);
    const base_margem = height * 0.70;  

    const tamText = constrain(largura_caixa * 0.062, 14, 24);
    if (fonte) textFont(fonte);
    textSize(tamText);
    textAlign(CENTER, CENTER);

    // caixa 'deformada'
    w1 = largura_caixa;
    h1 = altura_caixa;
    x1 = -w1 / 2;
    let margem_1 = base_margem;
    y1 = height / 2 - margem_1 - h1;

    fill(150);
    rect(x1, y1, w1, h1);
    push ();
      scale (1,-1,1);
      fill(255);
      text("Deformed Orange", x1 + w1 / 2, -(y1 + h1 / 2));
    pop();

    // caixa 'hibrida'
    w2 = largura_caixa;
    h2 = altura_caixa;
    x2 = -w2 / 2;
    let margem_2 = base_margem + espacamento;
    y2 = height / 2 - margem_2 - h2;

    fill(150);
    rect(x2, y2, w2, h2);
    push ();
      scale (1,-1,1);
      fill(255);
      text("Hybrid Orange", x2 + w2 / 2, -(y2 + h2 / 2));
    pop();

    // caixa 'invertido'
    w3 = largura_caixa;
    h3 = altura_caixa
    x3 = -w3 / 2;
    let margem_3 = base_margem + espacamento *2;
    y3 = height / 2 - margem_3 - h3;

    fill(150);
    rect(x3, y3, w3, h3);
    push ();
      scale (1,-1,1);
      fill(255);
      text("Inverted Orange", x3 + w3 / 2, -(y3 + h3 / 2));
    pop();
  pop();
}

