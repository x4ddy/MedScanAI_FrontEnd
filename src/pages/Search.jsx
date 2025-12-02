import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Enter a medicine name.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        `http://127.0.0.1:5000/search?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResults(data.results || []);
      }
    } catch (err) {
      setError("Server error, try again.");
    }

    setLoading(false);
  };

  return (
    <div className="px-6 pt-28 pb-12 max-w-3xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => {
          if (window.history.length > 2) navigate(-1);
          else navigate("/");
        }}
        className="mb-6 bg-white border border-gray-300 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-100 transition font-medium text-gray-700"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Search Medicines
      </h1>

      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search generic or brand name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
        >
          Search
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4 border border-red-200">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="text-gray-600 font-medium">Searching...</div>
      )}

      {/* No Results */}
      {!loading && results.length === 0 && query !== "" && !error && (
        <p className="text-gray-500 mt-6">No results found.</p>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-6 space-y-4">
          {results.map((item, idx) => (
            <div
              key={idx}
              className="p-4 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.brand}
                </h3>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  ₹{item.price}
                </span>
              </div>

              <p className="text-gray-600 mt-2">
                <span className="font-semibold text-gray-800">Generic:</span>{" "}
                {item.generic}
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Match Score: {item.score}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
