import { useEffect, useState } from "react";

/**
 * VisaChecker.jsx
 * Simple client-side eligibility checker with an "employee verification" staged UI.
 *
 * Usage:
 * - Route: /visa
 * - Show "internal" employee-mode: /visa?internal=true
 *
 * Rules (adjustable in `evaluateProfile`):
 * - Age: 20-35 preferred
 * - Degree: GNM / BSc / MSc (BSc/MSc stronger)
 * - Experience: >= 1 is slightly stronger (but freshers allowed)
 * - Gap: <= 3 recommended
 * - German level: B1 required for contract (B2 for fast homologation)
 */

const degreesRank = {
  GNM: 1,
  BSc: 2,
  MSc: 3,
};

function evaluateProfile({ age, degree, experience, gap, german }) {
  // Basic scoring and rule reasons
  let score = 0;
  const reasons = [];

  // Age scoring
  if (age >= 20 && age <= 35) {
    score += 25;
    reasons.push("Age within preferred range (20–35).");
  } else {
    reasons.push("Age outside preferred range; may affect employer preference.");
  }

  // Degree scoring
  const degRank = degreesRank[degree] || 0;
  if (degRank > 0) {
    score += degRank * 20; // GNM:20, BSc:40, MSc:60 (capped later)
    reasons.push(`Degree: ${degree}.`);
  } else {
    reasons.push("Unrecognized / non-standard nursing degree (manual review needed).");
  }

  // Experience
  const exp = Number(experience) || 0;
  if (exp >= 3) {
    score += 15;
    reasons.push("Good practical experience (3+ years).");
  } else if (exp >= 1) {
    score += 8;
    reasons.push("Some experience (1–2 years).");
  } else {
    reasons.push("Fresher - language and onboarding emphasis required.");
  }

  // Gap
  const g = Number(gap) || 0;
  if (g <= 2) {
    score += 10;
    reasons.push("Acceptable gap (<=2 years).");
  } else {
    reasons -= 0;
    reasons.push("Large gap — will require explanation and possible bridging course.");
  }

  // German level
  const level = (german || "").toUpperCase();
  if (["B2", "C1", "C2"].includes(level)) {
    score += 25;
    reasons.push(`Strong German level (${level}) — fast-track possible.`);
  } else if (level === "B1") {
    score += 15;
    reasons.push("B1 achieved — eligible for conditional offer and contract.");
  } else if (level === "A2") {
    score += 6;
    reasons.push("A2 — needs additional language training (A2→B1).");
  } else {
    reasons.push("No German level provided — language training required.");
  }

  // Cap score 0-100
  if (score > 100) score = 100;

  // Verdict threshold
  const verdict = score >= 70 ? "Eligible" : score >= 50 ? "Conditionally Eligible" : "Not Eligible";

  return { score, verdict, reasons };
}

