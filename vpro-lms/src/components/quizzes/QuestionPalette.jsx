export default function QuestionPalette({ answers, current, onSelect }) {
  return (
    <div className="grid grid-cols-5 gap-2" role="group" aria-label="Question navigator">
      {answers.map((a, i) => {
        const answered = a !== null;
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            aria-label={`Question ${i + 1}, ${answered ? 'answered' : 'unanswered'}`}
            aria-current={i === current}
            className={`flex h-10 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
              i === current ? 'ring-2 ring-brand-500 ring-offset-1' : ''
            } ${answered ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'}`}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );
}
