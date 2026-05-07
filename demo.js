/**
 * demo.js — Instancia todas las variantes del KPI Card para la demo
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Helpers ── */
  const mount = (parent, props) => {
    const wrapper = document.createElement('div');
    parent.appendChild(wrapper);
    return new KPICard(wrapper, props);
  };

  const mountLabeled = (parent, props, label) => {
    const col = document.createElement('div');
    col.style.display = 'flex';
    col.style.flexDirection = 'column';
    col.style.alignItems = 'center';
    parent.appendChild(col);
    const wrapper = document.createElement('div');
    col.appendChild(wrapper);
    const lbl = document.createElement('div');
    lbl.className = 'size-label';
    lbl.textContent = label;
    col.appendChild(lbl);
    return new KPICard(wrapper, props);
  };

  /* ══════════════════════════════════════════
     VARIANTES
  ══════════════════════════════════════════ */
  const demoGrid = document.getElementById('demo-grid');

  // Positiva
  mountLabeled(demoGrid, {
    title: 'Rentabilidad',
    value: 5960.45,
    change: 2.5,
    trend: 'positive',
    chartType: 'line',
    size: 'md',
    chartData: KPICard.generateData('positive'),
  }, 'Positiva');

  // Negativa
  mountLabeled(demoGrid, {
    title: 'Rentabilidad',
    value: 5960.45,
    change: -2.5,
    trend: 'negative',
    chartType: 'line',
    size: 'md',
    chartData: KPICard.generateData('negative'),
  }, 'Negativa');

  // Neutral
  mountLabeled(demoGrid, {
    title: 'Rentabilidad',
    value: 0.00,
    change: 0,
    trend: 'neutral',
    chartType: 'line',
    size: 'md',
    chartData: KPICard.generateData('neutral'),
  }, 'Neutral');

  // De línea (inline)
  mountLabeled(demoGrid, {
    title: 'Balance disponible',
    value: 38760.00,
    change: 1.2,
    trend: 'positive',
    chartType: 'line',
    size: 'md',
    variant: 'inline',
    chartData: KPICard.generateData('positive'),
  }, 'De línea');

  // Gauge / Medio círculo
  mountLabeled(demoGrid, {
    title: 'Riesgo del Portafolio',
    value: 0,
    change: 0,
    trend: 'neutral',
    chartType: 'none',
    size: 'md',
    variant: 'gauge',
  }, 'De medio círculo');

  // Bar chart variant
  mountLabeled(demoGrid, {
    title: 'Volumen',
    value: 12480.00,
    change: 5.3,
    trend: 'positive',
    chartType: 'bar',
    size: 'md',
    chartData: KPICard.generateData('positive'),
  }, 'Bar Chart');

  /* ══════════════════════════════════════════
     TAMAÑOS
  ══════════════════════════════════════════ */
  const sizeRow = document.getElementById('size-row');

  mountLabeled(sizeRow, {
    title: 'Rentabilidad',
    value: 5960.45,
    change: 2.5,
    trend: 'positive',
    chartType: 'line',
    size: 'sm',
    chartData: KPICard.generateData('positive'),
  }, 'Pequeño (118px)');

  mountLabeled(sizeRow, {
    title: 'Rentabilidad',
    value: 5960.45,
    change: 2.5,
    trend: 'positive',
    chartType: 'line',
    size: 'md',
    chartData: KPICard.generateData('positive'),
  }, 'Medio (240px)');

  mountLabeled(sizeRow, {
    title: 'Rentabilidad',
    value: 5960.45,
    change: 2.5,
    trend: 'positive',
    chartType: 'line',
    size: 'lg',
    chartData: KPICard.generateData('positive'),
  }, 'Grande (320px)');

  /* ══════════════════════════════════════════
     ESTADOS
  ══════════════════════════════════════════ */
  const statesRow = document.getElementById('states-row');
  const states = [
    { state: 'default',  label: 'Default'      },
    { state: 'active',   label: 'Activo'        },
    { state: 'focus',    label: 'Focus'         },
    { state: 'loading',  label: 'Loading'       },
    { state: 'disable',  label: 'Deshabilitado' },
  ];

  states.forEach(({ state, label }) => {
    mountLabeled(statesRow, {
      title:     'Rentabilidad',
      value:     5960.45,
      change:    2.5,
      trend:     'positive',
      chartType: 'line',
      size:      'md',
      state,
      chartData: KPICard.generateData('positive'),
    }, label);
  });
});
