/**
 * KPICard — Componente principal
 *
 * Propiedades:
 *  title      string   Título de la métrica
 *  value      number   Valor a mostrar
 *  change     number   Variación % respecto al dato anterior
 *  trend      'positive'|'negative'|'neutral'  Tendencia
 *  chartType  'line'|'bar'|'none'
 *  state      'default'|'active'|'loading'|'disable'|'focus'
 *  size       'sm'|'md'|'lg'
 *  variant    'default'|'inline'|'gauge'
 *  period     string   Período de tiempo
 *  currency   string   Símbolo moneda ('$','USDT',etc.)
 *  decimals   number   Cantidad de decimales
 *  chartData  number[] Datos para el gráfico
 */

class KPICard {
  /**
   * @param {HTMLElement} container
   * @param {Object} props
   */
  constructor(container, props = {}) {
    this.container = container;
    this.props = Object.assign({
      title:     'Rentabilidad',
      value:     5960.45,
      change:    2.5,
      trend:     'positive',
      chartType: 'line',
      state:     'default',
      size:      'md',
      variant:   'default',
      period:    '',
      currency:  '$',
      decimals:  2,
      chartData: KPICard.generateData('positive'),
    }, props);

    this._hovered  = false;
    this._active   = false;
    this._focused  = false;

    this.render();
    if (this.props.state === 'default') this._bindEvents();
  }

  /* ─── Static helpers ─── */

  static generateData(trend = 'positive', points = 20) {
    const data = [];
    let v = 50 + Math.random() * 20;
    for (let i = 0; i < points; i++) {
      const delta = (Math.random() - (trend === 'positive' ? 0.38 : trend === 'negative' ? 0.62 : 0.5)) * 12;
      v = Math.max(5, Math.min(95, v + delta));
      data.push(v);
    }
    return data;
  }

  static formatValue(value, currency = '$', decimals = 2) {
    const formatted = Number(value).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return `${currency}${formatted}`;
  }

  /* ─── Render ─── */

  render() {
    const { title, value, change, trend, chartType, state, size, variant, currency, decimals, chartData } = this.props;

    const el = document.createElement('div');
    el.className = this._buildClass();
    el.setAttribute('tabindex', state === 'disable' ? '-1' : '0');
    el.setAttribute('role', 'article');
    el.setAttribute('aria-label', `${title}: ${KPICard.formatValue(value, currency, decimals)}`);

    if (variant === 'gauge') {
      el.innerHTML = this._gaugeTemplate();
    } else if (variant === 'inline') {
      el.innerHTML = this._inlineTemplate();
    } else {
      el.innerHTML = this._defaultTemplate();
    }

    // Clear container and mount
    this.container.innerHTML = '';
    this.container.appendChild(el);
    this.el = el;

    // Draw chart after mount
    if (chartType !== 'none' && variant !== 'gauge') {
      requestAnimationFrame(() => this._drawChart());
    }
    if (variant === 'gauge') {
      requestAnimationFrame(() => this._drawGauge());
    }
  }

  _buildClass() {
    const { size, state, variant } = this.props;
    const stateMap = {
      default: 'default',
      active:  'active',
      loading: 'loading',
      disable: 'disabled',
      focus:   'focus',
    };
    const classes = [
      'kpi-card',
      `kpi-card--${size}`,
      `kpi-card--${stateMap[state] || 'default'}`,
    ];
    if (variant === 'inline') classes.push('kpi-card--inline');
    if (variant === 'gauge')  classes.push('kpi-card--gauge');
    return classes.join(' ');
  }

  _infoHTML() {
    const { title, value, change, trend, currency, decimals } = this.props;
    const sign   = trend === 'positive' ? '↑' : trend === 'negative' ? '↓' : '';
    const cls    = `kpi-card__change--${trend}`;
    const absChg = Math.abs(change).toFixed(1);
    return `
      <div class="kpi-card__info">
        <div class="kpi-card__title">${title}</div>
        <div class="kpi-card__value">${KPICard.formatValue(value, currency, decimals)}</div>
        <div class="kpi-card__change ${cls}">
          <span class="kpi-card__change-arrow">${sign}</span>${absChg}%
        </div>
      </div>`;
  }

  _defaultTemplate() {
    const { chartType } = this.props;
    const chartHTML = chartType !== 'none'
      ? `<div class="kpi-card__chart"><canvas></canvas></div>`
      : '';
    return `${this._infoHTML()}${chartHTML}`;
  }

  _inlineTemplate() {
    return `
      ${this._infoHTML()}
      <div class="kpi-card__chart"><canvas></canvas></div>`;
  }

  _gaugeTemplate() {
    const { title } = this.props;
    return `
      <div class="kpi-card__title">${title}</div>
      <div class="kpi-card__gauge-wrap">
        <svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg" id="gauge-svg-${Math.random().toString(36).slice(2)}">
        </svg>
      </div>
      <div class="kpi-card__gauge-label">Moderado</div>
      <div class="kpi-card__sub">Riesgo del Portafolio</div>`;
  }

  /* ─── Chart drawing ─── */

