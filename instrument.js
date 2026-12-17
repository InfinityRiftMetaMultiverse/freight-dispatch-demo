const views = {
  "freight-dispatch": [
    "Freight dispatch",
    "Pickup locations",
    "#ffa770",
    "Loads",
    "Reduce the search radius to see which loads lose a driver.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";

  art =
    Array.from(
      { length: 10 },
      (_, j) =>
        line(16 + j * 38, 10, 16 + j * 38, 184, "#283745") +
        line(10, 10 + j * 19, 370, 10 + j * 19, "#283745"),
    ).join("") +
    each((r, i) => {
      if (!r.at) return "";
      const x = 70 + (r.at[1] + 97) * 75,
        y = 163 - (r.at[0] - 32.5) * 36;
      return (
        dot(x, y, 16, tone(i) + "24") +
        dot(x, y, 5, tone(i)) +
        text(x + 10, y - 10, ["Dallas", "Shreveport", "Tulsa"][i])
      );
    }) +
    text(217, 32, k + " mi radius", a);
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
