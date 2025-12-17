export default function Footer() {
  return (
    <footer className="footerBarber">
      <div className="footerOverlay" />

      <div className="footerInner">
        <div className="footerBrand">
          <div className="footerLogo">BN</div>
          <div>
            <div className="footerTitle">BARBERÍA NOVA</div>
            <div className="footerSub">Corte · Barba · Estilo</div>
          </div>
        </div>

        <div className="footerCols">
          <div>
            <div className="footerColTitle">SOBRE NOSOTROS</div>
            <p className="footerText">
              Más que una barbería: un espacio donde el estilo y el cuidado personal se encuentran.
              Atención personalizada y acabados precisos.
            </p>

            <div className="footerMeta">
              <div>📍 Calle de Embajadores, 10 — Madrid</div>
              <div>✉️ info@barberianova.com</div>
              <div>☎️ +34 600 000 000</div>
            </div>

            <div className="footerSocial">
              <span>f</span><span>⌁</span><span>p</span>
            </div>
          </div>

          <div>
            <div className="footerColTitle">HORARIO DE ATENCIÓN</div>
            <div className="footerMeta">
              <div>Lunes a Viernes:</div>
              <div><b>10:00–14:00</b></div>
              <div><b>16:00–20:00</b></div>
              <div style={{ marginTop: 10 }}>Sábado: <b>Cerrado</b></div>
              <div>Domingo: <b>Cerrado</b></div>
            </div>
          </div>

          <div>
            <div className="footerColTitle">TÉRMINOS LEGALES</div>
            <div className="footerLinks">
              <a href="#">Términos y condiciones</a>
              <a href="#">Condiciones de venta</a>
              <a href="#">Política de cookies</a>
              <a href="#">Aviso legal</a>
              <a href="#">Privacidad</a>
            </div>
          </div>
        </div>

        <div className="footerBottom">
          <span>© Barbería Nova 2025</span>
          <span>Diseño moderno · React + TypeScript</span>
        </div>
      </div>
    </footer>
  );
}
