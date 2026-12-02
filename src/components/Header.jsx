import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { label: 'Comprar totem', to: '/' },
  { label: 'Alugar totem', to: '/alugar-totem' },
  { label: 'Monitores', to: '/monitores' },
  { label: 'Peças', to: '/#diferenciais' },
  { label: 'Sobre nós', to: '/sobre-nos' },
  { label: 'Contato', to: '/#contato' },
  { label: 'Orçamento', to: '/#contato' }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header><div className="wrap"><nav>
      <Link className="logo" to="/" aria-label="MelhoreTec"><i></i>MelhoreTec</Link>
      <ul id="menu" className={open ? 'open' : ''}>
        {links.map(link => (
          <li key={link.label}>
            <Link
              to={link.to}
              aria-current={pathname === link.to ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >{link.label}</Link>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <Link className="btn nav-cta" to="/#contato">Peça um orçamento</Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-controls="menu"
          aria-expanded={open}
          onClick={() => setOpen(value => !value)}
        ><span></span><span></span><span></span></button>
      </div>
    </nav></div></header>
  );
}
