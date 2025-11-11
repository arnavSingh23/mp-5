"use client";
import {useState} from "react";

export default function Home() {
    const [alias, setAlias] = useState("");
    const [url, setUrl] = useState("");
    const [result, setResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setResult(null);
        const res = await fetch("/api/links", {
            method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({alias, url})
        });
        const data = await res.json();
        if (!res.ok) setError(data.error || "Failed"); else setResult(data.shortUrl);
    }

    return (<main style={{maxWidth: 560, margin: "3rem auto", padding: 16}}>
            <h1>URL Shortener</h1>
            <form onSubmit={onSubmit} style={{display: "grid", gap: 8}}>
                <input placeholder="Alias (e.g., myhandle)" value={alias} onChange={e => setAlias(e.target.value)}/>
                <input placeholder="https://example.com" value={url} onChange={e => setUrl(e.target.value)}/>
                <button type="submit">Create</button>
            </form>
            {error && <p style={{color: "red"}}>{error}</p>}
            {result && (<p>
                    Short URL: <a href={result}>{result}</a>
                </p>)}
        </main>);
}
