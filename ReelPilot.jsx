import { useState } from "react";
import { Wand2, Sparkles, Loader2, Copy, Check, Film, Instagram, Youtube } from "lucide-react";

const PALETTE = {
  bgDark: "#15151A",
  panel: "#1C1D22",
  track: "#20222A",
  border: "#2A2C33",
  textPrimary: "#F5F3EE",
  textMuted: "#9A9BA3",
  accent: "#FF6B4A",
  teal: "#3ECF8E",
  gold: "#E8B339",
  violet: "#9B8FE0",
};

const PLATFORMS = [
  { id: "instagram", label: "Instagram Reels", icon: Instagram, color: PALETTE.gold },
  { id: "youtubeShorts", label: "YouTube Shorts", icon: Youtube, color: PALETTE.violet },
  { id: "tiktok", label: "TikTok", icon: Film, color: PALETTE.teal },
];

const SAMPLE =
  "A 35-minute lecture on risk management in forex trading: position sizing, stop-loss placement, and why most retail traders blow up their accounts within the first three months. Includes a personal story about a trade that lost 40% of an account in one day.";

export default function ReelPilot() {
  const [input, setInput] = useState("");
  const [platforms, setPlatforms] = useState(["instagram", "youtubeShorts", "tiktok"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");

  const togglePlatform = (id) => {
    setPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1500);
  };

  const generate = async () => {
    setError("");
    setResult(null);
    const content = input.trim() || SAMPLE;
    if (platforms.length === 0) {
      setError("Pick at least one platform.");
      return;
    }
    setLoading(true);
    try {
      const platformList = platforms.join(", ");
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `You are a short-form content strategist for video editors and social media managers. Given the following long-form video content, return ONLY valid JSON, no markdown fences, no preamble, matching exactly this schema:
{"clips":[{"hookQuote":"a punchy 1-sentence hook adapted from the content","whyItWorks":"one short sentence on why this moment clips well","captions":{"instagram":"caption or empty string if not requested","youtubeShorts":"caption or empty string if not requested","tiktok":"caption or empty string if not requested"},"hashtags":["tag1","tag2","tag3","tag4","tag5"]}],"postingPlan":"one short sentence with a practical posting cadence suggestion"}
Generate exactly 2 clips. Only fill in captions for these platforms: ${platformList}. Keep every caption under 22 words. Content:
"""${content}"""`,
            },
          ],
        }),
      });
      const data = await response.json();
      const text = data?.content?.map((b) => b.text || "").join("\n") || "";
      const cleaned = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setResult(parsed);
    } catch (e) {
      setError("Something went wrong generating clips. Try again, or shorten the input.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{ background: PALETTE.bgDark, minHeight: "100%", fontFamily: "Arial, sans-serif" }}
      className="w-full p-6 md:p-10"
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} style={{ color: PALETTE.accent }} />
            <span style={{ color: PALETTE.accent }} className="text-xs font-bold tracking-widest uppercase">
              AI Project · Built by Ezemeka Chidera
            </span>
          </div>
          <h1 style={{ color: PALETTE.textPrimary }} className="text-3xl md:text-4xl font-bold mb-2">
            Reel Pilot
          </h1>
          <div style={{ background: PALETTE.accent, width: 64, height: 4 }} className="mb-3" />
          <p style={{ color: PALETTE.textMuted }} className="text-sm md:text-base max-w-xl">
            An AI co-pilot that turns long-form lectures and videos into short-form hooks, captions,
            and hashtags — the exact repurposing work I did by hand for 2M+ and 20K+ subscriber
            channels, now partly automated.
          </p>
        </div>

        {/* Input card */}
        <div
          style={{ background: PALETTE.panel, border: `1px solid ${PALETTE.border}` }}
          className="rounded-lg p-5 mb-5"
        >
          <label style={{ color: PALETTE.textPrimary }} className="block text-sm font-semibold mb-2">
            Paste a transcript excerpt or describe the video
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={SAMPLE}
            rows={5}
            style={{ background: PALETTE.track, color: PALETTE.textPrimary, border: `1px solid ${PALETTE.border}` }}
            className="w-full rounded-md p-3 text-sm"
          />

          <div className="mt-4">
            <span style={{ color: PALETTE.textMuted }} className="text-xs font-semibold uppercase tracking-wide block mb-2">
              Target platforms
            </span>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map(({ id, label, icon: Icon, color }) => {
                const active = platforms.includes(id);
                return (
                  <button
                    key={id}
                    onClick={() => togglePlatform(id)}
                    style={{
                      borderColor: active ? color : PALETTE.border,
                      color: active ? "#11120F" : PALETTE.textMuted,
                      background: active ? color : "transparent",
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition"
                  >
                    <Icon size={13} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={generate}
            disabled={loading}
            style={{ background: PALETTE.accent, color: "#1A0E0A", opacity: loading ? 0.7 : 1, cursor: loading ? "default" : "pointer" }}
            className="mt-5 flex items-center gap-2 font-bold text-sm px-5 py-2.5 rounded-md"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
            {loading ? "Generating clips..." : "Generate short-form clips"}
          </button>

          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-4">
            {result.clips?.map((clip, i) => (
              <div
                key={i}
                style={{ background: PALETTE.panel, border: `1px solid ${PALETTE.border}` }}
                className="rounded-lg p-5"
              >
                <p style={{ color: PALETTE.textPrimary }} className="font-semibold text-base mb-2">
                  "{clip.hookQuote}"
                </p>
                <p style={{ color: PALETTE.textMuted }} className="text-xs mb-4 italic">
                  {clip.whyItWorks}
                </p>

                <div className="grid gap-2">
                  {PLATFORMS.filter((p) => clip.captions?.[p.id]).map(({ id, label, color }) => (
                    <div
                      key={id}
                      style={{ background: PALETTE.track }}
                      className="rounded-md p-3 flex items-start justify-between gap-3"
                    >
                      <div>
                        <span style={{ color }} className="text-xs font-bold uppercase tracking-wide block mb-1">
                          {label}
                        </span>
                        <span style={{ color: PALETTE.textPrimary }} className="text-sm">
                          {clip.captions[id]}
                        </span>
                      </div>
                      <button onClick={() => handleCopy(`${i}-${id}`, clip.captions[id])} style={{ color: PALETTE.textMuted }}>
                        {copiedKey === `${i}-${id}` ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  ))}
                </div>

                {clip.hashtags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {clip.hashtags.map((tag, ti) => (
                      <span key={ti} style={{ color: PALETTE.violet }} className="text-xs">
                        #{tag.replace(/^#/, "")}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {result.postingPlan && (
              <div
                style={{ background: PALETTE.track, border: `1px solid ${PALETTE.border}` }}
                className="rounded-lg p-4"
              >
                <span style={{ color: PALETTE.accent }} className="text-xs font-bold uppercase tracking-wide block mb-1">
                  Posting plan
                </span>
                <p style={{ color: PALETTE.textPrimary }} className="text-sm">
                  {result.postingPlan}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
