import { useState } from 'react'

import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header'
import NotesPage from './pages/NotePage/NotesPage'

function App() {


  return (
    <BrowserRouter>
      <div className="app">
        <Header/>
        <main className="main">
          <Routes>
            <Route path='/' element={<NotesPage/>}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
