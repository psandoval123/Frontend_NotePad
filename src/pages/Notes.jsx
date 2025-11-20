import { useEffect, useState } from "react";
import { getNotes, deleteNote, createNote } from "../api/notes";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: "", content: "" });

  const loadNotes = async () => {
    const res = await getNotes();
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleCreate = async () => {
    await createNote(newNote);
    setNewNote({ title: "", content: "" });
    loadNotes();
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Mis notas</h2>

      <div className="mb-6 p-4 bg-gray-100 rounded">
        <h3 className="font-bold mb-2">Nueva nota</h3>
        <input
          className="border p-2 mb-2 w-full"
          placeholder="Título"
          value={newNote.title}
          onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
        />
        <textarea
          className="border p-2 w-full"
          rows="5"
          placeholder="Contenido (markdown)"
          value={newNote.content}
          onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
        />
        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white mt-2 py-1 px-4"
        >
          Crear
        </button>
      </div>

      <div className="grid gap-4">
        {notes.map((n) => (
          <div key={n.id} className="p-4 border rounded bg-white shadow">
            <h3 className="font-bold text-lg">{n.title}</h3>
            <div className="mt-2 prose prose-slate max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {n.content}
              </ReactMarkdown>
            </div>
            <div className="mt-4 flex gap-4">
              <Link to={`/edit/${n.id}`} className="text-blue-600">
                Editar
              </Link>
              <button
                onClick={() => deleteNote(n.id).then(loadNotes)}
                className="text-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}