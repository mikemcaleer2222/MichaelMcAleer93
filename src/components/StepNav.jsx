const STEPS = [
  { id: "lectio", label: "Lectio", latin: "Pick", icon: "🍇" },
  { id: "meditatio", label: "Meditatio", latin: "Press", icon: "🍇" },
  { id: "oratio", label: "Oratio", latin: "Ferment", icon: "🍷" },
  { id: "contemplatio", label: "Contemplatio", latin: "Taste", icon: "🍷" },
  { id: "resolutio", label: "Resolutio", latin: "Bottle", icon: "🍾" },
];

export default function StepNav({ currentStep, completedSteps, onSelect }) {
  return (
    <nav className="flex items-center justify-center gap-1 md:gap-2 flex-wrap">
      {STEPS.map((step, i) => {
        const isActive = step.id === currentStep;
        const isDone = completedSteps.includes(step.id);
        return (
          <button
            key={step.id}
            onClick={() => onSelect(step.id)}
            className={`group flex flex-col items-center px-3 md:px-4 py-2 rounded-xl transition-all text-center ${
              isActive
                ? "bg-purple-800 text-purple-50 shadow-md"
                : isDone
                ? "bg-purple-100 text-purple-800 hover:bg-purple-200"
                : "text-stone-400 hover:text-stone-600 hover:bg-stone-100"
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs md:text-sm font-medium tracking-wide">
              {isDone && !isActive ? (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <span aria-hidden="true">{step.icon}</span>
              )}
              <span className="hidden md:inline">{i + 1}.</span> {step.label}
            </span>
            <span
              className={`text-[10px] tracking-widest mt-0.5 ${
                isActive ? "text-purple-200" : "text-stone-400"
              }`}
            >
              {step.latin}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
