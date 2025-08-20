import React, { useEffect, useState } from 'react'
import EntityPanel from './components/EntityPanel.jsx'
import EnrollmentPanel from './components/EnrollmentPanel.jsx'

const API = (path) => `http://localhost:8080${path}`

export default function App(){
  const [active, setActive] = useState('students')

  useEffect(()=>{
    const ids = ['students','subjects','teachers','enrollments']
    ids.forEach(id => {
      const el = document.getElementById(`tab-${id}`)
      if(el) el.onclick = (e)=>{ e.preventDefault(); setActive(id) }
    })
  },[])

  return (
    <main className="container">
      <section className="card" style={{marginTop:'1rem'}}>
        <hgroup>
          <h2 style={{margin:0}}>Class Management System</h2>
          <p style={{margin:0}}>Add students, subjects, teachers and manage enrollments</p>
        </hgroup>
        {active === 'students' && (
          <EntityPanel
            title="Students"
            fields={[
              {key:'name', label:'Name', type:'text', required:true},
              {key:'email', label:'Email', type:'email', required:true},
            ]}
            endpoint="/api/students"
            apiBase={API('')}
          />
        )}
        {active === 'subjects' && (
          <EntityPanel
            title="Subjects"
            fields={[
              {key:'name', label:'Name', type:'text', required:true},
              {key:'code', label:'Code', type:'text', required:true},
            ]}
            endpoint="/api/subjects"
            apiBase={API('')}
          />
        )}
        {active === 'teachers' && (
          <EntityPanel
            title="Teachers"
            fields={[
              {key:'name', label:'Name', type:'text', required:true},
              {key:'email', label:'Email', type:'email', required:true},
            ]}
            endpoint="/api/teachers"
            apiBase={API('')}
          />
        )}
        {active === 'enrollments' && <EnrollmentPanel apiBase={API('')} />}
      </section>
      <footer style={{opacity:.7, marginTop:'1rem'}}>
        <small>Backend: <code>http://localhost:8080</code> • Frontend: <code>http://localhost:5173</code></small>
      </footer>
    </main>
  )
}
