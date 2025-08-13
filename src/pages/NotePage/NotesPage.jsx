
import { useEffect, useState } from "react"
import s from "./NotesPage.module.css"
import NoteForm from "../../components/NoteForm/NoteForm";
import NoteCard from "../../components/NoteCard/NoteCard";
const NotesPage = () => {
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem("notes");
        return saved ? JSON.parse(saved) : []
    });
    const addNote = (note) => {
        setNotes((prev) => [...prev, {id: Date.now(), ...note}])
    }
    const deleteNote = (id) => {
        setNotes((prev) => prev.filter((note) => note.id !== id))
    }
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])
  return (
    <div className={s.page}>
      <NoteForm onAddNote={addNote}/>
      <div className={s.notesGrid}>
        {notes.length > 0 ? (notes.map((note) => (
            <NoteCard note={note} key={note.id} onDelete={deleteNote}/>
        ))) : (<p>Нет заметок. Добавь первую!</p>)}
      </div>
    </div>
  )
}

export default NotesPage
