import Timer from "./Timer";
import Journal from "./Journal";
import PassageCard from "./PassageCard";

const STEP_CONFIG = {
  lectio: {
    title: "Lectio — Sacred Reading",
    color: "amber",
    timerSeconds: 3 * 60,
    timerLabel: "Reading silence",
    instruction:
      "Read the passage slowly, aloud if possible. Let the words wash over you. When a word or phrase catches your attention, pause and dwell with it. Then read once more.",
    prompt: "What word or phrase stands out to you?",
    icon: "📖",
  },
  meditatio: {
    title: "Meditatio — Meditation",
    color: "stone",
    timerSeconds: 5 * 60,
    timerLabel: "Meditation silence",
    instruction:
      "Take the word or phrase that caught your attention and turn it over in your mind and heart. Let it interact with your memories, desires, and questions. Chew on it slowly like a piece of bread.",
    prompt: "What does this word or phrase stir in you? How does it speak to your life?",
    icon: "🕯️",
  },
  oratio: {
    title: "Oratio — Prayer",
    color: "amber",
    timerSeconds: 5 * 60,
    timerLabel: "Prayer silence",
    instruction:
      "Allow what has moved you to become prayer. Speak honestly to God — gratitude, petition, lament, wonder, surrender. This is conversation, not performance. Rest in God's presence as you pray.",
    prompt: "Write your prayer or what you wish to say to God.",
    icon: "🙏",
  },
  contemplatio: {
    title: "Contemplatio — Contemplation",
    color: "stone",
    timerSeconds: 8 * 60,
    timerLabel: "Contemplative silence",
    instruction:
      "Move beyond words. Simply rest in God's loving presence. Release all thoughts and images. You do not need to do anything — only be still and receive. Let God hold you.",
    prompt: "After your time of silence, what remains? What do you carry with you?",
    icon: "✨",
  },
};

export default function StepContent({ stepId, passage, onComplete }) {
  const config = STEP_CONFIG[stepId];
  if (!config) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <span className="text-3xl">{config.icon}</span>
        <h2 className="mt-2 text-xl md:text-2xl font-light tracking-wide text-stone-800">
          {config.title}
        </h2>
      </div>

      <PassageCard passage={passage} />

      <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
        <p className="text-stone-600 leading-relaxed text-sm md:text-base mb-6 italic">
          {config.instruction}
        </p>

        <div className="flex flex-col items-center gap-2 mb-6">
          <p className="text-xs uppercase tracking-widest text-stone-400">
            {config.timerLabel}
          </p>
          <Timer seconds={config.timerSeconds} />
        </div>
      </div>

      <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-7 shadow-sm">
        <p className="text-stone-600 text-sm mb-4 font-medium">{config.prompt}</p>
        <Journal passageRef={passage?.reference ?? "daily"} stepId={stepId} />
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          className="px-6 py-2.5 rounded-full bg-stone-800 text-stone-100 text-sm tracking-wider hover:bg-stone-900 transition-colors"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
