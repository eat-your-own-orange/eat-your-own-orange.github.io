
// Stopmotion

function cenario_2()
{
  
if (!stopmotion_cenario2_iniciado && video_stopmotion_cenario2) 
  {
    stopmotion_cenario2_iniciado = true;
    tocarVideoSeguro(video_stopmotion_cenario2);

    video_stopmotion_cenario2.onended(() => {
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
  
    if (video_stopmotion_cenario2)
    {
      push();
        scale (1, -1, 11);
        imageMode(CENTER);
        let hVid = height * 0.99; //AUMENTO AQUII 
        let wVid = hVid * ((video_stopmotion_cenario2.width || 16)) /
        (video_stopmotion_cenario2. height || 9);
        image(video_stopmotion_cenario2, 30, -height * 0, wVid, hVid);
      pop();
  }
  pop();
}

