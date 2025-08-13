import React from 'react'
import s from "./NoteCard.module.css"
const NoteCard = ({note, onDelete}) => {
  return (
    <div className={s.card}>
      <h3 className={s.title}>{note.title}</h3>
      <p className={s.text}>{note.text}</p>
      <button className={s.delete} onClick={() => onDelete(note.id)}>❌</button>
    </div>
  )
}

export default NoteCard
