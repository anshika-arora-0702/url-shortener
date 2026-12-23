
import './App.css';
import { useState } from "react";

function App() {
    const [url, setUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");

    async function handleShorten() {
      setError("");
      setShortUrl("");

      try{
        const response = await fetch("http://localhost:3000/api/urls", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url })
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to shorten URL");
        }

        setShortUrl(data.shortUrl.short_url);
        console.log(data);

      } catch (error) {
        setError(error instanceof Error ? error.message : "Something went wrong");
      }
    }

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (error) {
            console.error("Unable to copy URL:", error);
        }
    }

    return (
        <main className="container">
            <header>
                <h1>LinkShort</h1>
                <p>Make your long URLs short, simple and shareable.</p>
            </header>

            <section className="url-card">
                <label htmlFor="url">Enter your long URL</label>

                <input
                    type="url"
                    id="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/your-very-long-url"
                />

                <button type="button" onClick={handleShorten} disabled={!url.trim()}>
                    Shorten URL
                </button>
                {error && <p className="error">{error}</p>}

                <div className="result">
                    <label>Your shortened URL</label>

                    <div className="result-content">
                        <span>
                            {shortUrl || "Your shortened link will appear here"}
                        </span>

                        <button
                            type="button"
                            onClick={handleCopy}
                            disabled={!shortUrl}
                        >
                            {copied ? "Copied!" : "Copy"}
                        </button>
                    </div>
                </div>
            </section>

            <footer>
                Simple. Fast. Easy to share.
            </footer>
        </main>
    );
}

export default App;
