import { useState } from "react";

export default function App() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [spfRecords, setSpfRecords] = useState([]);

  const isValidDomain = (value) => {
    const regex = /^(?!-)(?:[a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,}$/;
    return regex.test(value);
  };

  const highlightSpf = (record) => {
    return record.split(" ").map((part, index) => {
      if (part.startsWith("include:") || part.startsWith("redirect=")) {
        return (
          <span
            key={index}
            className="text-blue-600 font-semibold"
          >
            {part}{" "}
          </span>
        );
      }
      return <span key={index}>{part} </span>;
    });
  };

  const checkSpf = async () => {
    const normalizedDomain = domain.trim().toLowerCase();

    setError("");
    setSpfRecords([]);

    if (!isValidDomain(normalizedDomain)) {
      setError("Please enter a valid domain name.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `https://dns.google/resolve?name=${normalizedDomain}&type=TXT`
      );
      const data = await res.json();

      if (!data.Answer) {
        setError("No TXT records found for this domain.");
        return;
      }

      const txtRecords = data.Answer.map((item) =>
        item.data.replace(/"/g, "")
      );

      const spf = txtRecords.filter((txt) =>
        txt.startsWith("v=spf1")
      );

      if (spf.length === 0) {
        setError("No SPF record found for this domain.");
      } else {
        setSpfRecords(spf);
      }
    } catch {
      setError("Failed to fetch DNS records. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 text-white">
        <h1 className="text-3xl font-bold text-center mb-2">
          SPF Record Checker
        </h1>
        <p className="text-center text-sm text-gray-300 mb-8">
          Check a domain’s Sender Policy Framework (SPF) record instantly
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="example.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && checkSpf()}
            className="flex-1 rounded-lg bg-white/20 border border-white/30 px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={checkSpf}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Checking..." : "Check SPF"}
          </button>
        </div>

        {loading && (
          <div className="mt-6 flex items-center gap-2 text-sm text-gray-300">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
            Looking up DNS records...
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-lg bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {spfRecords.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-3 text-lg font-semibold">
              SPF Record{spfRecords.length > 1 && "s"}
            </h3>

            <ul className="space-y-3">
              {spfRecords.map((record, index) => (
                <li
                  key={index}
                  className="rounded-lg bg-black/30 border border-white/10 p-4 text-sm break-all"
                >
                  {highlightSpf(record)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
