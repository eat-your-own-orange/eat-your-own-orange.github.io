
let modelo_cenario_1;
let textura_cenario_1;
let valor_anim_scale_cenario_1 = 0;
let valor_anim_transparencia_cenario_1 = 0;

// para botão
let btn_x1_cenario_1, btn_y1_cenario_1, btn_z1_cenario_1;
let btn_x2_cenario_1, btn_y2_cenario_1, btn_z2_cenario_1;
let btn_x3_cenario_1, btn_y3_cenario_1, btn_z3_cenario_1;
let btn_x4_cenario_1, btn_y4_cenario_1, btn_z4_cenario_1;
let btn_canto1_cenario_1, btn_canto2_cenario_1, btn_canto3_cenario_1, btn_canto4_cenario_1;
let btn_textura_video_cenario_1;

function cenario_1()
{
  push();

    translate(6, -25, 0); // 30 mm acima do centro da página
    rotateY(frameCount * 0.01);

    if (valor_anim_scale_cenario_1 < 2.3 )  //0.37
    {
      valor_anim_scale_cenario_1 += 0.009;
    }
    scale(valor_anim_scale_cenario_1);


    if (valor_anim_transparencia_cenario_1 < 255) 
    {
      valor_anim_transparencia_cenario_1+=15;
    } 
    tint(255, 255, 255, valor_anim_transparencia_cenario_1);
    
    noStroke();
    texture(textura_cenario_1);
    model(modelo_cenario_1);

  pop();

    if (valor_anim_scale_cenario_1 >= 2.3) {
      cenario_num = 2;
    }
}