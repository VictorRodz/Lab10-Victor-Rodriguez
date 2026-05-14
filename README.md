# Guía de Personalización CSS

> Componentes Web UCR — `<campus-sign>` e `<info-panel>`

Los componentes usan **Shadow DOM**, lo que significa que sus estilos internos están encapsulados: el CSS global de tu página no los afecta directamente. Para personalizarlos, el proyecto expone tres mecanismos oficiales: **CSS Custom Properties**, **CSS `::part()`** y **Slots**. Esta guía explica cuándo y cómo usar cada uno.

---

## ¿Por qué no puedo usar CSS normal?

Cuando escribes esto en tu `styles.css`:

```css
/* ❌ Esto NO funciona — el Shadow DOM lo bloquea */
.sign { background: red; }
.panel { border-color: green; }
```

El navegador no encuentra `.sign` ni `.panel` porque viven dentro del shadow root del componente, aislados del documento principal. La solución son los tres mecanismos que se describen a continuación.

---

## Mecanismo 1 — CSS Custom Properties

Las custom properties **sí atraviesan el Shadow DOM**. Los componentes las leen desde `:host`, y tú las defines en tu CSS externo apuntando al elemento.

### Cómo funciona

```css
/* styles.css — tu CSS externo */
campus-sign {
  --sign-bg: linear-gradient(180deg, #1a1a2e, #16213e);
}
```

```css
/* Dentro del Shadow DOM del componente (no lo editas tú) */
.sign {
  background: var(--sign-bg); /* recibe el valor que pusiste */
}
```

### Variables disponibles en `<campus-sign>`

Escribe estas propiedades dentro del selector `campus-sign { }` en tu CSS:

| Variable | ¿Qué controla? | Valor por defecto |
|---|---|---|
| `--sign-width` | Ancho del panel del letrero | `420px` |
| `--sign-bg` | Fondo del panel — acepta colores o gradientes | `linear-gradient(180deg, #5b43d6, #5a35c7)` |
| `--sign-color` | Color de todo el texto | `white` |
| `--sign-radius` | Redondeo de esquinas del panel | `20px` |
| `--sign-shadow` | Sombra exterior del panel | `0 20px 40px rgba(76,29,149,.35)` |
| `--sign-padding` | Espacio interno arriba y abajo del panel | `1.5rem 0` |
| `--sign-item-font-size` | Tamaño de fuente de cada ítem | `1.2rem` |
| `--sign-item-padding` | Espaciado interno de cada ítem | `1rem 1.8rem` |
| `--sign-item-hover-bg` | Color de fondo al pasar el cursor por un ítem | `rgba(255,255,255,.12)` |
| `--sign-arrow-color` | Color de la flecha `➜` | `white` |
| `--sign-footer-size` | Tamaño de fuente del pie "UCR" | `2rem` |
| `--sign-footer-weight` | Grosor de fuente del pie | `bold` |
| `--sign-footer-spacing` | Separación entre letras del pie | `3px` |
| `--sign-footer-color` | Color del texto del pie | `white` |
| `--sign-pole-width` | Ancho del poste | `14px` |
| `--sign-pole-height` | Alto del poste | `180px` |
| `--sign-pole-bg` | Color o gradiente del poste | `#5b4636` |
| `--sign-pole-radius` | Redondeo de los extremos del poste | `10px` |

**Ejemplo — letrero oscuro con acento dorado:**

```css
campus-sign {
  --sign-bg:            linear-gradient(180deg, #0f172a, #1e293b);
  --sign-width:         480px;
  --sign-radius:        12px;
  --sign-shadow:        0 20px 50px rgba(0, 0, 0, 0.6);
  --sign-item-hover-bg: rgba(245, 158, 11, 0.15);
  --sign-footer-color:  #f59e0b;
  --sign-arrow-color:   #f59e0b;
  --sign-pole-bg:       linear-gradient(180deg, #64748b, #94a3b8, #64748b);
}
```

---

### Variables disponibles en `<info-panel>`

Escribe estas propiedades dentro del selector `info-panel { }` en tu CSS:

