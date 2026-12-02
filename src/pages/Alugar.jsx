import { useState } from 'react';
import AnimatedTitle from '../components/AnimatedTitle';
import ContactSection from '../components/ContactSection';

const tamanhos = ['15,6', '18,5', '24', '27', '32'];
const base = 'https://melhoretec.com.br/produtos/';
const categorias = [
  {
    n: '4 modelos',
    titulo: 'De bancada',
    texto: 'Apoiam no balcão que já existe.',
    modelos: [
      { nome: 'Facilit Desk Open', sizes: ['18,5', '24'], slug: 'facilit-desk-open' },
      { nome: 'Facilit Slim Open', sizes: ['15,6', '18,5', '24'], slug: 'facilit-slim-open' },
      { nome: 'Facilit Desk Wide', sizes: ['18,5'], slug: 'facilit-desk-wide' },
      { nome: 'Facilit Slim Box', sizes: ['15,6', '18,5', '24'], slug: 'facilit-slim-box' }
    ]
  },
  {
    n: '6 modelos',
    titulo: 'De piso',
    texto: 'Ficam de pé sozinhos e não ocupam balcão.',
    modelos: [
      { nome: 'Facilit Slim Pedestal', sizes: ['15,6', '18,5', '24'], slug: 'facilit-slim-pedestal' },
      { nome: 'Facilit Desk Pedestal', sizes: ['18,5', '24'], slug: 'facilit-desk-pedestal' },
      { nome: 'Facilit Desk Checkout', sizes: ['18,5', '24'], slug: 'facilit-desk-checkout' },
      { nome: 'Facilit Desk Wide Pedestal', sizes: ['18,5'], slug: 'facilit-desk-wide-pedestal' },
      { nome: 'Facilit Plus Piso', sizes: ['24', '27', '32'], slug: 'facilit-plus-piso' },
      { nome: 'Facilit Plus Pedestal', sizes: ['24', '27', '32'], slug: 'facilit-plus-pedestal' }
    ]
  },
  {
    n: '1 modelo',
    titulo: 'De parede',
    texto: 'Monta na parede e não ocupa área de piso. Aceita pedestal como opcional.',
    modelos: [
      { nome: 'Facilit Plus Parede', sizes: ['24', '27', '32'], slug: 'facilit-plus-parede' }
    ]
  }
];

export default function Alugar() {
  const [selecionados, setSelecionados] = useState(new Set());

  const alternar = size => {
    setSelecionados(anterior => {
      const proximo = new Set(anterior);
      proximo.has(size) ? proximo.delete(size) : proximo.add(size);
      return proximo;
    });
  };

  return (
    <>
    <div className="wrap">
      <div className="crumb"><span aria-current="page">Alugar totem</span></div>
      <div className="ph">
        <AnimatedTitle lines={['Totens de', 'autoatendimento', 'para locação']} />
        <p>Os mesmos modelos, sem comprar o equipamento: você coloca totens na operação pagando por mês, com manutenção e suporte local inclusos. Do balcão de 15,6″ ao piso de 32″.</p>
      </div>
      <div className="how">
        <div><h3>Pagamento mensal</h3><p>Sem investir tudo de uma vez.</p></div>
        <div><h3>Manutenção inclusa</h3><p>O custo de conservar o equipamento já está no contrato.</p></div>
        <div><h3>Suporte local</h3><p>Atendimento no seu estabelecimento, sem mandar o totem para assistência.</p></div>
      </div>
      <div style={{ height: 80 }}></div>
      <div className="filter" role="group" aria-label="Filtrar por tamanho de tela">
        <span>Tamanho da tela</span>
        {tamanhos.map(size => (
          <button key={size} className="chip" aria-pressed={selecionados.has(size)} onClick={() => alternar(size)}>{size}″</button>
        ))}
        <button className="chip" id="clr" hidden={!selecionados.size} onClick={() => setSelecionados(new Set())}>Limpar</button>
      </div>
      {categorias.map(categoria => (
        <div className="cat" key={categoria.titulo}>
          <div><div className="n">{categoria.n}</div><h2>{categoria.titulo}</h2><p>{categoria.texto}</p></div>
          <div>
            {categoria.modelos.map(modelo => {
              const off = selecionados.size > 0 && !modelo.sizes.some(s => selecionados.has(s));
              return (
                <a
                  key={modelo.nome}
                  className={`mod${off ? ' off' : ''}`}
                  href={`${base}${modelo.slug}?intent=rent`}
                  target="_blank"
                  rel="noopener"
                >
                  <b>{modelo.nome}</b>
                  <small>{modelo.sizes.map(s => <i key={s} className={selecionados.has(s) ? 'on' : ''}>{s}″</i>)}</small>
                  <em>↗</em>
                </a>
              );
            })}
          </div>
        </div>
      ))}
      </div>
      <ContactSection
        title="Não sabe qual modelo?"
        text="Conte sobre a operação e o time comercial indica o modelo, o tamanho de tela e a conta da locação."
        extra="Tenho interesse em locação."
      />
    </>
  );
}
