export type AiPostSuggestion = {
  caption: string;
  filename?: string;
  code?: string;
};

export type AiReelScript = {
  hook: string;
  demo: string;
  cta: string;
  caption: string;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function generatePostCaption(params: {
  prompt: string;
  mode: 'media' | 'code';
  filename?: string;
  mediaCount?: number;
}): Promise<AiPostSuggestion> {
  await delay(550);

  const topic = params.prompt.trim();

  if (params.mode === 'code') {
    const file = params.filename?.trim() || 'helper.ts';
    const subject = topic || `clean pattern in ${file}`;
    return {
      caption: `Refactored ${subject} down to a few readable lines. Zero extra dependencies and strict TypeScript types. #typescript #cleancode #devinsta`,
    };
  }

  if (topic) {
    return {
      caption: `Shipped ${topic} today — focused on 60fps micro-interactions and dark-first polish. Drop feedback below! #buildinpublic #reactnative #uidesign`,
    };
  }

  const count = params.mediaCount ?? 1;
  return {
    caption:
      count > 1
        ? `Swipe through ${count} progress shots from today's sprint — tightened spacing, motion, and dark contrast. #buildinpublic #mobiledev #expo`
        : `Fresh UI drop from today's build session. Clean dark surfaces, lime accents, and native gestures. #buildinpublic #devinsta #expo`,
  };
}

export async function generateCodePost(
  prompt: string
): Promise<AiPostSuggestion> {
  await delay(650);

  const q = prompt.toLowerCase();

  if (q.includes('throttle')) {
    return {
      filename: 'throttle.ts',
      code: `export function throttle<T extends (...args: unknown[]) => void>(\n  fn: T,\n  limitMs: number\n) {\n  let waiting = false;\n  return (...args: Parameters<T>) => {\n    if (waiting) return;\n    fn(...args);\n    waiting = true;\n    setTimeout(() => (waiting = false), limitMs);\n  };\n}`,
      caption:
        'Tiny typed throttle helper for scroll & gesture handlers. #typescript #webdev #cleancode',
    };
  }

  if (q.includes('fetch') || q.includes('retry') || q.includes('api')) {
    return {
      filename: 'fetchRetry.ts',
      code: `export async function fetchWithRetry(url: string, retries = 3) {\n  for (let i = 0; i < retries; i++) {\n    try {\n      const res = await fetch(url);\n      if (res.ok) return res.json();\n    } catch (err) {\n      if (i === retries - 1) throw err;\n    }\n  }\n}`,
      caption:
        'Resilient fetch wrapper with automatic retries in 10 lines. #javascript #backend #devinsta',
    };
  }

  return {
    filename: 'useDebounce.ts',
    code: `import { useEffect, useState } from 'react';\n\nexport function useDebounce<T>(value: T, ms = 300): T {\n  const [debounced, setDebounced] = useState(value);\n\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), ms);\n    return () => clearTimeout(id);\n  }, [value, ms]);\n\n  return debounced;\n}`,
    caption:
      'Reusable useDebounce hook to keep search inputs snappy and cut API calls. #reactnative #typescript #hooks',
  };
}

export async function improveCodeSnippet(
  code: string,
  filename: string
): Promise<AiPostSuggestion> {
  await delay(550);

  const trimmed = code.trim();
  const enhanced = trimmed.startsWith('//')
    ? trimmed
    : `// ${filename || 'snippet.ts'} — optimized & typed\n${trimmed}`;

  return {
    filename: filename || 'snippet.ts',
    code: enhanced,
    caption: `Cleaned up ${filename || 'this snippet'} for clarity and readability. #cleancode #typescript #devinsta`,
  };
}

export async function generateReelScript(prompt: string): Promise<AiReelScript> {
  await delay(650);

  const topic = prompt.trim() || 'a 60fps mobile animation';

  return {
    hook: `0–5s: "Stop shipping laggy UI — here's how I built ${topic} in under 45 seconds."`,
    demo: `5–35s: Show the before/after on device, zoom into the 6 key lines of code, and highlight the spring config.`,
    cta: `35–45s: "Comment 'CODE' for the snippet & follow for daily dev builds!"`,
    caption: `How I built ${topic} in 45 seconds ⚡ #devreels #reactnative #coding #buildinpublic`,
  };
}
