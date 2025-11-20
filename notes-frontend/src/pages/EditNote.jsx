import { useEffect, useState } from "react";
import { getNotes, updateNote } from "../api/notes";
import { useParams, useNavigate } from "react-router-dom";

export default function EditNote() {
  const { note_id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);

  useEffect(() => {
    getNotes().then((res) => {
      const target = res.data.find((n) => n.id == note_id);
      setNote(target);
    });
  }, []);

  if (!note) return <p>Cargando...</p>;

  const handleSave = async () => {
    await updateNote(note_id, {
      title: note.title,
      content: note.content,
    });
    navigate("/notes");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Editar Nota</h2>

      <input
        className="border p-2 mb-2 w-full"
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
      />

      <textarea
        rows="10"
        className="border p-2 w-full"
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
      />

      <button onClick={handleSave} className="bg-green-600 text-white py-2 px-4 mt-3">
        Guardar cambios
      </button>
    </div>
  );
}
