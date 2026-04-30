import DOMPurify from "dompurify";

export const RecentNotes = ({ notes }) => (
  <div className="space-y-3">
    {notes.map((note) => (
      <div key={note._id} className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
        <p className="font-semibold">{note.title}</p>
        <div
          className="prose mt-2 max-w-none text-sm text-slate-500 dark:prose-invert dark:text-slate-400"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(note.content || "<p>No content yet.</p>") }}
        />
      </div>
    ))}
  </div>
);
