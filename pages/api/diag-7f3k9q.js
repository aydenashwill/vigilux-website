// TEMPORARY: verifies the Stripe key can create checkout sessions. Removed right after the check.
import handler from "./checkout";
export default async function diag(req, res) {
  const out = {};
  for (const slug of ["sidecar-conversion-kit", "iwb-holster", "qls-compatible-chest-harness"]) {
    const opts = { "sidecar-conversion-kit": { Finish: "Stealth Black" }, "iwb-holster": { Hand: "Right", Finish: "Stealth Black" }, "qls-compatible-chest-harness": { Color: "Black" } }[slug];
    let captured = {};
    const fake = { setHeader() {}, status(c) { captured.code = c; return this; }, json(j) { captured.body = j; return this; } };
    const origErr = console.error; let errMsg = "";
    console.error = (...a) => { errMsg = a.map((x) => (x && x.message) || String(x)).join(" "); };
    await handler({ method: "POST", headers: req.headers, body: { slug, options: opts, quantity: 1 } }, fake);
    console.error = origErr;
    out[slug] = { code: captured.code, ok: Boolean(captured.body && captured.body.url), error: captured.body && captured.body.error, detail: errMsg.slice(0, 400) };
  }
  res.status(200).json(out);
}
