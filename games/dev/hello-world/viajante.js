function leafPoints(x, y, len, wid, angleDeg){
  var a = angleDeg * Math.PI / 180;
  var tipX = x + Math.cos(a) * len, tipY = y + Math.sin(a) * len;
  var mx = x + Math.cos(a) * len * 0.5, my = y + Math.sin(a) * len * 0.5;
  var px = Math.cos(a + Math.PI/2) * wid, py = Math.sin(a + Math.PI/2) * wid;
  var pts = [];
  for (var i = 0; i <= 8; i++){ /* one curved side, then back along the other */
    var t = i / 8, bulge = Math.sin(t * Math.PI);
    pts.push({ x: x + (tipX-x)*t + px*bulge, y: y + (tipY-y)*t + py*bulge });
  }
  for (var j = 7; j >= 1; j--){
    var t2 = j / 8, bulge2 = Math.sin(t2 * Math.PI);
    pts.push({ x: x + (tipX-x)*t2 - px*bulge2, y: y + (tipY-y)*t2 - py*bulge2 });
  }
  return pts;
}
/* ---------- the traveler: a small athlete-wanderer, drawn frame by frame ----------
   Old-paper figure with backpack, scarf and laurel crown, in the site's dark
   green and gold. Frames are generated in code (no external file) and looped
   like a short GIF: idle breathing/blinking, walking, celebrating. */
