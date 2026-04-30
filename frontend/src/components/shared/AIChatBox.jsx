import { useState } from "react";
import { SendHorizontal } from "lucide-react";

export const AIChatBox = ({ messages, onSend, loading }) => {
  const [input, setInput] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim()) return;
    await onSend(input);
    setInput("");
  };

  return (
    <div className="surface flex h-[70vh] flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 ${
              message.role === "user"
                ? "ml-auto bg-brand-600 text-white"
                : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100"
            }`}
          >
            {message.content}
          </div>
        ))}
        {loading ? (
          <div className="max-w-[85%] rounded-3xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-800">StudyPal is thinking...</div>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-slate-200 p-4 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="input"
            placeholder="Ask about study plans, revision, homework, or note summaries..."
          />
          <button className="btn-primary p-3" disabled={loading}>
            <SendHorizontal className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
