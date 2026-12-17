// Escala Humana: una frase del modelo por día, el recordatorio de re-medir y el acceso a la app.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / 86400000;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => { const date = new Date(when), p = {}; for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value; return dayAt(p.year, p.month, p.day); };
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const APP = "https://claude.ai/artifact/KXHGBEUCfznPx1pFGitkLf";
const LEMAS = [
  ["Las personas no son un recurso. Son la organización.", "Las personas no son un recurso."],
  ["Medir sin actuar es parálisis. Actuar sin medir es voluntarismo.", "Medir sin actuar es parálisis."],
  ["No hace falta un departamento de RRHH. Hace falta un método.", "Hace falta un método."],
  ["La claridad precede a la solución.", "La claridad precede a la solución."]];
const STEPS = [["A", "Medición y diagnóstico"], ["B", "Prescripción"], ["C", "Implementación en red"], ["D", "Re-medición a las 6 semanas"]];
const DIMS = ["Estructura y Resultados", "Gestión de Procesos", "Desarrollo del Equipo", "Proyección, Incentivos y Cultura"];
const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const ACCENT = P("#005725", "#86DF9A");
const { t, second, box, root, ground, ink } = system({ ground: P("#99EBAA", "#042F12"), well: P("#7CDD93", "#0D401E"), ink: P("#04270F", "#E7F7E9"), gray: P("#04270FBF", "#E7F7E9B8"), accent: ACCENT, muted: P("#04270FB8", "#E7F7E99E") });

const open = (label, height = 40, font = 15, icon = true, pad = 16) => Link(APP, HStack({ spacing: 6, height, padding: { horizontal: pad }, background: ink, clip: "capsule", maxWidth: "infinity" },
  t(label, font, "semibold", { color: ground }), icon ? Icon("arrow-up-right", { font: 17, weight: "semibold", color: ground }) : null));

widget = {
  layout: 2,
  initialState: {}, refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  render(ctx) {
    const f = ctx.family, n = dayOf(ctx.now, ctx.timeZone), L = LEMAS[((n % 4) + 4) % 4];
    const col = { ...root, align: "leading", spacing: 0 }, gap = m => Spacer({ minLength: m });
    const lema = (i, size, o) => t(L[i], size, "bold", { color: ACCENT, accentable: true, ...LEFT, ...o });
    const head = second("Escala Humana · gestión de personas", 15);
    const stairs = (w, h) => HStack({ spacing: 6, align: "bottom", width: w, height: h }, [0.3, 0.5, 0.7, 0.85, 1].map((s, i) => Capsule({ fill: i === 4 ? ACCENT : { color: ink, opacity: 0.25 }, width: (w - 24) / 5, height: h * s })));
    const steps = VStack({ align: "leading", spacing: 8, ...LEFT }, STEPS.map(([k, s], i) => HStack({ spacing: 12, ...LEFT },
      t(k, 15, "bold", { color: ground, background: i === 3 ? ACCENT : { color: ink, opacity: 0.55 }, cornerRadius: 8, width: 28, height: 28, textAlign: "center" }),
      t(s, 15, i === 3 ? "semibold" : "regular", { ...LEFT }))));
    const dims = box({ ...LEFT, spacing: 6 }, t("Las 4 dimensiones", 15, "semibold"), ...DIMS.map((d, i) => second((i + 1) + ". " + d, 15)));
    if (f === "small") return VStack(col, lema(1, 17, { lineLimit: 4 }), gap(8), open("Escala Humana", 36, 13, false, 8));
    if (f === "medium") return HStack({ ...root, spacing: 12, align: "top" },
      VStack({ align: "leading", spacing: 0, ...FULL }, lema(1, 20, { lineLimit: 3 }), gap(8), open("Escala Humana", 36, 15, false)),
      VStack({ align: "leading", spacing: 6, width: 100 }, stairs(100, 70), second("Re-medí a las 6 semanas", 13, { lineLimit: 2, ...LEFT })));
    if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" },
      VStack({ align: "leading", spacing: 0, ...FULL }, head, lema(0, 28, { lineLimit: 5, padding: { top: 8 } }), gap(16),
        box({ ...LEFT, spacing: 6 }, t("Re-medí a las 6 semanas", 17, "semibold"), second("Escala Humana te dice dónde estás.", 15)), gap(16), open("Abrir el diagnóstico")),
      VStack({ align: "leading", spacing: 16, ...FULL }, steps, dims));
    const xl = f === "extraLarge";
    return VStack(col, head, lema(0, 20, { lineLimit: 4, padding: { top: 6 } }), gap(8), steps, xl ? [gap(16), dims] : null, gap(8), open("Abrir el diagnóstico"));
  },
  extraWide: ctx => widget.render(ctx),
};
