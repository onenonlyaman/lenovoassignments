import { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentCard from './components/StudentCard';

const initialStudents = [
  { id: 1, name: 'Amit Sharma', age: 20, course: 'BCA' },
  { id: 2, name: 'Riya Patel', age: 21, course: 'BSc Computer Science' }
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  function handleAddStudent(student) {
    setStudents((prev) => [...prev, { ...student, id: Date.now() }]);
  }

  function handleDeleteStudent(id) {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Student Management App</h1>
        <p>Add, view, and remove student records.</p>
      </header>

      <StudentForm onAddStudent={handleAddStudent} />

      <section className="student-list">
        <h2>Students ({students.length})</h2>
        {students.length === 0 ? (
          <p className="empty-state">No student records yet. Add one above.</p>
        ) : (
          <div className="cards-grid">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onDelete={handleDeleteStudent}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;