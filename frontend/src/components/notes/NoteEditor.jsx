import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ReactQuill from "react-quill";
import { Sparkles, WandSparkles } from "lucide-react";

export const NoteEditor = ({
  note,
  onChange,
  onSave,
  onSummarize,
  onFlashcards,
  aiSummary,
  flashcards,
  loading
}) => {
  const [mode, setMode] = useState("edit");

  if (!note) {
    return (
      <div className="surface flex h-full items-center justify-center p-8">
        <div className="text-center">
          <h3 className="text-xl font-semibold">Select or create a note</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Your editor, AI summary, and flashcards will appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="surface flex h-full flex-col p-5">
      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex-1">
          <input
            className="input text-lg font-semibold"
            value={note.title}
            onChange={(event) => onChange({ ...note, title: event.target.value })}
            placeholder="Untitled note"
          />
          <input
            className="input mt-3"
            value={note.tagsInput || ""}
            onChange={(event) => onChange({ ...note, tagsInput: event.target.value })}
            placeholder="Tags, comma separated"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={`btn-secondary ${mode === "edit" ? "border-brand-500 text-brand-600" : ""}`} onClick={() => setMode("edit")}>
            Edit
          </button>
          <button className={`btn-secondary ${mode === "preview" ? "border-brand-500 text-brand-600" : ""}`} onClick={() => setMode("preview")}>
            Markdown
          </button>
          <button className="btn-secondary gap-2" onClick={onSummarize} disabled={loading}>
            <Sparkles className="h-4 w-4" />
            AI Summary
          </button>
          <button className="btn-secondary gap-2" onClick={onFlashcards} disabled={loading}>
            <WandSparkles className="h-4 w-4" />
            Flashcards
          </button>
          <button className="btn-primary" onClick={onSave} disabled={loading}>
            Save Note
          </button>
        </div>
      </div>

      {mode === "edit" ? (
        <div className="min-h-[360px] flex-1">
          <ReactQuill theme="snow" value={note.content} onChange={(value) => onChange({ ...note, content: value })} className="h-[320px] md:h-[420px]" />
        </div>
      ) : (
        <div className="min-h-[360px] flex-1 overflow-y-auto rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
          <article className="prose max-w-none dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.content || "Nothing to preview yet."}</ReactMarkdown>
          </article>
        </div>
      )}

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">AI Summary</p>
          <div className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">{aiSummary || "Run AI Summary to generate a study digest."}</div>
        </div>
        <div className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Flashcards</p>
          <div className="mt-3 space-y-3">
            {flashcards.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">Generate flashcards to create quick revision prompts.</p>
            ) : (
              flashcards.map((card) => (
                <div key={card.id} className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800">
                  <p className="font-semibold">{card.front}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{card.back}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
