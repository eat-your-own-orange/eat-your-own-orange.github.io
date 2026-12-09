
// "EYEJACK"

let modelo_cenario_1;
let textura_cenario_1;
let valor_anim_scale_cenario_1 = 0;
let valor_anim_transparencia_cenario_1 = 0;
let btn_textura_video_cenario_1;
let btn_video_iniciado_cenario_1 = false;

function cenario_1() {
  push();

    translate(6, -25, 0);
    rotateY(frameCount * 0.03);

    if (valor_anim_scale_cenario_1 < 2) {
      valor_anim_scale_cenario_1 += 0.005;
    }
    scale(valor_anim_scale_cenario_1);

    if (valor_anim_transparencia_cenario_1 < 255) {
      valor_anim_transparencia_cenario_1 += 15;
    }
    tint(255, 255, 255, valor_anim_transparencia_cenario_1);

    noStroke();
    if (textura_cenario_1) {
      texture(textura_cenario_1);
    }
    if (modelo_cenario_1) {
      model(modelo_cenario_1);
    }

  pop();

  // Video "botão"
  if (
    btn_textura_video_cenario_1 &&
    btn_textura_video_cenario_1.elt &&
    btn_textura_video_cenario_1.elt.readyState >= 2
  ) {
    if (!btn_video_iniciado_cenario_1) {
      btn_video_iniciado_cenario_1 = true;
      btn_textura_video_cenario_1.elt.currentTime = 0;
      tocarVideoSeguro(btn_textura_video_cenario_1);
    }

    let frameAtual = btn_textura_video_cenario_1.get();
    if (frameAtual && frameAtual.width > 0 && frameAtual.height > 0) {
      push();
        translate(0, 0, 0);
        noStroke();

        let w = largura_marcador_ar - 15;
        let h = 20;
        let x = -w / 2;
        let y = altura_marcador_ar / 2 - 7 - h;

        texture(frameAtual);
        quad(
          x, y, 0,
          x + w, y, 0,
          x + w, y + h, 0,
          x, y + h, 0
        );
      pop();
    }
  }

  if (valor_anim_scale_cenario_1 >= 0.1) {
    cenario_num = 2;
  }
}