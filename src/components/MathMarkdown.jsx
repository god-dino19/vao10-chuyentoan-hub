import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

/**
 * Renders Markdown + LaTeX ($...$ and $$...$$) using react-markdown, remark-math, and rehype-katex.
 * Fully themed via Warm Paper & Oxford Burgundy CSS variables for WCAG AA contrast in Light & Dark modes.
 */
export default function MathMarkdown({ content, className = '', inline = false }) {
  if (!content || typeof content !== 'string') return null;

  const components = {
    h1: ({ children }) => (
      <h1 className="mt-5 mb-2.5 text-xl font-bold tracking-tight text-[var(--text-primary)]">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-4 mb-2 text-lg font-bold tracking-tight text-[var(--text-primary)]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-4 mb-1.5 text-base font-bold text-[var(--text-primary)]">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-3 mb-1 text-sm font-bold text-[var(--text-primary)]">
        {children}
      </h4>
    ),
    p: ({ children }) =>
      inline ? (
        <span>{children}</span>
      ) : (
        <p className="leading-relaxed text-[var(--text-secondary)] [&:not(:last-child)]:mb-3">
          {children}
        </p>
      ),
    strong: ({ children }) => (
      <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic text-[var(--text-primary)]">{children}</em>,
    ul: ({ children }) => (
      <ul className="my-2.5 list-disc space-y-1.5 pl-5 text-[var(--text-secondary)]">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-2.5 list-decimal space-y-1.5 pl-5 text-[var(--text-secondary)]">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote className="my-3 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-soft)] px-4 py-3 text-sm text-[var(--text-primary)]">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="my-3 max-w-full overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-[var(--bg-subtle)] text-[var(--text-primary)]">{children}</thead>
    ),
    th: ({ children }) => (
      <th className="border-b border-[var(--border)] px-3 py-2 font-semibold">{children}</th>
    ),
    td: ({ children }) => (
      <td className="border-b border-[var(--border)] px-3 py-2 text-[var(--text-secondary)]">
        {children}
      </td>
    ),
    pre: ({ children }) => (
      <pre className="my-3 max-w-full overflow-x-auto rounded-xl border border-[var(--border-strong)] bg-[#1A1826] p-4 font-mono text-xs leading-relaxed text-[#F4F3F8] sm:text-[13px] [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
        {children}
      </pre>
    ),
    code: ({ className: codeClassName, children, ...props }) => {
      const isBlock = Boolean(codeClassName && codeClassName.includes('language-'));
      if (isBlock) {
        return (
          <code className={`font-mono ${codeClassName}`} {...props}>
            {children}
          </code>
        );
      }
      return (
        <code
          className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--brand)]"
          {...props}
        >
          {children}
        </code>
      );
    },
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[var(--brand)] underline decoration-[var(--brand-border)] underline-offset-2 hover:text-[var(--brand-hover)]"
      >
        {children}
      </a>
    ),
    hr: () => <hr className="my-4 border-[var(--border)]" />,
  };

  const Wrapper = inline ? 'span' : 'div';

  return (
    <Wrapper
      className={`math-markdown max-w-full break-words text-[15px] leading-relaxed text-[var(--text-secondary)] ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: false }]]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </Wrapper>
  );
}
