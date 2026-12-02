import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedTitle from '../components/AnimatedTitle';
import ContactSection from '../components/ContactSection';

const sistemas = 'Limber Software,Linx Menew,Alfalabs,barFácil,Bee Food,Ema,Mogo,Multipedidos,Opdv,Sisfood,Takeat,Dynaset,Teknisa,Viavox,Vuca,xmenu,PDVlegal,CiSS,Colibri,CPlug,Consumer,DFranquias,Desbravador,Gourmetsa,MyTapp,Nola,Saipos,TOTVS,Zerofila,Cardápio Web,Siclop,Selbetti,NextSoft,Next Fit,LancheCard,Comanda10,Tascom,KeyAccess'.split(',');
const marcas = ['Café Cultura', 'Urbia', 'Rede Tauá', 'WEG', 'Carrefour', 'Supermercados Imperatriz', 'Mais1.Café', 'Globo', 'Oakberry', 'Pão de Açúcar', 'Beto Carrero World'];

export default function Home() {
  const [total, setTotal] = useState(32);

  useEffect(() => {
    let intervalo;
    const inicio = setTimeout(() => {
      intervalo = setInterval(() => {
        setTotal(value => {
          const next = Math.min(41.6, value + 0.4);
          if (next >= 41.6) clearInterval(intervalo);
          return next;
        });
      }, 40);
    }, 2100);
    return () => { clearTimeout(inicio); clearInterval(intervalo); };
  }, []);

  return (
    <>
      <div className="wrap hero">
        <div>
          <AnimatedTitle lines={['A maior fábrica', 'de totens de', 'autoatendimento', 'do Brasil']} />
          <p className="lead">Totens premium em aço carbono para locação e venda, fabricados em Joinville e integrados ao PDV que você já usa.</p>
          <div className="row"><Link className="btn" to="/#contato">Peça um orçamento</Link><Link className="btn ghost" to="/#modelos">Ver como contratar</Link></div>
          <div className="flag"><b></b>Fabricação 100% nacional</div>
        </div>
        <div className="stage" aria-hidden="true">
          <div>
            <div className="totem">
              <div className="body"><div className="screen">
                <h4>Faça aqui o seu pedido</h4>
                <div className="item"><span>Burger clássico</span><span>R$ 24,00</span></div>
                <div className="item"><span>Batata média</span><span>R$ 8,00</span></div>
                <div className="up"><span>Adicionar combo</span><span>+ R$ 9,60</span></div>
                <div className="total"><span>Total</span><b>R$ {total.toFixed(2).replace('.', ',')}</b></div>
              </div><div className="slot"><i></i><i style={{ width: 20 }}></i></div></div>
              <div className="stem"></div><div className="base"></div>
            </div>
            <p className="note">O totem sugere adicionais e combos.</p>
          </div>
        </div>
      </div>

      <section style={{ paddingTop: 0, borderTop: 0 }}><div className="wrap">
        <div className="facts">
          <div><b>15 mil+</b><span>equipamentos entregues pelo Brasil</span></div>
          <div><b>20 anos</b><span>de experiência no mercado</span></div>
          <div><b>10 mil+</b><span>clientes atendidos</span></div>
          <div><b>24 h</b><span>de suporte no local da sua operação</span></div>
        </div>
      </div></section>

      <section id="modelos"><div className="wrap">
        <div className="head"><h2>Três jeitos de ter um totem</h2><p>Escolha o formato que cabe no seu caixa e na sua operação. O time comercial monta a conta da locação e da venda.</p></div>
        <div className="modes">
          <Link to="/#contato"><h3>Locação</h3><p>Coloque totens na sua operação sem investir tudo de uma vez, com suporte incluso.</p><em>↗</em></Link>
          <Link to="/#contato"><h3>Venda</h3><p>Compre o equipamento e tenha o totem como ativo do seu negócio.</p><em>↗</em></Link>
          <Link to="/#contato"><h3>Sob medida</h3><p>A gente adapta o totem ao seu negócio e à sua operação, do tamanho da tela ao layout.</p><em>↗</em></Link>
        </div>
      </div></section>

      <section id="diferenciais"><div className="wrap">
        <div className="head"><h2>Menos fila, mais ticket médio</h2><p>Pedido, pagamento e cardápio digital num aparelho só, sem terminal extra no balcão.</p></div>
        <div className="feat">
          <div><h3>Aumento de 30% no ticket médio</h3><p>O totem sugere adicionais e combos a cada pedido, sem depender do atendente.</p></div>
          <div><h3>Redução de filas</h3><p>A fila anda no ritmo de quem pede, não no de quantos caixas você conseguiu abrir.</p></div>
          <div><h3>Redução de custos</h3><p>Menos dependência de caixa no horário de pico e menos erro de pedido virando retrabalho.</p></div>
          <div><h3>Técnico no local em até 24 horas</h3><p>O equipamento não sai da sua operação para ser consertado.</p></div>
          <div><h3>Aço carbono, não plástico</h3><p>Pintura eletrostática, feito para o uso pesado do food service e do varejo.</p></div>
        </div>
      </div></section>

      <section id="fabrica"><div className="wrap fab">
        <div>
          <h2>Quem fabrica, atende</h2>
          <p>Duas fábricas próprias em Joinville significam prazo curto, peça de reposição em estoque e liberdade para adaptar o totem sem depender de terceiros. Você fala direto com quem projeta, monta e dá suporte.</p>
          <Link className="btn ghost" to="/#contato">Falar com a equipe</Link>
        </div>
        <div className="plant" aria-hidden="true"><small>Joinville, SC</small><div className="sun"></div><span className="s1"></span><span className="s2"></span><span className="s3"></span></div>
      </div></section>

      <section><div className="wrap">
        <div className="head"><h2>Entra na operação que já existe</h2><p>Mais de 40 sistemas de gestão e PDV já integrados à MelhoreTec.</p></div>
        <div className="int" aria-label="Sistemas integrados"><div className="track">{[...sistemas, ...sistemas].map((s, i) => <span key={i}>{s}</span>)}</div></div>
        <div className="brands"><b>Quem usa</b>{marcas.map(m => <span key={m}>{m}</span>)}</div>
      </div></section>

      <ContactSection
        title="Diga o segmento e o tamanho da operação"
        text="O time comercial responde com modelo, prazo e a conta da locação e da venda."
        extra="Tenho interesse em totens de autoatendimento."
      />
    </>
  );
}
