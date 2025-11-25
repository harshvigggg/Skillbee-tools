import { useState } from "¸ct";
import SalaryBarChart from "../components/SalaryBarChart";

export default function SalaryCalculator() {
  const [experience, setExperience] = useState("");
  const [currentSalary, setCurrentSalary] = useState("");
  const [result, setResult] = useState(null);

  function calculate() {
    if (!experience || !currentSalary) return;

    const germanyMonthly = 280000; 
    const indiaMonthly = Number(currentSalary);

    const fiveYearGermany = germanyMonthly * 12 * 5;
    const fiveYearIndia = indiaMonthly * 12 * 5;
    const difference = fiveYearGermany - fiveYearIndia;

    setResult({
      germanyMonthly,
      indiaMonthly,
      fiveYearGermany,
      fiveYearIndia,
      difference,
    });
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center px-4 pt-12 pb-20 bg-gray-50">
      
      {/* Header */}
      <h1 className="text-3xl font-semibold text-gray-800 mb-8 font-inter tracking-tight">
        Germany Salary Projection
      </h1>

      {/* Input Card */}
      <div className="bg-white/90 backdrop-blur-xl shadow-2xl border border-gray-200 rounded-2xl p-8 w-full max-w-xl">
        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-medium font-inter mb-1">
            Years of Experience
          </label>
          <input
            type="number"
            className="w-full p-3 rounded-lg border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none font-inter"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-medium font-inter mb-1">
            Current Monthly Salary (INR)
          </label>
          <input
            type="number"
            className="w-full p-3 rounded-lg border border-gray-300 text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none font-inter"
            value={currentSalary}
            onChange={(e) => setCurrentSalary(e.target.value)}
          />
        </div>

        <button
          onClick={calculate}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium font-inter text-lg transition"
        >
          Calculate
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <div className="mt-10 bg-white shadow-xl border border-gray-200 rounded-2xl p-8 w-full max-w-2xl">

          {/* Bar Graph */}
          <h2 className="text-xl font-semibold font-inter text-gray-800 mb-4">
            Monthly Salary Comparison
          </h2>

          <SalaryBarChart
            india={result.indiaMonthly}
            germany={result.germanyMonthly}
          />

          <hr className="my-6" />

          {/* Two-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="p-5 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="text-lg font-medium text-blue-700 font-inter mb-2">Germany</h3>
              <p className="text-gray-700 font-inter">
                <strong>Monthly:</strong> ₹{result.germanyMonthly.toLocaleString()}
              </p>
              <p className="text-gray-700 font-inter mt-1">
                <strong>5 Years:</strong> ₹{result.fiveYearGermany.toLocaleString()}
              </p>
            </div>

            <div className="p-5 bg-gray-100 rounded-xl border border-gray-300">
              <h3 className="text-lg font-medium text-gray-700 font-inter mb-2">India</h3>
              <p className="text-gray-700 font-inter">
                <strong>Monthly:</strong> ₹{result.indiaMonthly.toLocaleString()}
              </p>
              <p className="text-gray-700 font-inter mt-1">
                <strong>5 Years:</strong> ₹{result.fiveYearIndia.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Highlight Box */}
          <div className="mt-8 p-5 rounded-xl bg-green-100 border border-green-300 text-center">
            <p className="text-2xl font-bold text-green-700 font-inter">
              You gain: ₹{result.difference.toLocaleString()} in 5 years
            </p>
            <p className="text-sm text-green-700 mt-1 font-inter">
              (This is why 40,000+ Indian nurses move to Germany)
            </p>
          </div>

        </div>
      )}
    </div>
  );
}
