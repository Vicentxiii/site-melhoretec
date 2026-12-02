import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import AnimatedTitle from '../components/AnimatedTitle';
import ContactSection from '../components/ContactSection';

const monitores = [
  { nome: 'Monitor Touch Screen 15,6”', size: '15,6″', w: '58%', img: 'monitor-15-6.jpg', slug: 'monitor-touch-screen-15-6' },
  { nome: 'Monitor Touch Screen 18,5”', size: '18,5″', w: '66%', img: 'monitor-18-5.jpg', slug: 'monitor-touch-screen-18-5' },
  { nome: 'Monitor Touch Screen 23,8”', size: '23,8″', w: '74%', img: 'monitor-23-8.jpg', slug: 'monitor-touch-screen-23-8' },
  { nome: 'Monitor Touch Screen 27”', size: '27″', w: '82%', img: 'monitor-27.jpg', slug: 'monitor-touch-screen-27' },
  { nome: 'Monitor Touch Screen 32”', size: '32″', w: '90%', img: 'monitor-32.jpg', slug: 'monitor-touch-screen-32' }
];

function Conjunto({ copies = false }) {
  return (
    <div className="mon-set" aria-hidden={copies || undefined}>
      {monitores.map((m, i) => (
        <a
          className="mon"
          key={m.slug}
          href={`https://melhoretec.com.br/produtos/${m.slug}`}
          target="_blank"
          rel="noopener"
          tabIndex={copies ? -1 : undefined}
        >
          <div className="pic" style={{ '--w': m.w }}><img src={`/assets/${m.img}`} alt={m.nome} width="400" height="532" loading="lazy" /></div>
          <div className="top"><span className="size">{m.size}</span><span className="tag">PCAP · VESA</span></div>
          <h3>{m.nome}</h3>
          <span className="ver">Ver detalhes <em>↗</em></span>
        </a>
      ))}
    </div>
  );
}

export default function Monitores() {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    tweenRef.current = gsap.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: 48, ease: 'none', repeat: -1 });
    return () => { tweenRef.current?.kill(); tweenRef.current = null; };
  }, []);

  return (
    <>
      <div className="wrap">
        <div className="crumb">Home / Monitores</div>
        <div className="ph">
          <AnimatedTitle lines={['Monitores']} />
          <p>Monitores touch screen com tecnologia PCAP e interface VESA padrão, em vários tamanhos e com opção open frame.</p>
        </div>
        <div className="how">
          <div><h3>Touch PCAP</h3><p>Toque preciso e resistente para uso intensivo.</p></div>
          <div><h3>VESA padrão</h3><p>Fixação fácil em suportes e estruturas que você já tem.</p></div>
          <div><h3>Open frame</h3><p>A versão sem moldura para integrar ao seu equipamento.</p></div>
        </div>
      </div>

      <section style={{ borderTop: 0, paddingTop: 64 }}>
        <div className="wrap">
          <div className="mons" onMouseEnter={() => tweenRef.current?.pause()} onMouseLeave={() => tweenRef.current?.play()}>
            <div className="mon-track" ref={trackRef}>
              <Conjunto />
              <Conjunto copies />
            </div>
          </div>
        </div>
      </section>

      <ContactSection
        title="Não sabe qual modelo?"
        text="Conte sobre a sua operação e indicamos o monitor, o tamanho de tela e a melhor opção de fixação."
        extra="Tenho interesse em monitores touch screen."
      />
    </>
  );
}
