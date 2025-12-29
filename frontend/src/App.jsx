import { useState } from "react";
import { shortenUrl } from "./api";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    if (!url) return;
    setLoading(true);
    const data = await shortenUrl(url);
    setShortUrl(data.shortUrl);
    setLoading(false);
    setCopied(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="page">
      <div className="card">
        <h2 className="title">URL Shortener</h2>
        <p className="subtitle">
          Convert long URLs into short, shareable links
        </p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter long URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button onClick={handleSubmit} disabled={loading}>
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </div>

        {shortUrl && (
          <div className="result">
            <span>Your Short URL</span>

            <div className="result-row">
              <a
                href={shortUrl}
                target="_blank"
                rel="noreferrer"
                className="short-link"
              >
                {shortUrl}
              </a>

              <button className="copy-btn" onClick={handleCopy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
