import React, { useEffect, useState } from 'react'

export default function EnrollmentPanel({ apiBase }){
  const [students,setStudents] = useState([])
  const [subjects,setSubjects] = useState([])
  const [teachers,setTeachers] = useState([])
  const [enrollments,setEnrollments] = useState([])
  const [sel,setSel] = useState({studentId:'', subjectId:'', teacherId:''})

  const loadAll = async()=>{
    const [s1,s2,s3,s4] = await Promise.all([
      fetch(apiBase + '/api/students').then(r=>r.json()),
      fetch(apiBase + '/api/subjects').then(r=>r.json()),
      fetch(apiBase + '/api/teachers').then(r=>r.json()),
      fetch(apiBase + '/api/enrollments').then(r=>r.json()),
    ])
    setStudents(s1); setSubjects(s2); setTeachers(s3); setEnrollments(s4)
  }

  useEffect(()=>{ loadAll() },[])

  const enroll = async(e)=>{
    e.preventDefault()
    const params = new URLSearchParams(sel)
    await fetch(apiBase + '/api/enrollments?' + params.toString(), { method:'POST' })
    setSel({studentId:'', subjectId:'', teacherId:''})
    loadAll()
  }

  return (
    <div>
      <h3>Enroll Student</h3>
      <form onSubmit={enroll} className="grid" style={{gridTemplateColumns:'repeat(4, 1fr)', gap:'0.75rem', alignItems:'end'}}>
        <label>Student
          <select required value={sel.studentId} onChange={e=>setSel({...sel, studentId:e.target.value})}>
            <option value="">Select...</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.email})</option>)}
          </select>
        </label>
        <label>Subject
          <select required value={sel.subjectId} onChange={e=>setSel({...sel, subjectId:e.target.value})}>
            <option value="">Select...</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
          </select>
        </label>
        <label>Teacher
          <select required value={sel.teacherId} onChange={e=>setSel({...sel, teacherId:e.target.value})}>
            <option value="">Select...</option>
            {teachers.map(t => <option key={t.id} value={t.id}>{t.name} ({t.email})</option>)}
          </select>
        </label>
        <button type="submit">Enroll</button>
      </form>

      <h3>Enrollments</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Subject</th>
            <th>Teacher</th>
            <th>Enrolled At</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.student?.name}</td>
              <td>{e.subject?.name} ({e.subject?.code})</td>
              <td>{e.teacher?.name}</td>
              <td>{new Date(e.enrolledAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
