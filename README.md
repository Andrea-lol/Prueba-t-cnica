# Card Interactiva KPI

Componente reutilizable para visualización de métricas financieras. Construido en **HTML, CSS y JavaScript vanilla** sin dependencias externas.

## Estructura del proyecto

```
kpi-card/
├── index.html     # Demo page
├── styles.css     # Design tokens + estilos del componente
├── kpi-card.js    # Clase KPICard (componente principal)
└── demo.js        # Script de demostración
```

## Uso básico

```html
<div id="my-card"></div>
<script>
  const card = new KPICard(document.getElementById('my-card'), {
    title:     'Rentabilidad',
    value:     5960.45,
    change:    2.5,
    trend:     'positive',   // 'positive' | 'negative' | 'neutral'
    chartType: 'line',       // 'line' | 'bar' | 'none'
    size:      'md',         // 'sm' | 'md' | 'lg'
    state:     'default',    // 'default' | 'active' | 'loading' | 'disable' | 'focus'
    variant:   'default',    // 'default' | 'inline' | 'gauge'
    currency:  '$',
    decimals:  2,
  });
</script>
```

## API pública

| Método              | Descripción                          |
|---------------------|--------------------------------------|
| `update(newProps)`  | Actualiza propiedades y re-renderiza |
| `destroy()`         | Elimina el componente del DOM        |

## Decisiones técnicas

1. **Vanilla JS sin dependencias** — Portabilidad máxima; se integra en cualquier stack.
2. **Canvas 2D para gráficos** — Sin librerías de terceros, curvas Bézier suavizadas con relleno degradado.
3. **CSS Custom Properties** — Todos los tokens (colores, espaciado, bordes) centralizados en `:root`.
4. **Separación de responsabilidades** — `kpi-card.js` (lógica/renderizado) vs `styles.css` (estilos) vs `demo.js` (demostración).
5. **Accesibilidad** — `tabindex`, `role="article"`, `aria-label` con valor legible.
6. **Pixel-perfect** — Tamaños, bordes, radios y colores tomados directamente del design spec.
