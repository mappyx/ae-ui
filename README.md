# AE UI v1.0.0 — The Aesthetic Framework

La librería de interfaces más premium para desarrolladores visionarios. Diseñada para ofrecer una experiencia visual state-of-the-art con un enfoque en la elegancia, el rendimiento y la interactividad inteligente.

## 🚀 Instalación y Uso Rápido

Integra AE UI en tu proyecto en segundos.

```html
<!-- Estilos Core -->
<link rel="stylesheet" href="dist/ae.css">

<!-- Lógica Interactiva (opcional) -->
<script src="dist/ae.umd.js"></script>

<!-- Iconos Recomendados (Lucide) -->
<script src="https://unpkg.com/lucide@latest"></script>
```

---

## 🏗️ Foundations

### Dark Mode Nativo
AE UI soporta cambios de tema automáticos basados en el atributo `data-ae-theme`.

```html
<html data-ae-theme="dark">
```

### Tipografía y Gradientes
Usa fuentes modernas (`Outfit` e `Inter`) con utilidades de gradiente premium.

```html
<h1 class="ae-text-gradient">Diseño de Siguiente Nivel</h1>
```

---

## ⚡ Actions: Botones

Una suite completa de botones para cada necesidad, con efectos de elevación y presión táctil.

### Variantes Semánticas
`.btn-ae-primary`, `.btn-ae-secondary`, `.btn-ae-success`, `.btn-ae-error`, `.btn-ae-warning`, `.btn-ae-info`.

### Variantes de Estilo
- **Solid**: El estándar vibrante.
- **Soft**: Fondos pastel refinados (`.btn-ae-soft-primary`).
- **Outline**: Bordes elegantes y ligeros (`.btn-ae-outline`).
- **Glass**: Estética de vidrio esmerilado (`.btn-ae-glass`).
- **Ghost**: Minimalismo puro (`.btn-ae-ghost`).

### Tamaños
Desde `.btn-ae-sm` hasta `.btn-ae-xl`.

---

## 👤 Identity: Avatars & Badges

### Avatars
Diferentes tamaños y soporte para grupos apilados.
```html
<img src="user.jpg" class="avatar-ae-lg">
<div class="avatar-ae-group">...</div>
```

### Badges
Etiquetas con estilos sólidos, outline o pill.
```html
<span class="badge-ae badge-ae-primary">Pro Member</span>
<span class="badge-ae badge-ae-success badge-ae-pill">Online</span>
```

---

## 📝 Forms Playground

Inputs premium con soporte para etiquetas flotantes y grupos.

### Floating Labels
```html
<div class="input-ae-floating">
    <input type="text" id="user" class="input-ae" placeholder=" ">
    <label for="user">Nombre de Usuario</label>
</div>
```

### Custom Controls
Switches, Checkboxes y Radios rediseñados desde cero.
```html
<label class="switch-ae">
    <input type="checkbox" checked>
    <span class="switch-slider-ae"></span>
</label>
```

---

## 🗺️ Navigation

### Tabs & Segmented
Sistemas de navegación por pestañas con indicadores animados.
```html
<div class="tabs-ae">
    <div class="tab-ae-item active" data-ae-tab="tab1">Overview</div>
    <div class="tab-ae-item" data-ae-tab="tab2">Security</div>
</div>
```

### Steppers & Pagination
Control de procesos y navegación de listas.
```html
<div class="stepper-ae">
    <div class="stepper-ae-item completed">...</div>
    <div class="stepper-ae-item active">...</div>
</div>
```

---

## 🔔 Feedback & Status

### Loading Indicators
Utilidades de carga premium para una UX fluida.
- **Spinners**: `.spinner-ae-dual`, `.spinner-ae-dots`.
- **Skeletons**: Bloques de carga pulsantes con `.skeleton-ae`.
- **Progress**: Barras de progreso con `.progress-ae-bar`.

### Alerts & Results
Avisos semánticos y overlays de confirmación.
```html
<div class="alert-ae alert-ae-success">
    <i data-lucide="check"></i> Operación Exitosa
</div>
```

---

## 🖼️ Overlays & Portals

### Modals & Drawers
Contenedores dinámicos con efectos de desenfoque de fondo.
```html
<!-- Trigger -->
<button data-ae-modal="mi-modal">Abrir</button>

<!-- Modal -->
<div id="mi-modal" class="modal-overlay">
    <div class="modal-ae">...</div>
</div>
```

### Popovers
Menús contextuales ligeros activados por click.
```html
<button data-ae-popover="mi-pop">Info</button>
<div id="mi-pop" class="popover-ae popover-top">...</div>
```

---

## ✨ Effects & Animations

### Scroll Reveal
Añade la clase `.reveal-ae` para animar cualquier elemento al entrar en pantalla.

### Tactile Interactions
- **AE Hover Lift**: `.ae-hover-lift` para elevación suave.
- **AE Click Press**: `.ae-click-press` para feedback táctil de escala.
- **Semantic Glows**: `.ae-glow-success`, `.ae-glow-error`.

---

## 🛠️ JavaScript API

Accede a la instancia global `window.AE` para controlar componentes programáticamente.

### Toasts
```javascript
AE.showToast('Actualizado con éxito', 'success');
```

### Modals & Drawers
```javascript
AE.modal.open('user-modal');
AE.drawer.open('sidebar-left');
```

---

## 📖 Documentación Extendida
Para ejemplos completos de código, consulta el [Playground de Feedback](demo/index.html#feedback) y el resto de secciones en la demo técnica.