  _drawChart() {
    const canvas = this.el.querySelector('canvas');
    if (!canvas) return;

    const { chartType, trend, chartData } = this.props;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width  || canvas.offsetWidth  || 200;
    const H = rect.height || canvas.offsetHeight || 80;

    canvas.width  = W * window.devicePixelRatio;
    canvas.height = H * window.devicePixelRatio;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';

    const ctx = canvas.getContext('2d');
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const color = trend === 'positive'
      ? '#037C2F'
      : trend === 'negative'
        ? '#B61616'
        : '#888888';

    const data   = chartData;
    const minVal = Math.min(...data);
    const maxVal = Math.max(...data);
    const range  = maxVal - minVal || 1;
    const pad    = { top: 4, bottom: 4, left: 2, right: 2 };

    const toX = (i) => pad.left + (i / (data.length - 1)) * (W - pad.left - pad.right);
    const toY = (v) => H - pad.bottom - ((v - minVal) / range) * (H - pad.top - pad.bottom);

    if (chartType === 'line') {
      // Gradient fill
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, color + '33');
      grad.addColorStop(1, color + '00');

      ctx.beginPath();
      ctx.moveTo(toX(0), toY(data[0]));
      for (let i = 1; i < data.length; i++) {
        const cpX = (toX(i - 1) + toX(i)) / 2;
        ctx.bezierCurveTo(cpX, toY(data[i - 1]), cpX, toY(data[i]), toX(i), toY(data[i]));
      }
      ctx.lineTo(toX(data.length - 1), H);
      ctx.lineTo(toX(0), H);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Line
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(data[0]));
      for (let i = 1; i < data.length; i++) {
        const cpX = (toX(i - 1) + toX(i)) / 2;
        ctx.bezierCurveTo(cpX, toY(data[i - 1]), cpX, toY(data[i]), toX(i), toY(data[i]));
      }
      ctx.strokeStyle = color;
      ctx.lineWidth   = 1.5;
      ctx.lineJoin    = 'round';
      ctx.stroke();

    } else if (chartType === 'bar') {
      const barW   = (W - pad.left - pad.right) / data.length * 0.6;
      const gap    = (W - pad.left - pad.right) / data.length;
      data.forEach((v, i) => {
        const barH = ((v - minVal) / range) * (H - pad.top - pad.bottom);
        const x    = pad.left + i * gap + (gap - barW) / 2;
        const y    = H - pad.bottom - barH;
        ctx.fillStyle = color + 'CC';
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, 2);
        ctx.fill();
      });
    }
  }

  _drawGauge() {
    const svg = this.el.querySelector('svg');
    if (!svg) return;

    // Semi-circle gauge: 0–100, value = 55 (Moderate)
    const value   = 55;
    const W = 80, H = 50;
    const cx = W / 2, cy = H - 2;
    const r  = 34;

    const toRad = (deg) => (deg * Math.PI) / 180;
    const startAngle = 180;
    const endAngle   = 0;

    const arcPath = (start, end, radius) => {
      const s = { x: cx + radius * Math.cos(toRad(start)), y: cy + radius * Math.sin(toRad(start)) };
      const e = { x: cx + radius * Math.cos(toRad(end)),   y: cy + radius * Math.sin(toRad(end))   };
      const large = Math.abs(end - start) > 180 ? 1 : 0;
      return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`;
    };

    // Background track
    const track = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    track.setAttribute('d', arcPath(180, 0, r));
    track.setAttribute('fill', 'none');
    track.setAttribute('stroke', '#E0E0E0');
    track.setAttribute('stroke-width', '8');
    track.setAttribute('stroke-linecap', 'round');

    // Value arc (0–100 mapped to 180–0 degrees)
    const valueAngle = 180 - (value / 100) * 180;
    const valueArc = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    valueArc.setAttribute('d', arcPath(180, valueAngle, r));
    valueArc.setAttribute('fill', 'none');
    valueArc.setAttribute('stroke', '#8D5809');
    valueArc.setAttribute('stroke-width', '8');
    valueArc.setAttribute('stroke-linecap', 'round');

    // Needle
    const needleAngle = toRad(180 - (value / 100) * 180);
    const nx = cx + (r - 4) * Math.cos(needleAngle);
    const ny = cy + (r - 4) * Math.sin(needleAngle);
    const needle = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    needle.setAttribute('x1', cx);
    needle.setAttribute('y1', cy);
    needle.setAttribute('x2', nx);
    needle.setAttribute('y2', ny);
    needle.setAttribute('stroke', '#333');
    needle.setAttribute('stroke-width', '1.5');
    needle.setAttribute('stroke-linecap', 'round');

    // Center dot
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', cx);
    dot.setAttribute('cy', cy);
    dot.setAttribute('r', '3');
    dot.setAttribute('fill', '#333');

    svg.appendChild(track);
    svg.appendChild(valueArc);
    svg.appendChild(needle);
    svg.appendChild(dot);

    // Animate
    const totalLen = valueArc.getTotalLength?.() || 110;
    valueArc.style.strokeDasharray  = totalLen;
    valueArc.style.strokeDashoffset = totalLen;
    valueArc.style.transition = 'stroke-dashoffset 0.8s cubic-bezier(.4,0,.2,1)';
    requestAnimationFrame(() => {
      valueArc.style.strokeDashoffset = '0';
    });
  }

  /* ─── Events ─── */

  _bindEvents() {
    const el = this.el;
    el.addEventListener('mouseenter', () => { el.classList.add('kpi-card--hover'); });
    el.addEventListener('mouseleave', () => { el.classList.remove('kpi-card--hover'); });
    el.addEventListener('mousedown',  () => { el.classList.add('kpi-card--active'); el.classList.remove('kpi-card--hover'); });
    el.addEventListener('mouseup',    () => { el.classList.remove('kpi-card--active'); });
    el.addEventListener('focus',      () => { el.classList.add('kpi-card--focus'); });
    el.addEventListener('blur',       () => { el.classList.remove('kpi-card--focus'); });
  }

  /* ─── Public API ─── */

  /**
   * Update props and re-render
   * @param {Object} newProps
   */
  update(newProps) {
    Object.assign(this.props, newProps);
    this.render();
    if (this.props.state === 'default') this._bindEvents();
  }

  /**
   * Destroy the component
   */
  destroy() {
    this.container.innerHTML = '';
  }
}

window.KPICard = KPICard;