| Variable | ¿Qué controla? | Valor por defecto |
|---|---|---|
| `--panel-bg` | Fondo del panel | `#e7c842` |
| `--panel-border-color` | Color del borde perimetral | `#415a77` |
| `--panel-border-width` | Grosor del borde | `6px` |
| `--panel-radius` | Redondeo de esquinas | `20px` |
| `--panel-shadow` | Sombra exterior | `0 12px 30px rgba(0,0,0,.2)` |
| `--panel-padding` | Espacio interno general | `2rem 1.5rem` |
| `--label-blue-bg` | Fondo de la etiqueta "¡LA SEDE!" | `#0ea5e9` |
| `--label-purple-bg` | Fondo de la etiqueta "ACOMPAÑA" | `#a855f7` |
| `--label-font-size` | Tamaño de fuente de las etiquetas | `2rem` |
| `--message-color` | Color del texto del mensaje | `#5b4a42` |
| `--message-accent` | Color del texto resaltado en el mensaje | `#7c3aed` |
| `--message-font-size` | Tamaño de fuente del mensaje | `1.7rem` |
| `--icon-bg` | Fondo del contenedor del ícono | `#374151` |
| `--icon-color` | Color del glifo del ícono | `white` |
| `--icon-border` | Borde del contenedor del ícono | `6px solid white` |
| `--icon-size` | Tamaño (ancho y alto) del ícono | `70px` |
| `--icon-font-size` | Tamaño del glifo o emoji interno | `2rem` |
| `--image-radius` | Redondeo de la imagen inferior | `10px` |
| `--image-border` | Borde alrededor de la imagen | `4px solid white` |

**Ejemplo — panel con tema azul marino:**

```css
info-panel {
  --panel-bg:           #0f172a;
  --panel-border-color: #f59e0b;
  --panel-border-width: 4px;
  --label-blue-bg:      #0284c7;
  --label-purple-bg:    #6d28d9;
  --message-color:      #f1f5f9;
  --message-accent:     #fbbf24;
  --icon-bg:            #1e293b;
  --icon-border:        4px solid #f59e0b;
  --image-border:       3px solid #334155;
}
```

---

## Mecanismo 2 — CSS `::part()`

Cuando necesitas ir más allá de las variables —cambiar `border`, `animation`, `font-family`, `transform`, o cualquier propiedad que no tenga variable expuesta— usas `::part()`.

### Cómo funciona

```css
/* styles.css */
campus-sign::part(footer) {
  font-family: 'Georgia', serif;
  letter-spacing: 6px;
  border-top: 2px solid rgba(255, 255, 255, 0.2);
}
```

El selector `campus-sign::part(footer)` apunta directamente al elemento con `part="footer"` dentro del Shadow DOM. Puedes aplicar cualquier propiedad CSS estándar.

### Parts disponibles en `<campus-sign>`

| `::part(nombre)` | Elemento que selecciona |
|---|---|
| `container` | El flex-column que agrupa letrero y poste |
| `sign` | El panel del letrero |
| `items` | El wrapper que contiene todos los ítems |
| `item` | Cada fila de destino (generadas internamente) |
| `arrow` | La flecha `➜` de cada ítem |
| `footer` | El área del pie con el texto "UCR" |
| `pole` | El poste vertical |

**Ejemplos prácticos:**

```css
/* Desactivar la animación de entrada */
campus-sign::part(container) {
  animation: none;
}

/* Separador visual entre ítems */
campus-sign::part(item) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

/* Pie con fondo separado visualmente */
campus-sign::part(footer) {
  border-top: 2px solid rgba(255, 255, 255, 0.2);
  padding: 1rem;
  margin-top: 0.5rem;
}

/* Poste con efecto metálico */
campus-sign::part(pole) {
  background: linear-gradient(90deg, #475569, #cbd5e1, #475569);
  width: 18px;
  border-radius: 4px;
}
```

---

### Parts disponibles en `<info-panel>`

| `::part(nombre)` | Elemento que selecciona |
|---|---|
| `panel` | El contenedor principal del panel |
| `top` | La sección superior con etiquetas y mensaje |
| `label-blue` | La etiqueta azul "¡LA SEDE!" |
| `label-white` | La etiqueta blanca "TE" |
| `label-purple` | La etiqueta morada "ACOMPAÑA" |
| `message` | El párrafo del mensaje central |
| `icon` | El contenedor del ícono central |
| `image-wrap` | El contenedor de la imagen inferior |

**Ejemplos prácticos:**

```css
/* Desactivar la animación de entrada */
info-panel::part(panel) {
  animation: none;
}

/* Etiquetas sin rotación y con forma de píldora */
info-panel::part(label-blue),
info-panel::part(label-purple) {
  transform: rotate(0deg);
  border-radius: 999px;
}

/* Ícono circular */
info-panel::part(icon) {
  border-radius: 50%;
  width: 80px;
  height: 80px;
}

/* Marco con fondo blanco para la imagen */
info-panel::part(image-wrap) {
  background: white;
  padding: 6px;
  border-radius: 14px;
}
```

---

## Mecanismo 3 — Slots

Los slots permiten reemplazar **contenido HTML completo** dentro del componente. Úsalos cuando las variables y `::part()` no son suficientes: quieres cambiar el texto, agregar íconos propios o insertar imágenes distintas.

