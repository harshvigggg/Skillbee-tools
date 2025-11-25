import { useState } from "react";
import CircularMeter from "../components/CircularMeter";

export default function ProfileEvaluator() {
  const [age, setAge] = useState("");
  const [degree, setDegree] = useState("");
  const [year, setYear] = useState("");
  const [exp, setExp] = useState("");
  const [gap, setGap] = useState("");
  const [score, setScore] = useState(null);
  const [error, setError] = useState(false);

  function fakeHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash += str.charCodeAt(i);
    return Math.abs(hash);
  }

  function hashToScore(hash) {
    return (hash % 11) + 80;
  }

  function handleEvaluate() {
    if (!age || !degree || !year || !exp || !gap) {
      setError(true);
      return;
    }
    setError(false);
    const combined = `${age}|${degree}|${year}|${exp}|${gap}`;
    const hash = fakeHash(combined);
    setScore(hashToScore(hash));
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row justify-center items-start gap-10 p-10 bg-gray-100">

      {/* LEFT CARD */}
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-sm font-inter">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Candidate Profile Evaluator
        </h2>

        <label className="block font-medium">Age</label>
        <input
          className="border p-2 rounded w-full mb-3"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label className="block font-medium">Degree</label>
        <input
          className="border p-2 rounded w-full mb-3"
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
        />

        <label className="block font-medium">Completion Year</label>
        <input
          className="border p-2 rounded w-full mb-3"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <label className="block font-medium">Experience (Years)</label>
        <input
          className="border p-2 rounded w-full mb-3"
          value={exp}
          onChange={(e) => setExp(e.target.value)}
        />

        <label className="block font-medium">Gap (Years)</label>
        <input
          className="border p-2 rounded w-full mb-3"
          value={gap}
          onChange={(e) => setGap(e.target.value)}
        />

        {error && (
          <div className="text-red-500 text-inter mb-3">
            Please fill all fields.
          </div>
        )}

        <button
          onClick={handleEvaluate}
          className="bg-blue-600 text-white w-full py-2 rounded-md font-semibold hover:bg-blue-700"
        >
          Evaluate
        </button>
      </div>

      {/* RIGHT: SCORE METER */}
      <div className="flex flex-col items-center justify-center">
        
        <div className="flex flex-col items-center justify-center">
  <CircularMeter score={score} />
  
</div>


      </div>
    </div>
  );
}
