import { Search, Trash2 } from "lucide-react";
import { formatDate } from "../../utils/date";

export const NoteList = ({ notes, activeId, search, onSearch, onSelect, onDelete }) => (
  <div className="surface flex h-full flex-col p-4">
    <div className="relative mb-4">
      <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
      <input className="input pl-10" value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search notes..." />
    </div>

    <div className="space-y-3 overflow-y-auto">
      {notes.map((note) => (
        <div
          key={note._id}
          className={`rounded-2xl border p-4 transition ${
            activeId === note._id
              ? "border-brand-500 bg-brand-50 dark:border-brand-400 dark:bg-brand-950/50"
              : "border-slate-100 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <button className="flex-1 text-left" onClick={() => onSelect(note)}>
              <p className="font-semibold">{note.title}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{formatDate(note.updatedAt)}</p>
            </button>
            <button
              type="button"
              className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
              onClick={() => onDelete(note._id)}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {note.tags?.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs dark:bg-slate-800">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);
