import Badge from "./Badge";
import CodeBlock from "./CodeBlock";

interface GuideCardProps {
  questionNumber: string;
  timeEstimate: string;
  title: string;
  children: React.ReactNode;
  fastestMethod?: React.ReactNode;
  formula?: string;
}

export default function GuideCard({
  questionNumber,
  timeEstimate,
  title,
  children,
  fastestMethod,
  formula,
}: GuideCardProps) {
  return (
    <article
      className="bg-white rounded-2xl shadow-xl shadow-black/10 p-6 md:p-8 border border-white/20"
      aria-labelledby={`card-${questionNumber}`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Badge variant="question">Q{questionNumber}</Badge>
        <Badge variant="time">
          <span aria-hidden>⏱</span> {timeEstimate}
        </Badge>
      </div>
      <h2
        id={`card-${questionNumber}`}
        className="text-lg md:text-xl font-semibold text-gray-900 mb-4"
      >
        {title}
      </h2>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
        {children}
      </div>
      {fastestMethod && (
        <div className="mt-4 p-3 md:p-4 rounded-lg bg-amber-50 border border-amber-200/80">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800 mb-1">
            Fastest method
          </p>
          <div className="text-sm md:text-base text-amber-900">{fastestMethod}</div>
        </div>
      )}
      {formula && (
        <div className="mt-4">
          <CodeBlock>{formula}</CodeBlock>
        </div>
      )}
    </article>
  );
}
