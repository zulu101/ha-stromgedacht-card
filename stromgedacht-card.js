/**
 * StromGedacht Card for Home Assistant
 * Frontend for the StromGedacht integration (https://github.com/V4n1X/ha_stromgedacht)
 *
 * Shows the grid traffic light, a 48 h timeline of upcoming states, the
 * next super green / reduce periods, the best time to consume and a
 * forecast chart (grid load, renewables, residual load, super green threshold).
 *
 * No build step, no external dependencies.
 */

const CARD_VERSION = "1.0.0";
const DOMAIN = "stromgedacht";

// translation_key of the integration's sensors → internal role
const ROLES = {
  state: "status",
  state_short: "status",
  next_super_green: "next_super_green",
  next_reduce_consumption: "next_reduce",
  best_time: "best_time",
  grid_load: "grid_load",
  renewable_energy: "renewable_energy",
  residual_load: "residual_load",
  super_green_threshold: "super_green_threshold",
};

const STATE_CODES = { "-1": "super_green", 1: "green", 3: "orange", 4: "red" };

const STATE_COLORS = {
  super_green: "#00a650",
  green: "#8cc63f",
  orange: "#f39200",
  red: "#e2001a",
  unknown: "#9e9e9e",
};

const SERIES = [
  { role: "grid_load", color: "#3b82c4", type: "line", width: 2 },
  { role: "renewable_energy", color: "#43a047", type: "area", width: 2 },
  { role: "residual_load", color: "#8e5bd0", type: "line", width: 2 },
  { role: "super_green_threshold", color: "#00a650", type: "line", width: 1.5, dash: "5 4" },
];

// Material Design Icons (Apache 2.0) – inlined so the card has no icon dependency
const ICONS = {
  super_green:
    "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z",
  green:
    "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",
  orange: "M13,14H11V10H13M13,18H11V16H13M1,21H23L12,2L1,21Z",
  red: "M11 15H6L13 1V9H18L11 23V15Z",
  unknown:
    "M15.07,11.25L14.17,12.17C13.45,12.89 13,13.5 13,15H11V14.5C11,13.39 11.45,12.39 12.17,11.67L13.41,10.41C13.78,10.05 14,9.55 14,9C14,7.89 13.1,7 12,7A2,2 0 0,0 10,9H8A4,4 0 0,1 12,5A4,4 0 0,1 16,9C16,9.88 15.64,10.67 15.07,11.25M13,19H11V17H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",
  clock:
    "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
};

const I18N = {
  de: {
    title: "StromGedacht",
    states: { super_green: "Supergrün", green: "Grün", orange: "Orange", red: "Rot", unknown: "Unbekannt" },
    descriptions: {
      super_green: "Jetzt Strom nutzen und das Netz unterstützen",
      green: "Normalbetrieb – du musst nichts tun",
      orange: "Verbrauch reduzieren, um Kosten und CO₂ zu sparen",
      red: "Verbrauch reduzieren, um Strommangel zu vermeiden",
      unknown: "Keine Daten verfügbar",
    },
    until: "bis",
    now: "Jetzt",
    today: "Heute",
    tomorrow: "Morgen",
    running_until: "bis {t}",
    in: "in {d}",
    left: "noch {d}",
    next_super_green: "Nächstes Supergrün",
    next_reduce: "Verbrauch reduzieren",
    best_time: "Beste Verbrauchszeit",
    none_super_green: "Keins in Sicht",
    none_reduce: "Nicht geplant",
    none: "–",
    timeline: "Netz-Ampel 48 h",
    forecast: "Prognose",
    series: {
      grid_load: "Netzlast",
      renewable_energy: "Erneuerbare",
      residual_load: "Residuallast",
      super_green_threshold: "Supergrün-Schwelle",
    },
    no_device: "Kein StromGedacht-Gerät gefunden. Bitte in der Kartenkonfiguration ein Gerät wählen.",
    no_forecast: "Für diese Postleitzahl liefert StromGedacht keine Prognose.",
    residual: "Residuallast",
    h: "Std.",
    min: "Min.",
    editor: {
      device_id: "StromGedacht-Gerät",
      title: "Titel (optional)",
      show_status: "Ampel anzeigen",
      show_timeline: "48h-Zeitleiste anzeigen",
      show_planning: "Planung anzeigen (Supergrün, Reduzierung, beste Zeit)",
      show_chart: "Prognose-Diagramm anzeigen",
      hours_to_show: "Diagramm: Stunden in die Zukunft",
      show_state_bands: "Diagramm: Ampel-Zeiträume hinterlegen",
    },
  },
  en: {
    title: "StromGedacht",
    states: { super_green: "Super green", green: "Green", orange: "Orange", red: "Red", unknown: "Unknown" },
    descriptions: {
      super_green: "Use electricity now to support the grid",
      green: "Normal operation – no action required",
      orange: "Reduce consumption to save costs and CO₂",
      red: "Reduce consumption to prevent power shortages",
      unknown: "No data available",
    },
    until: "until",
    now: "Now",
    today: "Today",
    tomorrow: "Tomorrow",
    running_until: "until {t}",
    in: "in {d}",
    left: "{d} left",
    next_super_green: "Next super green",
    next_reduce: "Reduce consumption",
    best_time: "Best time to consume",
    none_super_green: "None ahead",
    none_reduce: "Not scheduled",
    none: "–",
    timeline: "Grid light 48 h",
    forecast: "Forecast",
    series: {
      grid_load: "Grid load",
      renewable_energy: "Renewables",
      residual_load: "Residual load",
      super_green_threshold: "Super green threshold",
    },
    no_device: "No StromGedacht device found. Please select a device in the card configuration.",
    no_forecast: "StromGedacht provides no forecast for this zip code.",
    residual: "Residual load",
    h: "h",
    min: "min",
    editor: {
      device_id: "StromGedacht device",
      title: "Title (optional)",
      show_status: "Show traffic light",
      show_timeline: "Show 48 h timeline",
      show_planning: "Show planning (super green, reduce, best time)",
      show_chart: "Show forecast chart",
      hours_to_show: "Chart: hours into the future",
      show_state_bands: "Chart: shade traffic light periods",
    },
  },
};

