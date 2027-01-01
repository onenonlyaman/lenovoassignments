function StudentCard({ student, onDelete }) {
  return (
    <article className="student-card">
      <div>
        <h3>{student.name}</h3>
        <p>Age: {student.age}</p>
        <p>Course: {student.course}</p>
      </div>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </article>
  );
}

export default StudentCard;