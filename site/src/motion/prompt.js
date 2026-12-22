// "Como funciona": o problema é digitado quando a seção entra, o botão é apertado e o status passa pelas
// etapas até "no ar". A conversa no celular se condensa do fluxo em paralelo.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FRASE = 'O cliente chama no WhatsApp de noite e ninguém responde';

const PASSOS = ['Lendo o problema', 'Desenhando o caminho', 'Colocando no ar'];
const FIM = 'No ar: IA no WhatsApp + CRM';

export function prompt({ world, reduced = false }) {
  const box = document.querySelector('[data-prompt]');
  const out = box.querySelector('[data-prompt-text]');
  const status = box.querySelector('[data-prompt-status]');
  const go = box.querySelector('[data-prompt-go]');
  const conversa = world?.objs.conversa;
  if (reduced) { out.textContent = FRASE; status.textContent = FIM; conversa && world.reveal(conversa); return; }
  if (conversa) world.load(conversa);

  function play() {
    const tl = gsap.timeline();
    const st = { n: 0 };
    tl.add(() => { conversa && world.reveal(conversa, 2.2); }, 0.1)
      .to(st, {
      n: FRASE.length, duration: FRASE.length * 0.024, ease: 'none',
      onUpdate: () => { out.textContent = FRASE.slice(0, Math.round(st.n)); },
    }, 0.2)
      .add(() => go.classList.add('is-press'), '+=0.15')
      .add(() => { go.classList.remove('is-press'); box.classList.add('is-busy'); }, '+=0.16')
      .to({ s: 0 }, {
        s: PASSOS.length - 0.01, duration: 1.8, ease: 'none',
        onUpdate() { status.textContent = PASSOS[Math.floor(this.targets()[0].s)]; },
      }, '<')
      .add(() => { box.classList.remove('is-busy'); status.textContent = FIM; });
  }
  ScrollTrigger.create({ trigger: box, start: 'top bottom', once: true, onEnter: play });
}
