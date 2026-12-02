import type { ThemedToken } from "shiki";

export type CodeLanguage = "tsx" | "css" | "json" | "bash" | "html";
let highlighter: ReturnType<typeof loadHighlighter> | undefined;

async function loadHighlighter() {
  const [
    { createHighlighterCore },
    { createJavaScriptRegexEngine },
    theme,
    tsx,
    css,
    json,
    bash,
    html,
  ] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/javascript"),
    import("shiki/themes/github-light.mjs"),
    import("shiki/langs/tsx.mjs"),
    import("shiki/langs/css.mjs"),
    import("shiki/langs/json.mjs"),
    import("shiki/langs/bash.mjs"),
    import("shiki/langs/html.mjs"),
  ]);
  return createHighlighterCore({
    themes: [theme.default],
    langs: [tsx.default, css.default, json.default, bash.default, html.default],
    engine: createJavaScriptRegexEngine(),
  });
}

export async function highlightCode(
  code: string,
  lang: CodeLanguage,
): Promise<ThemedToken[][]> {
  highlighter ??= loadHighlighter().catch((error) => {
    highlighter = undefined;
    throw error;
  });
  return (await highlighter).codeToTokens(code, { lang, theme: "github-light" })
    .tokens;
}
