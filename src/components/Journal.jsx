import { useState, useEffect } from "react";

const STORAGE_KEY = "lectio-divina-journal";

export default function Journal({ passageRef, stepId }) {
  const storageKey = `${STORAGE_KEY}-${passageRef}-${stepId}`;
  const [text, setText] = useState(() => localStorage.getItem(storageKey) ?? "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setText(localStorage.getItem(storageKey) ?? "");
    setSaved(false);
  }, [storageKey]);

  const save = () => {
    localStorage.setItem(storageKey, text);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs uppercase tracking-widest text-stone-400">
        Your reflection
      </label>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved(false);
        }}
        placeholder="Write what stirs in you…"
        rows={5}
        className="w-full resize-none bg-stone-50 border border-stone-200 rounded-xl p-4 text-stone-700 text-sm leading-relaxed placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-300 transition"
      />
      <div className="flex items-center justify-between">
        <button
          onClick={save}
          className="px-4 py-1.5 rounded-full bg-amber-700 text-amber-50 text-xs tracking-wider hover:bg-amber-800 transition-colors"
        >
          Save note
        </button>
        {saved && (
          <span className="text-xs text-green-600 italic">Saved.</span>
        )}
        {text.length > 0 && !saved && (
          <span className="text-xs text-stone-400">{text.length} chars</span>
        )}
      </div>
    </div>
  );
}