### Slots de `<campus-sign>`

| Slot | ¿Qué reemplaza? |
|---|---|
| *(sin nombre — default)* | La lista de destinos del letrero |
| `footer` | El texto del pie (por defecto `UCR`) |

```html
<campus-sign>
  <!-- Tus propios ítems reemplazan los 5 lugares UCR -->
  <div style="display:flex; justify-content:space-between; padding:1rem 1.8rem; color:white; font-size:1.1rem">
    <span>Biblioteca Central</span>
    <span>➜</span>
  </div>
  <div style="display:flex; justify-content:space-between; padding:1rem 1.8rem; color:white; font-size:1.1rem">
    <span>Rectoría</span>
    <span>➜</span>
  </div>
  <div style="display:flex; justify-content:space-between; padding:1rem 1.8rem; color:white; font-size:1.1rem">
    <span>Comedor Estudiantil</span>
    <span>➜</span>
  </div>

  <!-- Texto del pie personalizado -->
  <span slot="footer">SEDE RODRIGO FACIO</span>
</campus-sign>
```

> Si no provees contenido en el slot default, el componente muestra automáticamente los 5 lugares predefinidos.

---

### Slots de `<info-panel>`

| Slot | ¿Qué reemplaza? |
|---|---|
| *(sin nombre — default)* | Las etiquetas y el mensaje central |
| `icon` | El ícono cuadrado central (por defecto `▦`) |
| `image` | La imagen inferior |

```html
<info-panel>
  <!-- Contenido propio en lugar de las etiquetas anti-acoso -->
  <h2 style="color:#1e3a5f; font-size:1.6rem; text-align:center; font-weight:bold">
    Horario de Biblioteca
  </h2>
  <p style="color:#374151; text-align:center; margin-top:0.5rem">
    Lunes a viernes: 7am – 9pm<br>
    Sábados: 8am – 5pm
  </p>

  <!-- Ícono personalizado -->
  <span slot="icon">📚</span>

  <!-- Imagen diferente -->
  <img
    slot="image"
    src="../assets/biblioteca.jpg"
    alt="Biblioteca UCR"
    style="width:100%; border-radius:10px; object-fit:cover"
  />
</info-panel>
```

También puedes cambiar solo la imagen sin usar slots, mediante atributos HTML:

```html
<info-panel img-src="../assets/otra-imagen.jpg" img-alt="Descripción"></info-panel>
```

---

## Receta completa — Tema oscuro para ambos componentes

Este ejemplo combina los tres mecanismos para aplicar un tema coherente a toda la escena:

```css
/* css/styles.css */

/* ── Custom Properties ── */
campus-sign {
  --sign-bg:            linear-gradient(180deg, #0f172a, #1e293b);
  --sign-shadow:        0 20px 50px rgba(0, 0, 0, 0.6);
  --sign-item-hover-bg: rgba(248, 113, 113, 0.15);
  --sign-footer-color:  #f87171;
  --sign-arrow-color:   #f87171;
  --sign-pole-bg:       linear-gradient(180deg, #334155, #64748b, #334155);
}

info-panel {
  --panel-bg:           #0f172a;
  --panel-border-color: #334155;
  --panel-border-width: 3px;
  --label-blue-bg:      #0369a1;
  --label-purple-bg:    #6d28d9;
  --message-color:      #e2e8f0;
  --message-accent:     #f87171;
  --icon-bg:            #1e293b;
  --icon-border:        4px solid #334155;
  --image-border:       3px solid #334155;
}

/* ── ::part() para propiedades sin variable ── */
campus-sign::part(container) {
  animation: none;
}

campus-sign::part(item) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

campus-sign::part(footer) {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1.2rem;
}

info-panel::part(panel) {
  animation: none;
}

info-panel::part(label-blue),
info-panel::part(label-purple) {
  transform: rotate(0deg);
}
```

---

## Referencia rápida — ¿Qué mecanismo usar?

| Quiero cambiar... | Mecanismo |
|---|---|
| Colores, tamaños, sombras, fondos, espaciados | CSS Custom Properties |
| `border`, `transform`, `animation`, `font-family` u otras propiedades sin variable | `::part()` |
| El texto, imágenes o estructura HTML interna | Slots |
| Solo la imagen del panel sin tocar JS ni slots | Atributo `img-src` en `<info-panel>` |

---

## Compatibilidad de navegadores

Todos los mecanismos son estándar y funcionan sin polyfills en:

| Navegador | Versión mínima |
|---|---|
| Chrome / Edge | 90+ |
| Firefox | 90+ |
| Safari | 14+ |