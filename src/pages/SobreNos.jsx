import { Link } from 'react-router-dom';
import AnimatedTitle from '../components/AnimatedTitle';
import ContactSection from '../components/ContactSection';

const etapas = [
  { no: '01', titulo: 'Projeto', texto: 'Desenho do equipamento, do tamanho da tela ao layout dos periféricos.' },
  { no: '02', titulo: 'Fabricação', texto: 'Corte a laser, dobra, solda e pintura eletrostática em aço carbono.' },
  { no: '03', titulo: 'Montagem', texto: 'Integração dos periféricos e teste do equipamento montado.' },
  { no: '04', titulo: 'Implantação', texto: 'Instalação na loja, com o equipamento já configurado.' },
  { no: '05', titulo: 'Integração', texto: 'Conexão com o PDV e os sistemas de gestão que a operação já usa.' }
];

export default function SobreNos() {
  return (
    <>
      <div className="wrap">
        <div className="crumb">Home / Sobre nós</div>
        <div className="ph about-hero">
          <AnimatedTitle lines={['Especialistas em', 'soluções de', 'autoatendimento', 'premium.']} />
          <p>Tecnologia de autoatendimento feita para o seu negócio vender mais.</p>
          <div className="row"><Link className="btn" to="/#contato">Fale com nossa equipe</Link><Link className="btn ghost" to="/">Veja a linha completa</Link></div>
        </div>
        <div className="facts">
          <div><b>20+</b><span>anos desenvolvendo hardware e software de autoatendimento</span></div>
          <div><b>15 mil+</b><span>unidades produzidas e rodando pelo Brasil</span></div>
          <div><b>2</b><span>fábricas próprias em Joinville, nada terceirizado</span></div>
          <div><b>24 h</b><span>suporte local, com time próprio, sem mandar pra assistência</span></div>
        </div>
      </div>

      <section style={{ borderTop: 0 }}><div className="wrap story">
        <div>
          <h2>Quem somos</h2>
          <p>A MelhoreTec é uma fabricante brasileira de totens de autoatendimento. Cuidamos de todas as etapas dentro de casa: <strong>projeto, fabricação, montagem, implantação e integração com o PDV do cliente</strong>.</p>
          <p>São mais de 20 anos desenvolvendo hardware e software de autoatendimento voltados ao consumidor final, com mais de 15.000 unidades produzidas. Nossos totens reduzem fila no balcão, agilizam o pedido e liberam a equipe pra focar no atendimento.</p>
          <p>Por sermos fabricante nacional, com produção própria e equipe multidisciplinar, <strong>você fala direto com quem faz o totem</strong>, do projeto ao suporte.</p>
        </div>
        <figure>
          <img src="/assets/fabrica.png" alt="Interior da fábrica da MelhoreTec em Joinville, com equipamentos em montagem." width="1489" height="806" loading="lazy" />
          <figcaption>Interior da fábrica da MelhoreTec em Joinville, com equipamentos em montagem.</figcaption>
        </figure>
      </div></section>

      <section><div className="wrap">
        <div className="head"><h2>Cinco etapas, todas dentro de casa.</h2><p>Do desenho à integração com o PDV, cada etapa acontece com a nossa equipe.</p></div>
        <div className="steps">
          {etapas.map(etapa => (
            <div className="step" key={etapa.no}><span className="no">{etapa.no}</span><h3>{etapa.titulo}</h3><p>{etapa.texto}</p></div>
          ))}
        </div>
        <p className="steps-note">Nada terceirizado e nada importado para resolver problema. É isso que permite o suporte no local em até 24 horas.</p>
      </div></section>

      <section><div className="wrap steel">
        <div>
          <h2>Aço, não plástico.</h2>
          <p>Enquanto o mercado usa plástico e MDF, nossos totens são aço carbono com pintura eletrostática e periféricos de alta qualidade — todas as peças 100% nacionais.</p>
          <p>E diferente dos modelos que precisam ser enviados para assistência, nossos equipamentos têm suporte remoto e atendimento técnico no local em até 24 horas. A operação não para esperando transporte.</p>
          <small>Ambas as afirmações são do catálogo MelhoreTec 2026.</small>
        </div>
        <div className="promise">
          <div><b>Aço carbono</b><span>Pintura eletrostática e peças 100% nacionais</span></div>
          <div><b>24 horas</b><span>Suporte técnico no local, sem enviar o totem para assistência</span></div>
        </div>
      </div></section>

      <ContactSection
        title="Fale com quem faz o totem."
        text="Nosso time comercial está pronto para ajudar você a transformar o salão do seu restaurante."
        extra="Quero falar com quem faz o totem."
      />
    </>
  );
}
