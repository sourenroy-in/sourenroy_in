/*
 * What: Light syntax highlighting and a copy button for displayed code.
 * Why it exists: Makes project and config tabs look like a real editor without a heavy third-party library.
 */

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "export",
  "default",
  "import",
  "from",
  "async",
  "await",
  "function",
  "return",
  "if",
  "else",
  "new",
  "require",
  "true",
  "false",
  "null",
  "undefined",
  "type",
  "enum",
  "extends",
  "this",
]);

const TOKEN_PATTERN =
  /(\/\/[^\n]*|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|export|default|import|from|async|await|function|return|if|else|new|require|true|false|null|undefined|type|enum|extends|this)\b|\b\d+(?:\.\d+)?\b)/g;

const tokenClass = (token, language, line, index) => {
  // Comments and URLs first, then strings; keys are strings followed by a colon.
  if (token.startsWith("//")) return "tok-comment";
  if (token.startsWith("#") && language !== "js") return "tok-comment";
  if (token.startsWith("http")) return "tok-string";
  if (/^["'`]/.test(token)) {
    const rest = line.slice(index + token.length).trimStart();
    return rest.startsWith(":") ? "tok-key" : "tok-string";
  }
  if (KEYWORDS.has(token)) {
    return token === "true" || token === "false" || token === "null"
      ? "tok-boolean"
      : "tok-keyword";
  }
  if (/^\d/.test(token)) return "tok-number";
  return "";
};

const tokenize = (line, language) => {
  const output = [];
  let cursor = 0;
  let match;
  TOKEN_PATTERN.lastIndex = 0;

  while ((match = TOKEN_PATTERN.exec(line)) !== null) {
    if (match.index > cursor) {
      output.push({ text: line.slice(cursor, match.index), className: "" });
    }
    output.push({
      text: match[0],
      className: tokenClass(match[0], language, line, match.index),
    });
    cursor = match.index + match[0].length;
  }

  if (cursor < line.length)
    output.push({ text: line.slice(cursor), className: "" });
  return output;
};

function renderEnvLine(line) {
  if (line.trimStart().startsWith("#")) {
    return <span className="tok-comment">{line}</span>;
  }
  const equals = line.indexOf("=");
  if (equals === -1) return line;
  return (
    <>
      <span className="tok-key">{line.slice(0, equals)}</span>
      <span className="tok-operator">=</span>
      <span className="tok-string">{line.slice(equals + 1)}</span>
    </>
  );
}

export default function CodeBlock({
  code,
  language = "js",
  filename,
  className = "",
  showHeader = false,
  maxHeight,
}) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`code-block ${className}`}>
      {showHeader && (
        <div className="code-block-head">
          <span className="code-block-file">{filename}</span>
          <button
            type="button"
            className="code-copy"
            onClick={copy}
            aria-label="Copy code"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      )}
      <div
        className="code-scroll"
        style={maxHeight ? { maxHeight } : undefined}
        tabIndex={0}
      >
        <pre className={`code-pre lang-${language}`}>
          {lines.map((line, lineIndex) => (
            <div className="code-line" key={`line-${lineIndex}`}>
              <span className="code-line-number" aria-hidden="true">
                {lineIndex + 1}
              </span>
              <span className="code-line-content">
                {language === "env"
                  ? renderEnvLine(line)
                  : tokenize(line, language).map((token, tokenIndex) => (
                      <span
                        className={token.className}
                        key={`token-${lineIndex}-${tokenIndex}`}
                      >
                        {token.text}
                      </span>
                    ))}
                {line.length === 0 ? " " : null}
              </span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
