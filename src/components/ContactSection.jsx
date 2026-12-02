export default function ContactSection({ title, text, extra, border = true }) {
  const onSubmit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const msg = 'Olá! Sou ' + data.get('n') + ' (' + data.get('t') + ', ' + data.get('e') + '). Segmento: ' + data.get('s') + '.' + (extra ? ' ' + extra : '') + ' ' + data.get('m');
    window.open('https://wa.me/5547991122521?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  };

  return (
    <section id="contato" style={border ? undefined : { borderTop: 0 }}>
      <div className="wrap contact">
        <div>
          <h2>{title}</h2>
          <p style={{ color: 'var(--mute)', maxWidth: '40ch' }}>{text}</p>
          <dl>
            <div><dt>Telefone</dt><dd><a href="https://wa.me/5547991122521">(47) 99112-2521</a></dd></div>
            <div><dt>E-mail</dt><dd><a href="mailto:victor@melhoretec.com.br">victor@melhoretec.com.br</a></dd></div>
            <div><dt>Fábrica</dt><dd>Av. Santos Dumont, 2625 — Zona Industrial Norte<br />Joinville/SC</dd></div>
          </dl>
          <div className="human">
            <img src="/assets/atendimento.png" alt="Duas pessoas da equipe MelhoreTec, de camiseta preta com a marca, de braços cruzados." width="1053" height="1086" loading="lazy" />
            <div><h3>Atendimento humanizado</h3><p>Você fala direto com quem projeta, monta e dá suporte ao seu totem.</p></div>
          </div>
        </div>
        <form onSubmit={onSubmit}>
          <label>Nome completo *<input name="n" required autoComplete="name" placeholder="Nome" /></label>
          <div className="two">
            <label>Telefone *<input name="t" type="tel" required autoComplete="tel" placeholder="Telefone" /></label>
            <label>E-mail *<input name="e" type="email" required autoComplete="email" placeholder="E-mail" /></label>
          </div>
          <label>Segmento
            <select name="s" defaultValue="">
              <option value="">Selecione</option>
              <option>Restaurante / food service</option>
              <option>Varejo / supermercado</option>
              <option>Padaria / conveniência</option>
              <option>Posto de combustível</option>
              <option>Outro</option>
            </select>
          </label>
          <label>Mensagem *<textarea name="m" required placeholder="Como podemos ajudar?" /></label>
          <p className="form-note">Toque em um campo para iniciar a verificação de segurança e liberar o envio.</p>
          <button className="btn" type="submit" title="Enviar pelo WhatsApp">Enviar</button>
        </form>
      </div>
    </section>
  );
}
