
// laranja deformada point 

let w4, h4, x4, y4; // caixa para VOLTAR

function cenario_7() 
{
  if (!transformacao_cenario7_iniciado && video_transformacao_cenario7)
  {
    transformacao_cenario7_iniciado = true;
    video_transformacao_cenario7.loop();
    video_transformacao_cenario7.play();
  }

  
  push();
    resetMatrix();
    ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
    noStroke();

    fill(255);
    rect(-width / 2, -height / 2, width, height);
    
      if (video_transformacao_cenario4)
      {
        push();
        scale (1,-1,1);
        imageMode(CENTER);
        let h = height * 0.75;
        image(
          video_transformacao_cenario4, 0, 0, h * 
          ((video_transformacao_cenario4.width || 1) 
          / (video_transformacao_cenario4.height || 1)), h
        );
      }
    pop();

    if (fonte) textFont (fonte);
      textSize(24);
      textAlign(CENTER, CENTER);

    // caixa de volta
    w4 = windowWidth - 15;
    h4 = 50;
    x4 = -w4 / 2;
    margem_1 = 140;
    y4 = windowHeight / 2 - margem_1 - h4;
        
    fill(150);
    rect(x4, y4, w4, h4);

    push ();
      scale (1,-1,1);
      fill(255);
      text("VOLTAR", x4 + w4 / 2, -(y4 + h4 / 2));
    pop();

  pop();
}