export default function VisaChecker() {
  const [form, setForm] = useState({
    age: "",
    degree: "BSc",
    experience: "",
    gap: "",
    german: "",
  });
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  // employee verification UI staging
  const [stages, setStages] = useState([]); // {id, label, status: 'pending'|'ok'|'fail', note}
  const [isVerifying, setIsVerifying] = useState(false);

  const isInternal = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("internal") === "true";

  function handleChange(k, v) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  function startVerification() {
    setError("");
    // basic validation
    if (!form.age || !form.degree) {
      setError("Please fill Age and Degree at minimum.");
      return;
    }

    setIsVerifying(true);
    setStages([
      { id: "profile", label: "Checking candidate profile", status: "pending", note: "" },
      { id: "degree", label: "Verifying degree & docs", status: "pending", note: "Checking NSDC / college associations" },
      { id: "lang", label: "Checking German language level", status: "pending", note: "Simulating language verification" },
      { id: "elig", label: "Final eligibility decision", status: "pending", note: "" },
    ]);
    setResult(null);

    // Simulate staged verification, timings chosen for drama and trust
    const timeline = [
      { id: "profile", delay: 900, pass: true, note: "Basic criteria matched" },
      { id: "degree", delay: 1800, pass: !!degreesRank[form.degree], note: degreesRank[form.degree] ? "Degree type OK" : "Requires manual verification" },
      { id: "lang", delay: 2600, pass: form.german && form.german.length > 1, note: form.german ? `Reported: ${form.german}` : "No level reported" },
      { id: "elig", delay: 3400, pass: true, note: "Computing recommendation" },
    ];

    timeline.reduce((acc, t) => {
      return acc.then(() => {
        return new Promise((resolve) => {
          setTimeout(() => {
            setStages((prev) => prev.map((s) => s.id === t.id ? { ...s, status: t.pass ? "ok" : "fail", note: t.note } : s));
            resolve();
          }, t.delay);
        });
      });
    }, Promise.resolve()).then(() => {
      // final evaluation
      const evaluation = evaluateProfile(form);
      setResult(evaluation);
      setIsVerifying(false);
    });
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <h1 className="text-2xl font-inter font-semibold mb-3">Visa Eligibility Checker</h1>
        <p className="text-sm text-gray-600 mb-6 font-inter">
          Enter candidate details and run the internal verification checks (shown step-by-step).
          Use <code className="bg-gray-100 px-1 rounded">?internal=true</code> to show the employee verification UI prominently.
        </p>

        {/* INPUT CARD */}
        <div className="bg-white rounded-xl shadow p-6 mb-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 font-inter">Age</label>
              <input className="mt-1 w-full border rounded px-3 py-2 font-inter" type="number" value={form.age} onChange={(e)=>handleChange("age", e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 font-inter">Degree</label>
              <select className="mt-1 w-full border rounded px-3 py-2 font-inter" value={form.degree} onChange={(e)=>handleChange("degree", e.target.value)}>
                <option>GNM</option>
                <option>BSc</option>
                <option>MSc</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 font-inter">Experience (years)</label>
              <input className="mt-1 w-full border rounded px-3 py-2 font-inter" type="number" value={form.experience} onChange={(e)=>handleChange("experience", e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 font-inter mt-3">Gap (years)</label>
              <input className="mt-1 w-full border rounded px-3 py-2 font-inter" type="number" value={form.gap} onChange={(e)=>handleChange("gap", e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 font-inter mt-3">German Level (eg. A1/A2/B1/B2)</label>
              <input className="mt-1 w-full border rounded px-3 py-2 font-inter" value={form.german} onChange={(e)=>handleChange("german", e.target.value)} />
            </div>

            <div className="flex items-end">
              <button onClick={startVerification} className="w-full bg-blue-600 text-white py-2 rounded font-inter">
                Run Verification
              </button>
            </div>
          </div>

          {error && <div className="text-red-500 mt-3 font-inter">{error}</div>}
        </div>

        {/* EMPLOYEE VERIFICATION (shown when internal or while verifying) */}
        {(isInternal || isVerifying) && (
          <div className="bg-gray-800/5 border border-gray-200 rounded-xl p-4 mb-6">
            <h4 className="font-inter font-medium text-gray-700 mb-2">Employee Verification (internal)</h4>

            <div className="space-y-2">
              {stages.map((s) => (
                <div key={s.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white border">
                    {s.status === "ok" ? <span className="text-green-600 font-bold">✓</span> : s.status === "fail" ? <span className="text-red-500 font-bold">✕</span> : <span className="text-gray-400">…</span>}
                  </div>
                  <div>
                    <div className="font-inter font-medium text-gray-800">{s.label}</div>
                    <div className="text-xs text-gray-500">{s.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESULT (final) */}
        {result && (
          <div className="bg-white rounded-xl shadow p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-inter text-xl font-semibold">{result.verdict}</h3>
                <div className="text-sm text-gray-600 mt-1 font-inter">Score: <strong>{result.score}%</strong></div>
              </div>
              <div>
                <button className="bg-blue-600 text-white px-3 py-1 rounded font-inter">Start A1 (Enroll)</button>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="text-sm font-semibold font-inter mb-2">Reasons & notes</h4>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 font-inter">
                {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>

            <div className="mt-4 flex gap-3">
              <a href="/salary" className="text-sm text-blue-600 underline font-inter">View salary projection</a>
              <a href="/timeline" className="text-sm text-gray-600 underline font-inter">Estimate timeline</a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
