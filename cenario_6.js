
// transformação da laranja invertido 

function cenario_6() 
{
  push();
    resetMatrix();
    ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);

    let w = min(windowWidth - 40, 320);
    let h = 140;
    let x = -w / 2;
    let y = -h / 2;

    stroke(255);
    strokeWeight(4);
    fill(0, 0, 255);
    rect(x, y, w, h);
  pop();
}