var TRAVELER_POSES = {
  idle: [
    { bob:0,  scarf:0 },
    { bob:-3, scarf:1, handL:[-74,-88], handR:[74,-88] },
    { bob:-5, scarf:2, blink:true, handL:[-76,-92], handR:[76,-92] },
    { bob:-2, scarf:1, handL:[-72,-86], handR:[72,-86] }
  ],
  walk: [
    { bob:-2, lean:2, scarf:1, handL:[-64,-78], elbowL:[-60,-112], handR:[68,-94], elbowR:[62,-122],
      footL:[-36,0], kneeL:[-30,-40], footR:[38,-16], kneeR:[28,-46] },
    { bob:-6, lean:2, scarf:2, handL:[-70,-86], handR:[70,-86],
      footL:[-14,-8], kneeL:[-18,-42], footR:[16,0], kneeR:[18,-38] },
    { bob:-2, lean:2, scarf:1, handL:[-68,-94], elbowL:[-62,-122], handR:[64,-78], elbowR:[60,-112],
      footL:[-38,-16], kneeL:[-28,-46], footR:[36,0], kneeR:[30,-40] },
    { bob:-6, lean:2, scarf:0, handL:[-70,-86], handR:[70,-86],
      footL:[-16,0], kneeL:[-18,-38], footR:[14,-8], kneeR:[18,-42] }
  ],
  cheer: [
    { bob:6, mouth:1, scarf:0, handL:[-82,-70], elbowL:[-68,-104], handR:[82,-70], elbowR:[68,-104],
      footL:[-36,0], kneeL:[-30,-32], footR:[36,0], kneeR:[30,-32] },
    { bob:-12, mouth:1, scarf:1, handL:[-86,-186], elbowL:[-68,-146], handR:[86,-186], elbowR:[68,-146],
      footL:[-28,-8], kneeL:[-32,-40], footR:[28,-8], kneeR:[32,-40] },
    { bob:-24, mouth:1, blink:true, scarf:2, handL:[-78,-248], elbowL:[-60,-198], handR:[78,-248], elbowR:[60,-198],
      footL:[-26,-22], kneeL:[-34,-52], footR:[26,-22], kneeR:[34,-52] },
    { bob:-10, mouth:1, scarf:1, handL:[-84,-210], elbowL:[-66,-164], handR:[84,-210], elbowR:[66,-164],
      footL:[-30,-6], kneeL:[-32,-38], footR:[30,-6], kneeR:[32,-38] }
  ]
};
function roundedRectPath(ctx, x, y, w, h, r){
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
function canvasLeaf(ctx, x, y, len, wid, angle, color){
  var pts = leafPoints(x, y, len, wid, angle);
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}
function drawTravelerFrame(ctx, pose){
  var p = {
    bob:0, lean:0, blink:false, mouth:0, scarf:0,
    handL:[-70,-84], elbowL:[-64,-116], handR:[70,-84], elbowR:[64,-116],
    footL:[-24,0], kneeL:[-22,-38], footR:[24,0], kneeR:[22,-38]
  };
  Object.keys(pose).forEach(function(k){ p[k] = pose[k]; });
  var INK = "#24382c", GREEN = "#1f3d2e", GREEN2 = "#2e5a44", GOLD = "#9a7a2e",
      GOLDS = "#b89b57", CREAM = "#fffcf0", SKIN = "#eec9a3", HAIR = "#3a3226",
      PACK = "#8a6d35", PACKD = "#6d5527", SHOE = "#7a4f24";
  ctx.clearRect(0, 0, 260, 330);
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.save();
  ctx.translate(130, 314);
  ctx.rotate(p.lean * Math.PI / 180);

  /* backpack and bedroll, behind everything */
  ctx.save();
  ctx.translate(0, p.bob * 0.55);
  ctx.fillStyle = PACK; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  roundedRectPath(ctx, -74, -176, 148, 118, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PACKD;
  roundedRectPath(ctx, -74, -176, 148, 40, 30); ctx.fill();
  ctx.strokeStyle = "rgba(36,56,44,0.55)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-74, -138); ctx.lineTo(74, -138); ctx.stroke();
  ctx.fillStyle = GOLDS; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  roundedRectPath(ctx, -66, -196, 132, 30, 15); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = GREEN; ctx.lineWidth = 5;
  [-38, 38].forEach(function(x){
    ctx.beginPath(); ctx.moveTo(x, -196); ctx.lineTo(x, -166); ctx.stroke();
  });
  ctx.restore();

  /* scarf tail flowing behind the shoulder */
  var wave = p.scarf * 7;
  ctx.beginPath();
  ctx.moveTo(24, -164 + p.bob);
  ctx.quadraticCurveTo(66, -158 + p.bob - wave, 92, -132 + p.bob - wave);
  ctx.quadraticCurveTo(70, -122 + p.bob - wave * 0.4, 40, -128 + p.bob);
  ctx.quadraticCurveTo(28, -142 + p.bob, 24, -164 + p.bob);
  ctx.closePath();
  ctx.fillStyle = GOLDS; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();

  /* legs: pants, socks, shoes */
  [[-18, p.kneeL, p.footL, -1], [18, p.kneeR, p.footR, 1]].forEach(function(leg){
    ctx.strokeStyle = GREEN2; ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(leg[0], -78);
    ctx.quadraticCurveTo(leg[1][0], leg[1][1], leg[2][0], leg[2][1] - 12);
    ctx.stroke();
    ctx.strokeStyle = CREAM; ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(leg[2][0], leg[2][1] - 16);
    ctx.lineTo(leg[2][0], leg[2][1] - 7);
    ctx.stroke();
    ctx.save();
    ctx.translate(leg[2][0] + leg[3] * 7, leg[2][1] - 6);
    ctx.rotate(leg[3] * (leg[2][1] < -4 ? -0.35 : 0.04));
    ctx.fillStyle = SHOE; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.ellipse(0, 0, 21, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-16, 5); ctx.lineTo(17, 5); ctx.stroke();
    ctx.restore();
  });

  /* upper body rides the bob; feet stay planted */
  ctx.save();
  ctx.translate(0, p.bob);

  /* tunic */
  ctx.beginPath();
  ctx.moveTo(-48, -158);
  ctx.quadraticCurveTo(0, -170, 48, -158);
  ctx.quadraticCurveTo(58, -112, 56, -74);
  ctx.quadraticCurveTo(0, -62, -56, -74);
  ctx.quadraticCurveTo(-58, -112, -48, -158);
  ctx.closePath();
  ctx.fillStyle = GREEN; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); /* cream shirt in the V */
  ctx.moveTo(-23, -160); ctx.lineTo(23, -160); ctx.lineTo(0, -116); ctx.closePath();
  ctx.fillStyle = CREAM; ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(-23, -160); ctx.lineTo(0, -116); ctx.lineTo(23, -160); ctx.stroke();
  /* satchel strap and pouch */
  ctx.strokeStyle = PACKD; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-38, -152); ctx.lineTo(40, -94); ctx.stroke();
  ctx.fillStyle = PACK; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  roundedRectPath(ctx, 30, -98, 40, 36, 9); ctx.fill(); ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.beginPath(); ctx.arc(50, -86, 5, 0, Math.PI * 2); ctx.fill();
  /* belt */
  ctx.fillStyle = GOLD;
  ctx.fillRect(-55, -84, 110, 13);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(-55, -84, 110, 13);
  ctx.fillStyle = CREAM;
  roundedRectPath(ctx, -11, -86, 22, 17, 4); ctx.fill(); ctx.stroke();

  /* arms: green sleeve, skin forearm, round hand */
  [[-46, p.elbowL, p.handL], [46, p.elbowR, p.handR]].forEach(function(arm){
    ctx.strokeStyle = GREEN; ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(arm[0], -148); ctx.lineTo(arm[1][0], arm[1][1]); ctx.stroke();
    ctx.strokeStyle = GOLDS; ctx.lineWidth = 21;
    ctx.beginPath();
    ctx.moveTo(arm[1][0] * 0.92 + arm[0] * 0.08, arm[1][1] * 0.92 - 148 * 0.08);
    ctx.lineTo(arm[1][0], arm[1][1]); ctx.stroke();
    ctx.strokeStyle = SKIN; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(arm[1][0], arm[1][1]); ctx.lineTo(arm[2][0], arm[2][1]); ctx.stroke();
    ctx.fillStyle = SKIN; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(arm[2][0], arm[2][1], 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });

  /* head */
  ctx.fillStyle = SKIN; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  [-48, 48].forEach(function(x){
    ctx.beginPath(); ctx.arc(x, -212, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });
  ctx.beginPath(); ctx.arc(0, -216, 49, 0, Math.PI * 2);
  ctx.fillStyle = SKIN; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  /* hair under the crown */
  ctx.beginPath();
  ctx.ellipse(0, -228, 50, 42, 0, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(34, -238, 18, -232);
  ctx.quadraticCurveTo(4, -242, -10, -233);
  ctx.quadraticCurveTo(-26, -240, -38, -230);
  ctx.quadraticCurveTo(-48, -224, -50, -228);
  ctx.closePath();
  ctx.fillStyle = HAIR; ctx.fill();
  /* face */
  ctx.fillStyle = "rgba(190,110,70,0.32)";
  [-31, 31].forEach(function(x){
    ctx.beginPath(); ctx.ellipse(x, -196, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
  });
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  [-18, 18].forEach(function(x){ /* brows */
    ctx.beginPath(); ctx.arc(x, -222, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  });
  if (p.blink){
    ctx.lineWidth = 4;
    [-18, 18].forEach(function(x){
      ctx.beginPath(); ctx.arc(x, -214, 8, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
    });
  } else {
    [-18, 18].forEach(function(x){
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.ellipse(x, -212, 4.6, 6.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = CREAM;
      ctx.beginPath(); ctx.arc(x + 1.6, -214.5, 1.7, 0, Math.PI * 2); ctx.fill();
    });
  }
  ctx.strokeStyle = "rgba(36,56,44,0.7)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(2, -202, 5, Math.PI * 0.1, Math.PI * 0.75); ctx.stroke();
  if (p.mouth){
    ctx.fillStyle = "#6d3b2a"; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.ellipse(0, -188, 10, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c47a5a";
    ctx.beginPath(); ctx.ellipse(0, -182, 6.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -196, 13, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
  }
  /* laurel crown */
  var crown = [
    [-46,-228,-158],[-44,-246,-128],[-32,-260,-104],[-14,-268,-84],
    [14,-268,-96],[32,-260,-76],[44,-246,-52],[46,-228,-22]
  ];
  crown.forEach(function(leaf, i){
    canvasLeaf(ctx, leaf[0], leaf[1], 34, 9, leaf[2], i % 2 ? GREEN2 : GREEN);
  });
  ctx.fillStyle = GOLD;
  [-47, 47].forEach(function(x){
    ctx.beginPath(); ctx.arc(x, -222, 5.5, 0, Math.PI * 2); ctx.fill();
  });
  /* scarf around the neck */
  ctx.fillStyle = GOLDS; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  roundedRectPath(ctx, -35, -176, 70, 25, 12); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = GREEN; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-30, -164); ctx.lineTo(30, -164); ctx.stroke();
  ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(25, -156, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.restore();
  ctx.restore();
}

// Adaptação do desenho original de A Travessia. As texturas nascem no canvas.
function criarViajante(cena) {
  const fixo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fundo = cena.add.graphics();
  fundo.fillStyle(0xf0e3c2).fillCircle(450, 161, 123);
  fundo.lineStyle(2, 0xb39959).strokeCircle(450, 161, 123);
  fundo.fillStyle(0xc6be90).fillEllipse(450, 266, 180, 14);
  for (const lado of [-1, 1]) {
    const ponto = i => ({x:450 + lado*(93 + i*22), y:259 - 1.7*i*i});
    fundo.lineStyle(4, 0x52613c).strokePoints(Array.from({length:12}, (_,i)=>ponto(i)));
    for(let i=1;i<=10;i++){
      const {x,y}=ponto(i);
      for(const sinal of [-1,1]){
        const angulo = -Math.atan(i*.155)*180/Math.PI + sinal*37;
        fundo.fillStyle(sinal===1 ? 0x4c6947 : 0x829063);
        fundo.fillPoints(leafPoints(x,y,53,11,lado===1 ? angulo : 180-angulo),true);
      }
      if(i%2===0) fundo.fillStyle(0xaf8536).fillCircle(x,y,7);
    }
  }
  for(const [nome,poses] of Object.entries(TRAVELER_POSES)){
    const frames = poses.map((pose,i)=>{
      const key = nome + i;
      const textura = cena.textures.createCanvas(key,260,330);
      drawTravelerFrame(textura.getContext(),pose);
      textura.refresh();
      return {key};
    });
    cena.anims.create({key:nome,frames,frameRate:nome==='idle'?3:7,repeat:-1});
  }
  const figura = cena.add.sprite(450,145,'idle0').setScale(.8);
  return nome => {
    if(fixo) figura.setTexture(nome+(nome==='cheer'?'2':'0'));
    else figura.play(nome);
  };
}