const DEFAULTS = {
  show_status: true,
  show_timeline: true,
  show_planning: true,
  show_chart: true,
  show_state_bands: true,
  hours_to_show: 0, // 0 = whole forecast
};

const HOUR = 3600 * 1000;

/* ---------------------------------------------------------------- helpers */

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const parseDate = (v) => {
  if (!v || typeof v !== "string") return null;
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
};

const svgIcon = (path, size = 24) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;

function niceTicks(min, max, count = 4) {
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return { lo, hi, ticks };
}

/** Merge consecutive equal states, return [{start, end, state}] */
function statePeriods(futureStates) {
  const out = [];
  for (const item of futureStates || []) {
    const start = parseDate(item.from);
    const end = parseDate(item.to);
    const state = STATE_CODES[item.state];
    if (!start || !end || !state) continue;
    const last = out[out.length - 1];
    if (last && last.state === state && last.end >= start) last.end = end;
    else out.push({ start, end, state });
  }
  return out;
}

function fireEvent(node, type, detail) {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

/* ------------------------------------------------------------------ card */

class StromGedachtCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hidden = new Set();
    this._width = 0;
  }

  static getConfigElement() {
    return document.createElement("stromgedacht-card-editor");
  }

  static getStubConfig(hass) {
    const entry = Object.values(hass.entities || {}).find((e) => e.platform === DOMAIN && e.device_id);
    return entry ? { device_id: entry.device_id } : {};
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { ...DEFAULTS, ...config };
    this._refs = null;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    // HA replaces a state object whenever it changes, so comparing the
    // objects is enough to skip renders for unrelated entity updates
    const ents = this._resolveEntities();
    const refs = [hass.locale, hass.language, ...Object.values(ents).map((id) => hass.states[id])];
    const prev = this._refs;
    if (!prev || prev.length !== refs.length || refs.some((r, i) => r !== prev[i])) {
      this._refs = refs;
      this._render();
    }
  }

  get hass() {
    return this._hass;
  }

  connectedCallback() {
    // keep the "now" marker and relative times fresh
    this._timer = setInterval(() => this._render(), 60 * 1000);
    if (!this._ro) {
      this._ro = new ResizeObserver((entries) => {
        const w = Math.round(entries[0].contentRect.width);
        if (w && Math.abs(w - this._width) > 2) {
          this._width = w;
          this._renderChart();
        }
      });
    }
    this._observeChart();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    this._ro?.disconnect();
  }

  getCardSize() {
    const c = this._config || DEFAULTS;
    return 1 + (c.show_status ? 2 : 0) + (c.show_timeline ? 1 : 0) + (c.show_planning ? 2 : 0) + (c.show_chart ? 4 : 0);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  /* -------------------------------------------------------- data access */

  get _t() {
    const lang = (this._hass?.locale?.language || this._hass?.language || "en").slice(0, 2);
    return I18N[lang] || I18N.en;
  }

  get _lang() {
    return this._hass?.locale?.language || this._hass?.language || "en";
  }

  get _tz() {
    // respect the user's "use server or local time zone" profile setting
    if (this._hass?.locale?.time_zone === "local") return undefined;
    return this._hass?.config?.time_zone || undefined;
  }

  _resolveEntities() {
    const hass = this._hass;
    const cfg = this._config || {};
    const result = {};
    if (!hass) return result;

    let deviceId = cfg.device_id;
    if (!deviceId && cfg.entity) deviceId = hass.entities?.[cfg.entity]?.device_id;

    if (deviceId && hass.entities) {
      for (const e of Object.values(hass.entities)) {
        if (e.device_id !== deviceId || e.platform !== DOMAIN) continue;
        const role = ROLES[e.translation_key];
        if (role) result[role] = e.entity_id;
      }
    }
    if (cfg.entity) result.status = cfg.entity;
    // explicit overrides (e.g. for setups without entity registry info)
    for (const [role, id] of Object.entries(cfg.entities || {})) result[role] = id;
    this._entities = result;
    return result;
  }

  _state(role) {
    const id = this._entities?.[role];
    return id ? this._hass.states[id] : undefined;
  }

  /* --------------------------------------------------------- formatting */

  _fmtTime(d) {
    return new Intl.DateTimeFormat(this._lang, { hour: "2-digit", minute: "2-digit", timeZone: this._tz }).format(d);
  }

  _dayKey(d) {
    return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: this._tz }).format(d);
  }

  _hourOf(d) {
    const p = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: this._tz }).formatToParts(d);
    return Number(p.find((x) => x.type === "hour")?.value);
  }

  _fmtDay(d) {
    const now = new Date();
    const key = this._dayKey(d);
    if (key === this._dayKey(now)) return this._t.today;
    if (key === this._dayKey(new Date(now.getTime() + 24 * HOUR))) return this._t.tomorrow;
    return new Intl.DateTimeFormat(this._lang, { weekday: "short", timeZone: this._tz }).format(d);
  }

  _fmtDayTime(d) {
    if (this._dayKey(d) === this._dayKey(new Date())) return this._fmtTime(d);
    return `${this._fmtDay(d)} ${this._fmtTime(d)}`;
  }

  _fmtDuration(ms) {
    const t = this._t;
    const mins = Math.max(0, Math.round(ms / 60000));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} ${t.min}`;
    if (m === 0 || h >= 10) return `${h} ${t.h}`;
    return `${h} ${t.h} ${m} ${t.min}`;
  }

  _fmtMW(v) {
    return `${new Intl.NumberFormat(this._lang, { maximumFractionDigits: 0 }).format(v)} MW`;
  }

  /* ------------------------------------------------------------- render */

  _render() {
    if (!this._config || !this._hass) return;
    const t = this._t;
    const c = this._config;
    this._resolveEntities();
    const status = this._state("status");

    let body;
    if (!status) {
      body = `<div class="warning">${esc(t.no_device)}</div>`;
    } else {
      body = [
        c.show_status ? this._renderStatus(status) : "",
        c.show_timeline ? this._renderTimeline(status) : "",
        c.show_planning ? this._renderPlanning() : "",
        c.show_chart ? `<div class="section chart-section"><div class="chart"></div></div>` : "",
      ].join("");
    }

    const title = c.title ?? "";
    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>
      <ha-card>
        ${title ? `<div class="card-header">${esc(title)}</div>` : ""}
        <div class="content">${body}</div>
      </ha-card>`;

    this.shadowRoot.querySelector(".status")?.addEventListener("click", () =>
      fireEvent(this, "hass-more-info", { entityId: this._entities.status })
    );
    this.shadowRoot.querySelectorAll(".plan[data-entity]").forEach((el) =>
      el.addEventListener("click", () => fireEvent(this, "hass-more-info", { entityId: el.dataset.entity }))
    );

    this._observeChart();
    this._renderChart();
  }

  _observeChart() {
    const chart = this.shadowRoot.querySelector(".chart");
    if (chart && this._ro) {
      this._ro.disconnect();
      this._ro.observe(chart);
      const w = Math.round(chart.getBoundingClientRect().width);
      if (w) this._width = w;
    }
  }

  _renderStatus(status) {
    const t = this._t;
    const state = STATE_COLORS[status.state] ? status.state : "unknown";
    const color = STATE_COLORS[state];
    const zip = status.attributes.zip_code;

    // how long does the current state last?
    const now = new Date();
    const current = statePeriods(status.attributes.future_states).find((p) => p.start <= now && p.end > now);
    let until = "";
    if (current && current.state === state && current.end - now < 47 * HOUR) {
      until = `${t.until} ${this._fmtDayTime(current.end)}`;
    }

    return `
      <div class="section status" style="--state-color:${color}" role="button" tabindex="0">
        <div class="badge">${svgIcon(ICONS[state], 30)}</div>
        <div class="status-text">
          <div class="status-head">
            <span class="status-name">${esc(t.states[state])}</span>
            ${until ? `<span class="status-until">${esc(until)}</span>` : ""}
          </div>
          <div class="status-desc">${esc(t.descriptions[state])}</div>
        </div>
        <div class="status-meta">
          <div class="brand">${esc(this._config.title ? "" : t.title)}</div>
          ${zip ? `<div class="zip">PLZ ${esc(zip)}</div>` : ""}
        </div>
      </div>`;
  }

  _renderTimeline(status) {
    const t = this._t;
    const now = new Date();
    const start = now;
    const periods = statePeriods(status.attributes.future_states).filter((p) => p.end > start);
    if (!periods.length) return "";
    const end = new Date(Math.min(periods[periods.length - 1].end.getTime(), start.getTime() + 48 * HOUR));
    const span = end - start;
    if (span <= 0) return "";
    const pct = (d) => ((Math.min(Math.max(d, start), end) - start) / span) * 100;

    const segs = periods
      .filter((p) => p.start < end)
      .map((p) => {
        const l = pct(p.start);
        const w = pct(p.end) - l;
        const label = `${t.states[p.state]}: ${this._fmtDayTime(p.start < start ? start : p.start)} – ${this._fmtDayTime(p.end)}`;
        return `<div class="seg" style="left:${l}%;width:${w}%;background:${STATE_COLORS[p.state]}" title="${esc(label)}"></div>`;
      })
      .join("");

    // ticks every 6 hours, day separators at midnight
    let ticks = "";
    const first = new Date(Math.ceil(start.getTime() / HOUR) * HOUR);
    for (let d = first; d < end; d = new Date(d.getTime() + HOUR)) {
      const h = this._hourOf(d);
      if (h % 6 !== 0) continue;
      const left = pct(d);
      if (left < 9 || left > 93) continue;
      const midnight = h === 0;
      ticks += `<div class="tick${midnight ? " day" : ""}" style="left:${left}%">
        <span>${esc(midnight ? this._fmtDay(d) : this._fmtTime(d))}</span></div>`;
    }

    return `
      <div class="section">
        <div class="section-title">${esc(t.timeline)}</div>
        <div class="timeline">
          <div class="bar">${segs}</div>
          <div class="ticks"><div class="tick now" style="left:0"><span>${esc(t.now)}</span></div>${ticks}</div>
        </div>
      </div>`;
  }

  _periodText(stateObj, noneText) {
    const t = this._t;
    if (!stateObj) return null;
    const start = parseDate(stateObj.state);
    const end = parseDate(stateObj.attributes.end);
    const now = new Date();
    if (!start) return { main: noneText, sub: "", muted: true };
    if (start <= now) {
      return {
        main: t.running_until.replace("{t}", end ? this._fmtDayTime(end) : "?"),
        sub: end ? t.left.replace("{d}", this._fmtDuration(end - now)) : "",
        active: true,
      };
    }
    return {
      main: `${this._fmtDayTime(start)}${end ? ` – ${this._fmtTime(end)}` : ""}`,
      sub: t.in.replace("{d}", this._fmtDuration(start - now)),
    };
  }

  _renderPlanning() {
    const t = this._t;
    const items = [];

    const sg = this._state("next_super_green");
    const sgText = this._periodText(sg, t.none_super_green);
    if (sgText) {
      items.push(this._planItem("super_green", t.next_super_green, sgText, STATE_COLORS.super_green, this._entities.next_super_green));
    }

    const red = this._state("next_reduce");
    const redText = this._periodText(red, t.none_reduce);
    if (redText) {
      const s = red.attributes.state === "red" ? "red" : "orange";
      items.push(this._planItem(s, t.next_reduce, redText, STATE_COLORS[s], this._entities.next_reduce));
    }

    const best = this._state("best_time");
    if (best) {
      const d = parseDate(best.state);
      const now = new Date();
      const text = d
        ? {
            main: this._fmtDayTime(d),
            sub:
              (d > now ? t.in.replace("{d}", this._fmtDuration(d - now)) + " · " : "") +
              (best.attributes.residual_load != null ? `${this._fmtMW(best.attributes.residual_load)}` : ""),
            active: d <= now && now - d < 15 * 60 * 1000,
          }
        : { main: t.none, sub: "", muted: true };
      items.push(this._planItem("clock", t.best_time, text, "var(--primary-color, #03a9f4)", this._entities.best_time));
    }

    if (!items.length) return "";
    return `<div class="section planning">${items.join("")}</div>`;
  }

  _planItem(icon, label, text, color, entity) {
    return `
      <div class="plan${text.muted ? " muted" : ""}${text.active ? " active" : ""}" style="--plan-color:${color}" data-entity="${esc(entity)}" role="button" tabindex="0">
        <div class="plan-icon">${svgIcon(ICONS[icon], 18)}</div>
        <div class="plan-body">
          <div class="plan-label">${esc(label)}</div>
          <div class="plan-main">${esc(text.main)}</div>
          ${text.sub ? `<div class="plan-sub">${esc(text.sub)}</div>` : ""}
        </div>
      </div>`;
  }

  /* -------------------------------------------------------------- chart */

  _chartData() {
    const now = Date.now();
    const hours = Number(this._config.hours_to_show) || 0;
    const series = [];
    for (const def of SERIES) {
      const st = this._state(def.role);
      if (!st || !Array.isArray(st.attributes.data_series)) continue;
      const pts = st.attributes.data_series
        .map((e) => [parseDate(e.dateTime)?.getTime(), Number(e.value)])
        .filter(([x, y]) => x && Number.isFinite(y))
        .filter(([x]) => !hours || x <= now + hours * HOUR);
      if (pts.length) series.push({ ...def, pts, entity: this._entities[def.role] });
    }
    return series;
  }

  _renderChart() {
    const box = this.shadowRoot?.querySelector(".chart");
    if (!box) return;
    const t = this._t;
    const series = this._chartData();
    if (!series.length) {
      box.innerHTML = `<div class="section-title">${esc(t.forecast)}</div><div class="hint">${esc(t.no_forecast)}</div>`;
      return;
    }

    const W = this._width || box.getBoundingClientRect().width || 400;
    const H = 190;
    const m = { l: 44, r: 8, t: 8, b: 22 };
    const iw = W - m.l - m.r;
    const ih = H - m.t - m.b;

    const visible = series.filter((s) => !this._hidden.has(s.role));
    const allPts = series.flatMap((s) => s.pts);
    const x0 = Math.min(...allPts.map((p) => p[0]));
    const x1 = Math.max(...allPts.map((p) => p[0]));
    const yPts = (visible.length ? visible : series).flatMap((s) => s.pts.map((p) => p[1]));
    const { lo, hi, ticks } = niceTicks(Math.min(0, ...yPts), Math.max(...yPts));

    const sx = (x) => m.l + ((x - x0) / (x1 - x0 || 1)) * iw;
    const sy = (y) => m.t + ih - ((y - lo) / (hi - lo || 1)) * ih;
    const fmtAxis = (v) =>
      v === 0
        ? "0"
        : Math.abs(hi) >= 10000
        ? `${new Intl.NumberFormat(this._lang, { maximumFractionDigits: 1 }).format(v / 1000)}k`
        : new Intl.NumberFormat(this._lang).format(v);

    let svg = "";

    // traffic light periods as background bands
    const status = this._state("status");
    if (this._config.show_state_bands && status) {
      for (const p of statePeriods(status.attributes.future_states)) {
        if (p.state === "green") continue;
        const a = Math.max(p.start.getTime(), x0);
        const b = Math.min(p.end.getTime(), x1);
        if (b <= a) continue;
        svg += `<rect x="${sx(a)}" y="${m.t}" width="${sx(b) - sx(a)}" height="${ih}" fill="${STATE_COLORS[p.state]}" opacity="0.12"/>`;
        svg += `<rect x="${sx(a)}" y="${m.t + ih - 3}" width="${sx(b) - sx(a)}" height="3" fill="${STATE_COLORS[p.state]}" opacity="0.8"/>`;
      }
    }

    // y grid
    for (const v of ticks) {
      const y = sy(v);
      svg += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}"/>`;
      svg += `<text class="axis" x="${m.l - 6}" y="${y + 3.5}" text-anchor="end">${esc(fmtAxis(v))}</text>`;
    }

    // x ticks every 6 h (every 3 h on wide cards)
    const every = iw / ((x1 - x0) / HOUR) > 22 ? 3 : 6;
    for (let x = Math.ceil(x0 / HOUR) * HOUR; x <= x1; x += HOUR) {
      const d = new Date(x);
      const h = this._hourOf(d);
      if (h % every !== 0) continue;
      const px = sx(x);
      const label = h === 0 ? this._fmtDay(d) : this._fmtTime(d);
      svg += `<line class="grid${h === 0 ? " midnight" : ""}" x1="${px}" x2="${px}" y1="${m.t}" y2="${m.t + ih}"/>`;
      if (px > m.l + 14 && px < W - m.r - 14)
        svg += `<text class="axis${h === 0 ? " strong" : ""}" x="${px}" y="${H - 6}" text-anchor="middle">${esc(label)}</text>`;
    }

    // series
    for (const s of visible) {
      const d = s.pts.map((p, i) => `${i ? "L" : "M"}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join("");
      if (s.type === "area") {
        const base = sy(Math.max(lo, 0));
        const area = `${d}L${sx(s.pts[s.pts.length - 1][0]).toFixed(1)},${base}L${sx(s.pts[0][0]).toFixed(1)},${base}Z`;
        svg += `<path d="${area}" fill="${s.color}" opacity="0.15"/>`;
      }
      svg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.width}" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ` stroke-dasharray="${s.dash}"` : ""}/>`;
    }

    // now marker
    const now = Date.now();
    if (now >= x0 && now <= x1) {
      const px = sx(now);
      svg += `<line class="now-line" x1="${px}" x2="${px}" y1="${m.t}" y2="${m.t + ih}"/>`;
      svg += `<text class="now-label" x="${px + 4}" y="${m.t + 10}">${esc(t.now)}</text>`;
    }

    svg += `<g class="hover" style="display:none"><line class="hover-line" y1="${m.t}" y2="${m.t + ih}"/>${visible
      .map((s) => `<circle r="3.5" fill="${s.color}" data-role="${s.role}"/>`)
      .join("")}</g>`;

    const legend = series
      .map(
        (s) => `<button class="legend-item${this._hidden.has(s.role) ? " off" : ""}" data-role="${s.role}">
          <span class="swatch${s.dash ? " dashed" : ""}" style="--c:${s.color}"></span>${esc(t.series[s.role])}</button>`
      )
      .join("");

    box.innerHTML = `
      <div class="section-title">${esc(t.forecast)} <span class="unit">MW</span></div>
      <div class="plot">
        <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${svg}<rect class="overlay" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg>
        <div class="tooltip" style="display:none"></div>
      </div>
      <div class="legend">${legend}</div>`;

    box.querySelectorAll(".legend-item").forEach((el) =>
      el.addEventListener("click", () => {
        const r = el.dataset.role;
        if (this._hidden.has(r)) this._hidden.delete(r);
        else if (this._hidden.size < series.length - 1) this._hidden.add(r);
        this._renderChart();
      })
    );

    // hover / touch tooltip
    const overlay = box.querySelector(".overlay");
    const hover = box.querySelector(".hover");
    const tip = box.querySelector(".tooltip");
    const xs = (visible[0] || series[0]).pts.map((p) => p[0]);
    const move = (ev) => {
      const rect = overlay.ownerSVGElement.getBoundingClientRect();
      const px = ev.clientX - rect.left;
      const tx = x0 + ((px - m.l) / iw) * (x1 - x0);
      let idx = 0;
      for (let i = 1; i < xs.length; i++) if (Math.abs(xs[i] - tx) < Math.abs(xs[idx] - tx)) idx = i;
      const x = xs[idx];
      const hx = sx(x);
      hover.style.display = "";
      hover.querySelector("line").setAttribute("x1", hx);
      hover.querySelector("line").setAttribute("x2", hx);
      let rows = "";
      for (const s of visible) {
        const p = s.pts.find((q) => q[0] === x);
        const c = hover.querySelector(`circle[data-role="${s.role}"]`);
        if (!p) {
          c.style.display = "none";
          continue;
        }
        c.style.display = "";
        c.setAttribute("cx", hx);
        c.setAttribute("cy", sy(p[1]));
        rows += `<div class="tip-row"><span class="swatch" style="--c:${s.color}"></span><span>${esc(t.series[s.role])}</span><b>${esc(this._fmtMW(p[1]))}</b></div>`;
      }
      tip.innerHTML = `<div class="tip-time">${esc(this._fmtDayTime(new Date(x)))}</div>${rows}`;
      tip.style.display = "";
      const tw = tip.offsetWidth;
      // beside the crosshair so the hovered points stay visible
      tip.style.left = `${hx + 12 + tw <= W ? hx + 12 : Math.max(hx - 12 - tw, 0)}px`;
    };
    const leave = () => {
      hover.style.display = "none";
      tip.style.display = "none";
    };
    overlay.addEventListener("pointermove", move);
    overlay.addEventListener("pointerdown", move);
    overlay.addEventListener("pointerleave", leave);
  }
}

