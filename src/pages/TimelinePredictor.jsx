import { useState } from "react";


// Utility to add months
function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function formatDate(date) {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function TimelinePredictor() {
  const [germanLevel, setGermanLevel] = useState("");
  const [documentsReady, setDocumentsReady] = useState("no");
  const [result, setResult] = useState(null);

  function calculateTimeline() {
    if (!germanLevel) return;

    const today = new Date();

    // Duration assumptions
    let monthsGerman = 0;

    switch (germanLevel.toUpperCase()) {
      case "A1":
        monthsGerman = 6; // A1 → A2 → B1
        break;
      case "A2":
        monthsGerman = 4; // A2 → B1
        break;
      case "B1":
        monthsGerman = 1; // Minor polishing
        break;
      case "B2":
        monthsGerman = 0; // Ready
        break;
      default:
        monthsGerman = 7; // No info → worst-case A1 → B1
        break;
    }

    const languageCompletion = addMonths(today, monthsGerman);
    const documentPrep = addMonths(languageCompletion, documentsReady === "yes" ? 0 : 1); // 1 extra month if docs incomplete
    const interviewMonth = addMonths(documentPrep, 1);
    const offerLetter = addMonths(interviewMonth, 1);
    const visaFiling = addMonths(offerLetter, 1);
    const visaApproval = addMonths(visaFiling, 2);
    const germanyArrival = addMonths(visaApproval, 1);

    const steps = [
  { label: "Language Completion", done: true },
  { label: "Documents Ready", done: documentsReady === "yes" },
  { label: "Interview", done: true },
  { label: "Offer Letter", done: true },
  { label: "Visa Filing", done: true },
  { label: "Visa Approval", done: true },
  { label: "Germany Arrival", done: true },
];

    setResult({
      today: formatDate(today),
      languageCompletion: formatDate(languageCompletion),
      documentPrep: formatDate(documentPrep),
      interviewMonth: formatDate(interviewMonth),
      offerLetter: formatDate(offerLetter),
      visaFiling: formatDate(visaFiling),
      visaApproval: formatDate(visaApproval),
      germanyArrival: formatDate(germanyArrival),
      totalMonths:
        monthsGerman +
        (documentsReady === "yes" ? 0 : 1) +
        1 +
        1 +
        1 +
        2 +
        1,
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10 flex flex-col items-center">
      <h1 className="text-3xl font-inter font-semibold text-gray-800 mb-8">
        Germany Timeline Predictor
      </h1>

      {/* INPUT CARD */}
      <div className="bg-white shadow-xl rounded-xl p-8 border border-gray-200 max-w-xl w-full">
        <div className="mb-6">
          <label className="font-inter text-sm font-medium text-gray-700">
            Current German Level
          </label>
          <select
            className="mt-2 w-full border rounded-lg px-3 py-2 font-inter"
            value={germanLevel}
            onChange={(e) => setGermanLevel(e.target.value)}
          >
            <option value="">Select Level</option>
            <option>A1</option>
            <option>A2</option>
            <option>B1</option>
            <option>B2</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="font-inter text-sm font-medium text-gray-700">
            Documents Ready (Passport, Nursing Certs, Transcripts)
          </label>
          <select
            className="mt-2 w-full border rounded-lg px-3 py-2 font-inter"
            value={documentsReady}
            onChange={(e) => setDocumentsReady(e.target.value)}
          >
            <option value="no">Not Ready</option>
            <option value="yes">All Ready</option>
          </select>
        </div>

        <button
          onClick={calculateTimeline}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-inter text-lg"
        >
          Predict My Timeline
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div className="mt-12 bg-white border border-gray-200 shadow-xl rounded-xl p-8 max-w-3xl w-full">
          <h2 className="text-2xl font-inter font-semibold text-gray-800 mb-6">
            Predicted Timeline
          </h2>

          <div className="space-y-4 font-inter">
            <TimelineRow label="Language Completion (till B1)" date={result.languageCompletion} />
            <TimelineRow label="Document Preparation" date={result.documentPrep} />
            <TimelineRow label="Interview Window" date={result.interviewMonth} />
            <TimelineRow label="Offer Letter Expected" date={result.offerLetter} />
            <TimelineRow label="Visa Filing" date={result.visaFiling} />
            <TimelineRow label="Visa Approval" date={result.visaApproval} />
            <TimelineRow label="Earliest Arrival in Germany" date={result.germanyArrival} highlight />
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200 text-center">
            <p className="text-lg font-inter font-semibold text-blue-700">
              Total Duration: {result.totalMonths} months
            </p>
            <p className="text-sm text-blue-700 mt-1 font-inter">
              (Based on your current level & document status)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function TimelineRow({ label, date, highlight }) {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg border ${
        highlight
          ? "bg-green-50 border-green-300"
          : "bg-gray-50 border-gray-200"
      }`}
    >
      <span className="font-inter font-medium text-gray-700">{label}</span>
      <span
        className={`font-inter font-semibold ${
          highlight ? "text-green-700" : "text-gray-800"
        }`}
      >
        {date}
      </span>
    </div>
  );
}
