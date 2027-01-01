import { useState } from 'react';

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedCourse = course.trim();
    const parsedAge = Number(age);

    if (!trimmedName || !age || !trimmedCourse || parsedAge <= 0) {
      setError('Please enter a valid name, age, and course.');
      return;
    }

    onAddStudent({
      name: trimmedName,
      age: parsedAge,
      course: trimmedCourse
    });

    setName('');
    setAge('');
    setCourse('');
    setError('');
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          min="1"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
      </div>
      {error && <p className="error-text">{error}</p>}
      <button type="submit" className="add-btn">Add Student</button>
    </form>
  );
}

export default StudentForm;