const STYLES = `
  :host { display: block; }
  ha-card { overflow: hidden; height: 100%; box-sizing: border-box; }
  .card-header { padding: 16px 16px 0; font-size: 20px; font-weight: 500; color: var(--ha-card-header-color, var(--primary-text-color)); }
  .content { padding: 16px; display: flex; flex-direction: column; gap: 18px; }
  .warning { color: var(--warning-color, #ffa600); }
  .hint { color: var(--secondary-text-color); font-size: 14px; }
  .section-title { font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--secondary-text-color); margin-bottom: 8px; }
  .section-title .unit { font-weight: 400; text-transform: none; letter-spacing: 0; }

  /* status */
  .status { display: flex; align-items: center; gap: 14px; cursor: pointer; padding: 12px; margin: -4px; border-radius: 14px;
    background: color-mix(in srgb, var(--state-color) 12%, transparent); }
  .badge { flex: none; width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; color: #fff;
    background: var(--state-color); box-shadow: 0 0 0 5px color-mix(in srgb, var(--state-color) 25%, transparent); }
  .status-text { flex: 1; min-width: 0; }
  .status-head { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
  .status-name { font-size: 22px; font-weight: 600; color: var(--primary-text-color); }
  .status-until { font-size: 13px; color: var(--secondary-text-color); }
  .status-desc { font-size: 14px; color: var(--secondary-text-color); margin-top: 2px; }
  .status-meta { flex: none; text-align: right; font-size: 12px; color: var(--secondary-text-color); align-self: flex-start; }
  .brand { font-weight: 600; }

  /* timeline */
  .timeline { position: relative; }
  .bar { position: relative; height: 16px; border-radius: 8px; overflow: hidden; background: var(--divider-color, #e0e0e0); }
  .seg { position: absolute; top: 0; bottom: 0; }
  .seg + .seg { box-shadow: inset 1px 0 0 rgba(255,255,255,.6); }
  .ticks { position: relative; height: 22px; }
  .tick { position: absolute; top: 0; height: 22px; border-left: 1px solid var(--divider-color, #ccc); }
  .tick span { position: absolute; top: 5px; left: 3px; font-size: 11px; white-space: nowrap; color: var(--secondary-text-color); }
  .tick.day { border-left: 2px solid var(--secondary-text-color); }
  .tick.day span { font-weight: 600; color: var(--primary-text-color); }
  .tick.now { border-left: 2px solid var(--primary-text-color); }
  .tick.now span { left: 3px; font-weight: 600; color: var(--primary-text-color); }

  /* planning */
  .planning { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
  .plan { display: flex; gap: 10px; padding: 10px; border-radius: 12px; cursor: pointer;
    background: var(--secondary-background-color, rgba(127,127,127,.08)); border: 1px solid transparent; }
  .plan.active { border-color: var(--plan-color); background: color-mix(in srgb, var(--plan-color) 12%, transparent); }
  .plan-icon { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center;
    color: var(--plan-color); background: color-mix(in srgb, var(--plan-color) 16%, transparent); }
  .plan.muted .plan-icon { color: var(--disabled-text-color, #9e9e9e); background: var(--divider-color, rgba(127,127,127,.15)); }
  .plan-body { min-width: 0; }
  .plan-label { font-size: 12px; color: var(--secondary-text-color); }
  .plan-main { font-size: 15px; font-weight: 600; color: var(--primary-text-color); }
  .plan.muted .plan-main { font-weight: 400; color: var(--secondary-text-color); }
  .plan-sub { font-size: 12px; color: var(--secondary-text-color); }

  /* chart */
  .plot { position: relative; }
  .plot svg { display: block; overflow: visible; touch-action: pan-y; }
  .grid { stroke: var(--divider-color, #e0e0e0); stroke-width: 1; }
  .grid.midnight { stroke: var(--secondary-text-color); stroke-opacity: .5; stroke-dasharray: 2 3; }
  .axis { font-size: 10.5px; fill: var(--secondary-text-color); font-family: inherit; }
  .axis.strong { font-weight: 600; fill: var(--primary-text-color); }
  .now-line { stroke: var(--primary-text-color); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .now-label { font-size: 10.5px; font-weight: 600; fill: var(--primary-text-color); }
  .hover-line { stroke: var(--secondary-text-color); stroke-width: 1; }
  .hover circle { stroke: var(--card-background-color, #fff); stroke-width: 1.5; }
  .tooltip { position: absolute; top: 0; pointer-events: none; padding: 8px 10px; border-radius: 8px; font-size: 12px;
    background: var(--card-background-color, #fff); color: var(--primary-text-color);
    box-shadow: 0 2px 10px rgba(0,0,0,.2); border: 1px solid var(--divider-color, #e0e0e0); white-space: nowrap; z-index: 1; }
  .tip-time { font-weight: 600; margin-bottom: 4px; }
  .tip-row { display: grid; grid-template-columns: auto 1fr auto; gap: 6px; align-items: center; }
  .tip-row b { font-variant-numeric: tabular-nums; margin-left: 8px; }
  .legend { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 6px; }
  .legend-item { display: inline-flex; align-items: center; gap: 6px; border: 0; background: none; padding: 2px 0; cursor: pointer;
    font: inherit; font-size: 12px; color: var(--primary-text-color); }
  .legend-item.off { opacity: .4; text-decoration: line-through; }
  .swatch { width: 14px; height: 3px; border-radius: 2px; background: var(--c); display: inline-block; }
  .swatch.dashed { background: repeating-linear-gradient(90deg, var(--c) 0 4px, transparent 4px 7px); }

  @media (max-width: 420px) {
    .status-meta { display: none; }
    .status-name { font-size: 19px; }
  }
`;

