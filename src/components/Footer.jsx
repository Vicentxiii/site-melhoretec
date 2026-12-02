import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer><div className="wrap footer-grid">
      <div className="f-brand">
        <Link className="logo" to="/"><i></i>MelhoreTec</Link>
        <p>Oferecemos soluções inovadoras com o objetivo de melhorar a experiência de consumo das pessoas e otimizar os recursos de nossos clientes.</p>
        <div className="social">
          <a href="https://wa.me/5547991122521" target="_blank" rel="noopener">WhatsApp</a>
          <a href="https://www.linkedin.com/company/melhoretec/about/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://www.instagram.com/melhoretec" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.youtube.com/@melhoretec" target="_blank" rel="noopener">YouTube</a>
          <a href="https://www.facebook.com/Melhoretec/" target="_blank" rel="noopener">Facebook</a>
        </div>
      </div>
      <div><h4>Produtos</h4><Link to="/#modelos">Bancada</Link><Link to="/alugar-totem">De piso</Link><Link to="/#diferenciais">Parede</Link><Link to="/#modelos">Ver a linha completa</Link></div>
      <div><h4>Links</h4><Link to="/">Home</Link><Link to="/sobre-nos">Sobre nós</Link><Link to="/alugar-totem">Locação</Link><Link to="/#contato">Contato</Link></div>
      <div><h4>Contato</h4><a href="https://wa.me/5547991122521" target="_blank" rel="noopener">(47) 99112-2521</a><a href="mailto:victor@melhoretec.com.br">victor@melhoretec.com.br</a><span>Av. Santos Dumont, 2625 — Zona Industrial Norte<br />Joinville/SC · 89219-730</span></div>
    </div><div className="wrap f-bottom">MelhoreTec Tecnologia — Locação de Equipamentos Ltda · CNPJ 23.238.356/0001-63</div></footer>
  );
}
