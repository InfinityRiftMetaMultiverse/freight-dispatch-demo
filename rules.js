// Serverless freight dispatch automation
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Serverless freight dispatch automation",
  technology: "AWS",
  steps: ["Load request", "Validate", "Match a driver", "Read paperwork", "Invoice", "Track"],
  setting: {
    label: "Longest empty drive to pickup",
    min: 20,
    max: 200,
    step: 10,
    value: 100,
    unit: " miles",
  },
};

const samples = [
  {
    id: "L-301",
    in: "Dry van, Dallas pickup, 6 hours of driving",
    at: [32.78, -96.8],
    h: 6,
    q: "van",
  },
  {
    id: "L-302",
    in: "Reefer, Shreveport pickup, 5 hours of driving",
    at: [32.52, -93.75],
    h: 5,
    q: "reefer",
  },
  {
    id: "L-303",
    in: "Dry van, Tulsa pickup, 10 hours of driving",
    at: [36.15, -95.99],
    h: 10,
    q: "van",
  },
  { id: "L-304", in: "Delivery proof with no signature", pod: 1 },
  { id: "L-305", in: "Carrier system timed out twice, then answered", retry: 2 },
];

const decide = (r, k) => {
  if (r.pod) return review("Invoice held", "No signature, so a person checks before billing");
  if (r.retry)
    return done("Status updated on try 3", "Waited 2s, then 4s; the queue kept the message");
  const D = [
      ["Driver A", 32.9, -97.0, 9, "van"],
      ["Driver B", 32.6, -94.7, 8, "reefer"],
      ["Driver C", 35.5, -97.5, 7, "van"],
    ],
    R = (x) => (x * Math.PI) / 180,
    mi = (a, b, c, d) => {
      const h =
        Math.sin(R(c - a) / 2) ** 2 + Math.cos(R(a)) * Math.cos(R(c)) * Math.sin(R(d - b) / 2) ** 2;
      return 7918 * Math.asin(Math.sqrt(h));
    };
  const fit = D.filter((d) => d[4] == r.q)
      .map((d) => ({ n: d[0], m: mi(d[1], d[2], ...r.at), h: d[3] }))
      .sort((a, b) => a.m - b.m),
    ok = fit.find((x) => x.m <= k && x.h >= r.h);
  if (ok)
    return done(
      ok.n + " assigned, " + Math.round(ok.m) + " miles away",
      "Right trailer, enough hours, within " + k + " miles",
    );
  const legal = fit.find((x) => x.h >= r.h);
  return legal
    ? review(
        "Suggest " + legal.n + ", " + Math.round(legal.m) + " miles away",
        "Farther than the " + k + " mile limit",
      )
    : stop("Not assigned", "No driver has " + r.h + " legal hours left");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
