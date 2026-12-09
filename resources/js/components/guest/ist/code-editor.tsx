type TokenKind = 'plain' | 'comment' | 'string' | 'variable' | 'keyword' | 'number' | 'function' | 'type' | 'punct' | 'space';

type Token = { text: string; kind: TokenKind };

type Rule = { kind: TokenKind; pattern: RegExp };

const rules: Rule[] = [
    { kind: 'comment', pattern: /\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*/y },
    { kind: 'string', pattern: /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/y },
    { kind: 'variable', pattern: /\$[A-Za-z_]\w*/y },
    {
        kind: 'keyword',
        pattern:
            /\b(?:public|private|protected|function|return|class|interface|new|static|const|readonly|if|else|elseif|foreach|for|while|as|use|namespace|extends|implements|echo|true|false|null|array|int|string|bool|float|void)\b/y,
    },
    { kind: 'number', pattern: /\b\d+(?:\.\d+)?\b/y },
    { kind: 'plain', pattern: /[A-Za-z_]\w*/y },
    { kind: 'space', pattern: /\s+/y },
    { kind: 'punct', pattern: /->|::|=>|[^\s\w$]/y },
];

const tokenClass: Record<TokenKind, string> = {
    plain: 'text-white/85',
    comment: 'text-white/35 italic',
    string: 'text-[#a7f3d0]',
    variable: 'text-[#fde68a]',
    keyword: 'text-[#7dd3fc]',
    number: 'text-[#fda4af]',
    function: 'text-[#4ade80]',
    type: 'text-[#67e8f9]',
    punct: 'text-white/45',
    space: '',
};

function tokenizeLine(line: string): Token[] {
    const tokens: Token[] = [];
    let index = 0;

    while (index < line.length) {
        let matched = false;

        for (const rule of rules) {
            rule.pattern.lastIndex = index;
            const match = rule.pattern.exec(line);

            if (match === null || match.index !== index) {
                continue;
            }

            const text = match[0];
            let kind = rule.kind;

            if (kind === 'plain') {
                const rest = line.slice(index + text.length);

                if (/^\s*\(/.test(rest)) {
                    kind = 'function';
                } else if (/^[A-Z]/.test(text)) {
                    kind = 'type';
                }
            }

            tokens.push({ text, kind });
            index += text.length;
            matched = true;
            break;
        }

        if (!matched) {
            tokens.push({ text: line[index], kind: 'plain' });
            index += 1;
        }
    }

    return tokens;
}

interface CodeEditorProps {
    code: string;
    filename?: string;
    language?: string;
    className?: string;
}

export function CodeEditor({ code, filename = 'DocsController.php', language = 'PHP', className = '' }: CodeEditorProps) {
    const lines = code.replace(/\n$/, '').split('\n');

    return (
        <div className={`overflow-hidden rounded-2xl border border-white/15 bg-[#0b1220] shadow-2xl ${className}`}>
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.035] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-xs text-white/55">{filename}</span>
                <span className="ml-auto rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-xs font-semibold tracking-[0.12em] text-white/55">
                    {language}
                </span>
            </div>

            <div className="flex bg-gradient-to-br from-[#0e1729] to-[#0b1220] py-4">
                <div
                    aria-hidden="true"
                    className="border-r border-white/10 px-3 text-right font-mono text-xs leading-6 text-white/25 select-none"
                >
                    {lines.map((_, line) => (
                        <div key={line}>{line + 1}</div>
                    ))}
                </div>

                <pre className="flex-1 overflow-x-auto px-4 font-mono text-xs leading-6">
                    <code>
                        {lines.map((line, lineIndex) => (
                            <div key={lineIndex} className="min-h-6">
                                {tokenizeLine(line).map((token, tokenIndex) => (
                                    <span key={tokenIndex} className={tokenClass[token.kind]}>
                                        {token.text}
                                    </span>
                                ))}
                            </div>
                        ))}
                    </code>
                </pre>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-mono text-xs text-white/35">
                <span>{language} · UTF-8</span>
                <span>
                    Ln {lines.length}, Col 1
                </span>
            </div>
        </div>
    );
}
