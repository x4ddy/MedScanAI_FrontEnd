import { useNavigate } from "react-router-dom";
import { useResult } from "../context/ResultContext";

export default function Results() {
  const { analysisResult } = useResult();
  const navigate = useNavigate();

  if (!analysisResult) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600 text-lg">
        No analysis data found.
      </div>
    );
  }

  const { summary, table } = analysisResult;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      {/* Back Button */}
      <button
        onClick={() => navigate("/camera")}
        className="mb-6 inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
      >
        <span className="text-lg">←</span>
        <span>Analyze Another Image</span>
      </button>

      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Prescription Analysis
      </h1>

      {/* Card: Summary */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Summary
        </h2>

        <div className="bg-gray-50 p-4 rounded-lg text-gray-700 whitespace-pre-wrap leading-relaxed border">
          {summary}
        </div>
      </div>

      {/* Card: Table */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Medication Breakdown
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm">
                <th className="p-3 border font-semibold">Brand</th>
                <th className="p-3 border font-semibold">Generic</th>
                <th className="p-3 border font-semibold">Price</th>
                <th className="p-3 border font-semibold">Timing</th>
                <th className="p-3 border font-semibold">Duration</th>
              </tr>
            </thead>

            <tbody>
              {table.map((row, i) => (
                <tr
                  key={i}
                  className="text-gray-800 text-sm even:bg-gray-50 hover:bg-blue-50 transition"
                >
                  <td className="p-3 border">{row.brand}</td>
                  <td className="p-3 border">{row.generic}</td>
                  <td className="p-3 border font-medium">₹{row.price}</td>
                  <td className="p-3 border">{row.timing}</td>
                  <td className="p-3 border">{row.duration} days</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
