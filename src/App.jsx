import { useState } from "react";
import { getDailyPassage } from "./data/passages";
import StepNav from "./components/StepNav";
import StepContent from "./components/StepContent";
import Completion from "./components/Completion";

const STEPS = ["lectio", "meditatio", "oratio", "contemplatio"];

export default function App() {
  const passage = getDailyPassage();
  const [currentStep, setCurrentStep] = useState(STEPS[0]);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [done, setDone] = useState(false);

  const handleComplete = () => {
    const updated = completedSteps.includes(currentStep)
      ? completedSteps
      : [...completedSteps, currentStep];
    setCompletedSteps(updated);

    const nextIndex = STEPS.indexOf(currentStep) + 1;
    if (nextIndex < STEPS.length) {
      setCurrentStep(STEPS[nextIndex]);
    } else {
      setDone(true);
    }
  };

  const handleRestart = () => {
    setCurrentStep(STEPS[0]);
    setCompletedSteps([]);
    setDone(false);
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-light tracking-widest text-stone-700 uppercase">
              Lectio Divina
            </h1>
            <p className="text-xs text-stone-400 tracking-wide">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs text-stone-400 uppercase tracking-widest">
              {passage.theme}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {!done && (
          <div className="mb-8">
            <StepNav
              currentStep={currentStep}
              completedSteps={completedSteps}
              onSelect={setCurrentStep}
            />
          </div>
        )}

        {done ? (
          <Completion passage={passage} onRestart={handleRestart} />
        ) : (
          <StepContent
            key={currentStep}
            stepId={currentStep}
            passage={passage}
            onComplete={handleComplete}
          />
        )}
      </main>

      <footer className="mt-16 pb-8 text-center">
        <p className="text-xs text-stone-300 tracking-widest uppercase">
          Ora et Labora
        </p>
      </footer>
    </div>
  );
}
