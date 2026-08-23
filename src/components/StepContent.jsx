import LectioStep from "./steps/LectioStep";
import MeditatioStep from "./steps/MeditatioStep";
import OratioStep from "./steps/OratioStep";
import ContemplatioStep from "./steps/ContemplatioStep";
import ResolutioStep from "./steps/ResolutioStep";

const STEP_COMPONENTS = {
  lectio: LectioStep,
  meditatio: MeditatioStep,
  oratio: OratioStep,
  contemplatio: ContemplatioStep,
  resolutio: ResolutioStep,
};

export default function StepContent({ stepId, passage, onComplete }) {
  const StepComponent = STEP_COMPONENTS[stepId];
  if (!StepComponent) return null;

  return <StepComponent passage={passage} onComplete={onComplete} />;
}
