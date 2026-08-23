import { useState } from "react";
import { getDailyPassage, passages } from "./data/passages";
import StepNav from "./components/StepNav";
import StepContent from "./components/StepContent";
import Completion from "./components/Completion";
import Vineyard from "./components/Vineyard";

const STEPS = ["lectio", "meditatio", "oratio", "contemplatio", "resolutio"];

export default function App() {
  const [passage, setPassage] = useState(getDailyPassage());
  const [currentStep, setCurrentStep] = useState(STEPS[0]);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [done, setDone] = useState(false);
  const [pickingBottle, setPickingBottle] = useState(false);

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

  const handleOpenAnotherBottle = () => {
    setPickingBottle(true);
  };

  const handleChoosePassage = (chosen) => {
    setPassage(chosen);
    setPickingBottle(false);
    handleRestart();
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-light tracking-widest text-stone-700 uppercase flex items-center gap-2">
              <span aria-hidden="true">🍇</span> Lectio Divina
            </h1>
            <p className="text-xs text-stone-400 tracking-wide">
              The Monastic Winemaker&rsquo;s Guide
            </p>
          </div>
          <div className="text-right flex flex-col items-end gap-1">
            <span className="text-xs text-purple-800 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full uppercase tracking-widest">
              {passage.theme}
            </span>
            <button
              onClick={handleOpenAnotherBottle}
              className="text-[11px] text-stone-400 hover:text-purple-700 tracking-wide underline decoration-dotted underline-offset-2"
            >
              Open another bottle
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {pickingBottle ? (
          <Vineyard
            passages={passages}
            currentId={passage.id}
            onChoose={handleChoosePassage}
            onCancel={() => setPickingBottle(false)}
          />
        ) : (
          <>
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
              <Completion
                passage={passage}
                onRestart={handleRestart}
                onOpenAnotherBottle={handleOpenAnotherBottle}
              />
            ) : (
              <StepContent
                key={`${passage.id}-${currentStep}`}
                stepId={currentStep}
                passage={passage}
                onComplete={handleComplete}
              />
            )}
          </>
        )}
      </main>

      <footer className="mt-16 pb-8 text-center">
        <p className="text-xs text-stone-300 tracking-widest uppercase">
          Ad Majorem Dei Gloriam 🍇🍷
        </p>
      </footer>
    </div>
  );
}
