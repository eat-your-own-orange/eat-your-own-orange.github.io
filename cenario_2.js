// Stopmotion
function cenario_2()
{
  if (!stopmotion_cenario2_iniciado && video_stopmotion_cenario2)
  {
    video_stopmotion_cenario2.play();
    stopmotion_cenario2_iniciado = true;

    video_stopmotion_cenario2.onended(() =>
    {
      cenario_num = 3;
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
      scale (1, -1, 1); // oq inverte
      imageMode(CENTER);
      if (video_stopmotion_cenario2)
      {
        image(video_stopmotion_cenario2, 0, 0, height * 0.75, height * 0.75);
      }
    pop();
  pop();
}

