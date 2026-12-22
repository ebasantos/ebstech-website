// O símbolo da EBS (o "E" de circuito) em vetor, redesenhado a partir do logo original. Espaço 750 x 750.
// Usado pelo canvas (objeto "marca" e wordmark do rodapé). O mesmo desenho está no <symbol id="ebs"> do index.html.
export const TRILHAS = [
  'M130 327H80V247L200 129H375', 'M255 129L310 55H600', 'M157 457V322L285 195H525', 'M215 337H525',
  'M157 412H375', 'M225 427V467L255 502H525', 'M80 382L157 457V527L235 595H430L485 659', 'M80 427V537L205 659H590', 'M280 659L330 717H505',
];
export const NOS = [[385, 129, 26], [640, 57, 46], [385, 412, 26], [528, 717, 24]];
export const ANEIS = [[563, 192, 32], [563, 337, 32], [633, 659, 38]];

export function desenhaMarca(ctx, x, y, lado, cor = '#fff', traco = 24) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(lado / 750, lado / 750);
  ctx.strokeStyle = ctx.fillStyle = cor;
  ctx.lineWidth = traco;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const d of TRILHAS) ctx.stroke(new Path2D(d));
  for (const [cx, cy, r] of NOS) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); }
  for (const [cx, cy, r] of ANEIS) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); }
  ctx.restore();
}
