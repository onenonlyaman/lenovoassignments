use StudentDB

db.createCollection("students")

db.students.insertMany([
  { name: "Amit", age: 20, course: "BCA", marks: 85 },
  { name: "Riya", age: 21, course: "BSc", marks: 90 },
  { name: "Karan", age: 22, course: "BCA", marks: 78 }
])

db.students.find()

db.students.updateOne(
  { name: "Amit" },
  { $set: { marks: 92 } }
)

db.students.deleteOne({ name: "Karan" })

db.students.find()