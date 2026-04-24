import Image from "next/image";

interface Instruction {
  text: string;
  link?: { label: string; href: string } | undefined;
  after: string;
}

interface CodeOption {
  label: string;
  code: string;
}

interface StepCardProps {
  step: number;
  title: string;
  description: string;
  instructions: Instruction[];
  doneFlag: string;
  tip: string;
  image?: string | undefined;
  codeOptions?: CodeOption[];
}

export default function StepCard({
  step,
  title,
  description,
  instructions,
  doneFlag,
  tip,
  image,
  codeOptions,
}: StepCardProps) {
  const textContent = (
    <>
      <h3 className="text-lg font-semibold mb-2 text-[var(--color-text)]">
        {title}
      </h3>

      {description && (
        <p className="text-[var(--color-text-muted)] mb-3">{description}</p>
      )}

      {instructions.length > 0 && (
        <ul className="space-y-2 mb-4">
          {instructions.map((inst, i) => (
            <li key={i} className="flex items-start gap-2 text-[var(--color-text-muted)]">
              <span className="text-[var(--color-primary)] mt-1 flex-shrink-0">›</span>
              <span>
                {inst.text}
                {inst.link && (
                  <a
                    href={inst.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-primary)] hover:underline font-medium"
                  >
                    {inst.link.label}
                  </a>
                )}
                {inst.after}
              </span>
            </li>
          ))}
        </ul>
      )}

      {codeOptions && codeOptions.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          {codeOptions.map((opt, i) => (
            <div key={i} className="rounded-lg border border-[var(--color-border)] overflow-hidden">
              <div className="bg-[var(--color-tab-inactive-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-muted)] border-b border-[var(--color-border)]">
                {opt.label}
              </div>
              <pre className="bg-[#1e1e2e] text-[#cdd6f4] text-sm p-4 overflow-x-auto">
                <code>{opt.code}</code>
              </pre>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-start gap-2 mt-4 pt-4 border-t border-[var(--color-border)]">
        <span className="text-[var(--color-success)] flex-shrink-0">✓</span>
        <div>
          <span className="text-xs uppercase tracking-wide text-[var(--color-text-muted)] font-medium">
            完成标志
          </span>
          <p className="text-[var(--color-text)] text-sm mt-0.5">{doneFlag}</p>
        </div>
      </div>

      <div className="flex items-start gap-2 mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
        <span className="flex-shrink-0">💡</span>
        <p className="text-sm text-amber-800">{tip}</p>
      </div>
    </>
  );

  return (
    <div className="flex gap-5 mb-8 last:mb-0">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center text-white font-bold text-lg z-10 shadow-md">
        {step}
      </div>
      <div className="flex-1 bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)] p-6 shadow-sm hover:shadow-md hover:border-[var(--color-primary)]/20 transition-all">
        {image ? (
          <div className="flex gap-6">
            <div className="flex-1 min-w-0">
              {textContent}
            </div>
            <div className="flex-shrink-0 w-[480px]">
              <div className="rounded-lg overflow-hidden border border-[var(--color-border)] sticky top-28">
                <Image
                  src={image}
                  alt={`${title} - 示意图`}
                  width={480}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        ) : (
          textContent
        )}
      </div>
    </div>
  );
}
