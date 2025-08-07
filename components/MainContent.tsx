"use client";
import insertUrl from "../lib/insertUrl";
import {useEffect, useState} from "react";
import styled from "styled-components";

const PageWrapper = styled.div`
    max-height: 100vh;
    margin: 0 auto;
`
const Box = styled.div`
    width: 100%;
    max-width: 600px;
    padding: 1vw;
    border-radius: 10px;
    border-color: black;
    margin: 0 auto;
    text-align: center;
`


export default function MainContent() {
    const [url, setUrl] = useState("");
    const [alias, setAlias] = useState("");
    const [error, setError] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [domain, setDomain] = useState("");
    const [copied, setCopied] = useState(false);

    async function submitUrl() {
        setLoading(true);
        setError("");
        setCopied(false);
        try {
            const result = await insertUrl({url, alias});
            if (result.length > 0) {
                setError(result);
            } else {
                setShortUrl(`${domain}/${alias}`);
            }
        } catch (e) {
            console.error(e);
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    const copyToClipboard = () => {
        if (shortUrl) {
            navigator.clipboard.writeText(shortUrl);
            setCopied(true);
        }
    };

    useEffect(() => {
        setDomain(window.location.origin);
    }, []);

    return (
        <PageWrapper>
        <Box>
            <header>
                <h1>URL Alias Generator</h1>
                <p>
                    Instructions: enter a long URL to create an alias (shareable link)
                </p>
            </header>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    submitUrl();
                }}
            >

                <div>
                    <label htmlFor="url" className="text-lg">
                        Type URL
                    </label>
                    <div>
                        <input
                            placeholder="https://example.com/very/long/url"
                            name="enter a url"
                            disabled={loading}
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>
                </div>

                <div>

                <label htmlFor="alias">
                    Custom Alias
                </label>

                <div>
                    <p>{domain}/</p>
                    <input
                        placeholder="your-custom-alias"
                        disabled={loading}
                        value={alias}
                        onChange={(e) => setAlias(e.target.value)}
                    />
                </div>

                </div>

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Shortening..." : "Generate Alias!"}
                </button>

                    {error && (
                        <div className="text-sm font-medium text-red-600 text-center">
                            {error}
                        </div>
                    )}
            </form>

            {shortUrl && (
                <div>
                    <div>
                        <div>
                            Your shortened URL:
                        </div>
                        <div>
                            <a
                                href={shortUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {shortUrl}
                            </a>
                            <button
                                onClick={copyToClipboard}
                            >
                                {copied ? "✓" : "Copy"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Box>
        </PageWrapper>
    );
}