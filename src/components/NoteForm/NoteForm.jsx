import React, { useState } from 'react'
import s from "./NoteForm.module.css"
const NoteForm = ({ onAddNote }) => {
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const submitForm = (e) => {
        e.preventDefault();
        if (!title.trim || !text.trim) return;
        onAddNote({title, text});
        setText('');
        setTitle('');
    }
  return (
    <form action="" className={s.form} onSubmit={submitForm}>
        <input className={s.input} value={title} type="text" placeholder='Заголовок Заметки' onChange={(e) => setTitle(e.target.value)}/>
        <textarea className={s.textarea} value={text} type="text" placeholder='Текст Заметки' onChange={(e) => setText(e.target.value)}/>
        <button className={s.button}>Добавить</button>
    </form>
  )
}

export default NoteForm
