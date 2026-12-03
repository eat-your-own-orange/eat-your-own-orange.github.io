
// transformação da laranja deformada

function cenario_4() 
{
  if (!transformacao_cenario4_iniciado && video_transformacao_cenario4)
  {
    transformacao_cenario4_iniciado = true;
    video_transformacao_cenario4.noLoop();
    video_transformacao_cenario4.play();

    video_transformacao_cenario4.onended(() =>
    {
      cenario_num = 7;
    });
  }

  push();
    resetMatrix();
    ortho(-width / 2, width / 2, height / 2, -height / 2, -1000, 1000);
    noStroke();

    push();
      translate(0, 0, -1);
      fill(255);
      rect(-width / 2, -height / 2, width, height);
    pop();

    push();
      translate(0, 0, 1);
      scale(1, -1, 1);
      imageMode(CENTER);

      if (video_transformacao_cenario4)
      {
        let h = height * 0.75;
        image(
          video_transformacao_cenario4, 0, 0, h * 
          ((video_transformacao_cenario4.width || 1) 
          / (video_transformacao_cenario4.height || 1)), h
        );
      }
    pop();
  pop();
}