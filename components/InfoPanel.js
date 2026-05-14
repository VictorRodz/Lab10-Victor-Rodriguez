/**
 * <info-panel> — Panel informativo de campaña UCR
 *
 * ─── SLOTS ────────────────────────────────────────────────────────────────────
 *   (default)   Contenido principal superior (etiquetas, mensaje). Si no se
 *               provee, se renderiza el contenido de anti-acoso por defecto.
 *   icon        Ícono central del panel. Default: ▦
 *   image       Imagen o media en la parte inferior. Default: <img stop-acoso>
 *
 * ─── CSS CUSTOM PROPERTIES ───────────────────────────────────────────────────
 *   --panel-bg              Fondo del panel              (#e7c842)
 *   --panel-border-color    Color del borde              (#415a77)
 *   --panel-border-width    Grosor del borde             (6px)
 *   --panel-radius          Border-radius                (20px)
 *   --panel-shadow          Box-shadow                   (0 12px 30px ...)
 *   --panel-padding         Padding interno              (2rem 1.5rem)
 *   --label-blue-bg         Fondo etiqueta azul          (#0ea5e9)
 *   --label-purple-bg       Fondo etiqueta morada        (#a855f7)
 *   --label-font-size       Tamaño de fuente etiquetas   (2rem)
 *   --message-color         Color del texto del mensaje  (#5b4a42)
 *   --message-accent        Color del acento en mensaje  (#7c3aed)
 *   --message-font-size     Tamaño fuente del mensaje    (1.7rem)
 *   --icon-bg               Fondo del ícono              (#374151)
 *   --icon-color            Color del ícono              (white)
 *   --icon-border           Borde del ícono              (6px solid white)
 *   --icon-size             Tamaño (width/height) ícono  (70px)
 *   --icon-font-size        Tamaño del glifo interno     (2rem)
 *   --image-radius          Border-radius de la imagen   (10px)
 *   --image-border          Borde alrededor de imagen    (4px solid white)
 *
 * ─── CSS PARTS ───────────────────────────────────────────────────────────────
 *   panel       Contenedor principal del panel
 *   top         Sección superior (etiquetas + mensaje)
 *   label-blue  Etiqueta azul "¡LA SEDE!"
 *   label-white Etiqueta blanca "TE"
 *   label-purple Etiqueta morada "ACOMPAÑA"
 *   message     Párrafo del mensaje central
 *   icon        Contenedor del ícono
 *   image-wrap  Contenedor de la imagen/media
 */
class InfoPanel extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  _render() {
    // Ruta relativa a la imagen default (ajustar si cambia la estructura)
    // Ruta segura para GitHub Pages y cualquier servidor
const defaultImgSrc =
  this.getAttribute('img-src') ||
  new URL('../assets/stop-acoso.jpg', import.meta.url).href;

const defaultImgAlt =
  this.getAttribute('img-alt') || 'Stop Acoso';

    this.shadowRoot.innerHTML = `
      <style>
        /* ── Tokens ─────────────────────────────── */
        :host {
          --panel-bg:            #e7c842;
          --panel-border-color:  #415a77;
          --panel-border-width:  6px;
          --panel-radius:        20px;
          --panel-shadow:        0 12px 30px rgba(0, 0, 0, 0.2);
          --panel-padding:       2rem 1.5rem;

          --label-blue-bg:       #0ea5e9;
          --label-purple-bg:     #a855f7;
          --label-font-size:     2rem;

          --message-color:       #5b4a42;
          --message-accent:      #7c3aed;
          --message-font-size:   1.7rem;

          --icon-bg:             #374151;
          --icon-color:          white;
          --icon-border:         6px solid white;
          --icon-size:           70px;
          --icon-font-size:      2rem;

          --image-radius:        10px;
          --image-border:        4px solid white;

          display: block;
          height: 100%;
        }

        /* ── Panel ───────────────────────────────── */
        .panel {
          height: 100%;
          background: var(--panel-bg);
          border: var(--panel-border-width) solid var(--panel-border-color);
          border-radius: var(--panel-radius);
          padding: var(--panel-padding);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          box-shadow: var(--panel-shadow);
          animation: slideInLeft 1s ease;
          box-sizing: border-box;
        }

        /* ── Sección superior ────────────────────── */
        .top {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          width: 100%;
        }

        /* ── Etiquetas ───────────────────────────── */
        .label {
          color: white;
          font-weight: bold;
          font-size: var(--label-font-size);
          padding: 0.4rem 1rem;
          text-align: center;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          border-radius: 4px;
        }

        .label-blue {
          background: var(--label-blue-bg);
          transform: rotate(-3deg);
        }

        .label-purple {
          background: var(--label-purple-bg);
          transform: rotate(-4deg);
        }

        .label-white {
          background: white;
          color: #4b5563;
          font-size: 1rem;
          padding: 0.2rem 0.6rem;
        }

        /* ── Mensaje ─────────────────────────────── */
        .message {
          text-align: center;
          font-size: var(--message-font-size);
          font-weight: bold;
          line-height: 1.4;
          color: var(--message-color);
          margin-top: 1rem;
        }

        .message .accent {
          color: var(--message-accent);
        }

        /* ── Ícono ───────────────────────────────── */
        .icon-wrap {
          width: var(--icon-size);
          height: var(--icon-size);
          background: var(--icon-bg);
          color: var(--icon-color);
          border: var(--icon-border);
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: var(--icon-font-size);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
        }

        /* ── Imagen ──────────────────────────────── */
        .image-wrap {
          width: 100%;
        }

        .image-wrap ::slotted(img),
        .image-wrap img {
          width: 100%;
          border-radius: var(--image-radius);
          border: var(--image-border);
          object-fit: cover;
          display: block;
        }

        /* ── Slotted default overrides ───────────── */
        ::slotted(*) {
          width: 100%;
        }

        /* ── Animación ───────────────────────────── */
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to   { opacity: 1; transform: translateX(0);     }
        }
      </style>

      <div class="panel" part="panel">

        <!-- Sección superior: slot default con contenido por defecto -->
        <div class="top" part="top">
          <slot>
            <!-- Contenido default anti-acoso -->
            <div class="label label-blue" part="label-blue">¡LA SEDE!</div>
            <div class="label label-white" part="label-white">TE</div>
            <div class="label label-purple" part="label-purple">ACOMPAÑA</div>
            <div class="message" part="message">
              El respeto no se negocia<br>
              <span class="accent">¡Pará ya de acosar!</span>
            </div>
          </slot>
        </div>

        <!-- Ícono: personalizable por slot -->
        <div class="icon-wrap" part="icon">
          <slot name="icon">▦</slot>
        </div>

        <!-- Imagen / media: personalizable por slot -->
        <div class="image-wrap" part="image-wrap">
          <slot name="image">
            <img src="${defaultImgSrc}" alt="${defaultImgAlt}" />
          </slot>
        </div>

      </div>
    `;
  }
}

customElements.define('info-panel', InfoPanel);