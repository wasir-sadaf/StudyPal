import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { NoteList } from "../components/notes/NoteList";
import { NoteEditor } from "../components/notes/NoteEditor";
import { notesService } from "../services/notesService";
import { aiService } from "../services/aiService";
import { Loader } from "../components/ui/Loader";

const blankNote = {
  title: "",
  content: "",
  tags: [],
  tagsInput: ""
};

export const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const [flashcards, setFlashcards] = useState([]);

  const loadNotes = async (query = "") => {
    setLoading(true);
    try {
      const { data } = await notesService.list(query);
      setNotes(data.data);
      if (data.data.length && !selectedNote) {
        setSelectedNote({ ...data.data[0], tagsInput: data.data[0].tags?.join(", ") || "" });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes(search);
  }, [search]);

  const handleCreate = () => {
    setSelectedNote(blankNote);
    setAiSummary("");
    setFlashcards([]);
  };

  const handleSave = async () => {
    if (!selectedNote?.title?.trim()) {
      toast.error("Please add a note title first.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: selectedNote.title,
        content: selectedNote.content,
        tags: (selectedNote.tagsInput || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      };

      if (selectedNote._id) {
        await notesService.update(selectedNote._id, payload);
      } else {
        await notesService.create(payload);
      }

      await loadNotes(search);
      toast.success("Note saved.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    await notesService.remove(id);
    toast.success("Note deleted.");
    const updated = notes.filter((note) => note._id !== id);
    setNotes(updated);
    setSelectedNote(updated[0] ? { ...updated[0], tagsInput: updated[0].tags?.join(", ") || "" } : null);
  };

  const handleSummarize = async () => {
    if (!selectedNote?.content) return;
    setSaving(true);
    try {
      const { data } = await aiService.summarize(selectedNote.content);
      setAiSummary(data.data.summary);
    } finally {
      setSaving(false);
    }
  };

  const handleFlashcards = async () => {
    if (!selectedNote?.content) return;
    setSaving(true);
    try {
      const { data } = await aiService.flashcards(selectedNote.content);
      setFlashcards(data.data.flashcards);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader label="Loading notes..." />;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
      <div className="space-y-4">
        <button className="btn-primary w-full gap-2" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          New Note
        </button>
        <div className="h-[calc(100vh-240px)]">
          <NoteList
            notes={notes}
            activeId={selectedNote?._id}
            search={search}
            onSearch={setSearch}
            onDelete={handleDelete}
            onSelect={(note) => {
              setSelectedNote({ ...note, tagsInput: note.tags?.join(", ") || "" });
              setAiSummary("");
              setFlashcards([]);
            }}
          />
        </div>
      </div>

      <div className="min-h-[calc(100vh-240px)]">
        <NoteEditor
          note={selectedNote}
          onChange={setSelectedNote}
          onSave={handleSave}
          onSummarize={handleSummarize}
          onFlashcards={handleFlashcards}
          aiSummary={aiSummary}
          flashcards={flashcards}
          loading={saving}
        />
      </div>
    </div>
  );
};
