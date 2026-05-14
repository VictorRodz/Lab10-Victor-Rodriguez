/**
 * <campus-sign> — Señalética de campus UCR
 *
 * ─── SLOTS ────────────────────────────────────────────────────────────────────
 *   (default)   Ítems del letrero. Si no se proveen, se renderizan los lugares
 *               por defecto definidos en el componente.
 *   footer      Texto del pie del letrero. Default: "UCR"
 *
 * ─── CSS CUSTOM PROPERTIES ───────────────────────────────────────────────────
 *   --sign-width              Ancho del letrero              (420px)
 *   --sign-bg                 Fondo del panel del letrero    (linear-gradient...)
 *   --sign-color              Color del texto                (white)
 *   --sign-radius             Border-radius del panel        (20px)
 *   --sign-shadow             Box-shadow del panel           (0 20px 40px ...)
 *   --sign-padding            Padding vertical del panel     (1.5rem 0)
 *   --sign-item-font-size     Tamaño de fuente de ítems      (1.2rem)
 *   --sign-item-padding       Padding de cada ítem           (1rem 1.8rem)
 *   --sign-item-hover-bg      Fondo de ítem en :hover        (rgba(255,255,255,.12))
 *   --sign-arrow-color        Color de la flecha             (white)
 *   --sign-footer-size        Tamaño fuente del pie          (2rem)
 *   --sign-footer-weight      Font-weight del pie            (bold)
 *   --sign-footer-spacing     Letter-spacing del pie         (3px)
 *   --sign-footer-color       Color del pie                  (white)
 *   --sign-pole-width         Ancho del poste                (14px)
 *   --sign-pole-height        Alto del poste                 (180px)
 *   --sign-pole-bg            Color/gradiente del poste      (#5b4636)
 *   --sign-pole-radius        Border-radius del poste        (10px)
 *
 * ─── CSS PARTS ───────────────────────────────────────────────────────────────
 *   container   Contenedor externo (flexbox columna, animación)
 *   sign        Panel del letrero
 *   items       Wrapper de los ítems sloteados
 *   footer      Área del pie del letrero
 *   pole        El poste vertical
 */
class CampusSign extends HTMLElement {
  static get observedAttributes() {
    return ['places'];
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    if (this.shadowRoot) this._render();
  }

  _getDefaultPlaces() {
    return [
      'Aulas 3 y 4',
      'Apoyo Informático',
      'Servidores',
      'Laboratorio 1 y 2',
      'Coordinación Informática',
    ];
  }

  _render() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
    }

    // Si el usuario ya proveyó hijos en el slot default, no generamos los ítems default
    const hasSlottedItems = [...this.childNodes].some(
      n => n.nodeType === Node.ELEMENT_NODE && n.slot !== 'footer'
    );

    const defaultItemsHTML = hasSlottedItems
      ? ''
      : this._getDefaultPlaces()
          .map(
            place => `
          <div class="item" part="item">
            <span class="item-label">${place}</span>
            <span class="arrow" part="arrow">➜</span>
          </div>`
          )
          .join('');

    this.shadowRoot.innerHTML = `
      <style>
        /* ── Tokens ─────────────────────────────── */
        :host {
          /* Expuestas para personalización externa */
          --sign-width:             420px;
          --sign-bg:                linear-gradient(180deg, #5b43d6, #5a35c7);
          --sign-color:             white;
          --sign-radius:            20px;
          --sign-shadow:            0 20px 40px rgba(76, 29, 149, 0.35);
          --sign-padding:           1.5rem 0;
          --sign-item-font-size:    1.2rem;
          --sign-item-padding:      1rem 1.8rem;
          --sign-item-hover-bg:     rgba(255, 255, 255, 0.12);
          --sign-arrow-color:       white;
          --sign-footer-size:       2rem;
          --sign-footer-weight:     bold;
          --sign-footer-spacing:    3px;
          --sign-footer-color:      white;
          --sign-pole-width:        14px;
          --sign-pole-height:       180px;
          --sign-pole-bg:           #5b4636;
          --sign-pole-radius:       10px;

          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
        }

        /* ── Container ───────────────────────────── */
        .container {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: fadeUp 1s ease;
        }

        /* ── Panel principal ─────────────────────── */
        .sign {
          width: var(--sign-width);
          background: var(--sign-bg);
          color: var(--sign-color);
          border-radius: var(--sign-radius);
          padding: var(--sign-padding);
          box-shadow: var(--sign-shadow);
        }

        /* ── Slot de ítems ───────────────────────── */
        .items-wrapper {
          display: contents;
        }

        /* ── Ítems generados internamente ────────── */
        .item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--sign-item-padding);
          font-size: var(--sign-item-font-size);
          cursor: pointer;
          transition: background 0.3s ease, transform 0.3s ease;
        }

        .item:hover {
          background: var(--sign-item-hover-bg);
          transform: translateX(6px);
        }

        .item:hover .arrow {
          transform: translateX(6px);
        }

        /* Ítems llegados por slot ────────────────── */
        ::slotted([slot]) {
          /* El usuario puede traer sus propios ítems */
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--sign-item-padding);
          font-size: var(--sign-item-font-size);
          cursor: pointer;
          transition: background 0.3s ease, transform 0.3s ease;
          color: var(--sign-color);
        }

        ::slotted(*:hover) {
          background: var(--sign-item-hover-bg);
          transform: translateX(6px);
        }

        /* ── Flecha ──────────────────────────────── */
        .arrow {
          font-size: 1.3rem;
          color: var(--sign-arrow-color);
          transition: transform 0.3s ease;
        }

        /* ── Footer ──────────────────────────────── */
        .footer {
          text-align: center;
          font-size: var(--sign-footer-size);
          font-weight: var(--sign-footer-weight);
          letter-spacing: var(--sign-footer-spacing);
          color: var(--sign-footer-color);
          padding-top: 1rem;
        }

        /* ── Poste ───────────────────────────────── */
        .pole {
          width: var(--sign-pole-width);
          height: var(--sign-pole-height);
          background: var(--sign-pole-bg);
          border-radius: var(--sign-pole-radius);
          margin-top: -2px;
          box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.25);
        }

        /* ── Animación ───────────────────────────── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0);    }
        }

        /* ── Responsive ──────────────────────────── */
        @media (max-width: 768px) {
          .sign {
            width: 100%;
            max-width: 350px;
          }
          .item {
            font-size: 1rem;
          }
          .footer {
            font-size: 1.5rem;
          }
        }
      </style>

      <div class="container" part="container">
        <div class="sign" part="sign">

          <!-- Slot default: ítems personalizados -->
          <div class="items-wrapper" part="items">
            <slot>
              ${defaultItemsHTML}
            </slot>
          </div>

          <!-- Slot footer: texto del pie -->
          <div class="footer" part="footer">
            <slot name="footer">UCR</slot>
          </div>

        </div>

        <div class="pole" part="pole"></div>
      </div>
    `;
  }
}

customElements.define('campus-sign', CampusSign);