/* ---------------------------------------------------------------- editor */

class StromGedachtCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    else this._render();
  }

  _render() {
    if (!this._hass || !this._config) return;
    const lang = (this._hass.locale?.language || this._hass.language || "en").slice(0, 2);
    const labels = (I18N[lang] || I18N.en).editor;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) => labels[s.name] || s.name;
      this._form.addEventListener("value-changed", (ev) => {
        this._config = ev.detail.value;
        fireEvent(this, "config-changed", { config: this._config });
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = [
      { name: "device_id", selector: { device: { integration: DOMAIN } } },
      { name: "title", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "show_status", selector: { boolean: {} } },
          { name: "show_timeline", selector: { boolean: {} } },
          { name: "show_planning", selector: { boolean: {} } },
          { name: "show_chart", selector: { boolean: {} } },
        ],
      },
      { name: "show_state_bands", selector: { boolean: {} } },
      { name: "hours_to_show", selector: { number: { min: 0, max: 48, step: 1, mode: "slider", unit_of_measurement: "h" } } },
    ];
    this._form.data = { ...DEFAULTS, ...this._config };
  }
}

customElements.define("stromgedacht-card", StromGedachtCard);
customElements.define("stromgedacht-card-editor", StromGedachtCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "stromgedacht-card",
  name: "StromGedacht Card",
  description: "Netz-Ampel, 48h-Vorschau, Planung und Prognose-Diagramm für StromGedacht",
  preview: true,
  documentationURL: "https://github.com/zulu101/ha-stromgedacht-card",
});

console.info(`%c STROMGEDACHT-CARD %c ${CARD_VERSION} `, "color:#fff;background:#00a650;font-weight:700", "color:#00a650;background:#fff");
