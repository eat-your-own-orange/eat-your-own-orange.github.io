
// laranja point + 3 caixas a dizer 'Deformado...' dentro 

let w1, h1, x1, y1; // caixa 'deformada'
let w2, h2, x2, y2; // caixa 'hibrida'
let w3, h3, x3, y3; // caixa 'invertido'



function cenario_3() 
{
  push();
    resetMatrix();
    ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
    noStroke();

    if (fonte) textFont (fonte);
      textSize(24);
      textAlign(CENTER, CENTER);

    // caixa 'deformada'
    w1 = windowWidth - 15;
    h1 = 50;
    x1 = -w1 / 2;
    let margem_1 = 140;
    y1 = windowHeight / 2 - margem_1 - h1;
        
    fill(150);
    rect(x1, y1, w1, h1);
    push ();
      scale (1,-1,1);
      fill(255);
      text("Laranja Deformada", x1 + w1 / 2, -(y1 + h1 / 2));
    pop();

    // caixa 'hibrida'
    w2 = windowWidth - 15;
    h2 = 50;
    x2 = -w2 / 2;
    let margem_2 = 240;
    y2 = windowHeight / 2 - margem_2 - h2;

    fill(150);
    rect(x2, y2, w2, h2);
    push ();
      scale (1,-1,1);
      fill(255);
      text("Laranja Hibrida", x2 + w2 / 2, -(y2 + h2 / 2));
    pop();

    // caixa 'invertido'
    w3 = windowWidth - 15;
    h3 = 50;
    x3 = -w3 / 2;
    let margem_3 = 340;
    y3 = windowHeight / 2 - margem_3 - h3;

    fill(150);
    rect(x3, y3, w3, h3);
    push ();
      scale (1,-1,1);
      fill(255);
      text("Laranja Invertido", x3 + w3 / 2, -(y3 + h3 / 2));
    pop();
  pop();
}

