db.students.insertOne({
  name: 'Amit',
  age: 20,
  course: 'BCA'
});

db.students.insertMany([
  { name: 'Riya', age: 21, course: 'BSc' },
  { name: 'Karan', age: 22, course: 'BCA' },
  { name: 'Neha', age: 20, course: 'BBA' }
]);

db.students.find();
db.students.find({ age: 21 });
db.students.findOne({ name: 'Riya' });

db.students.updateOne(
  { name: 'Amit' },
  { $set: { age: 21 } }
);

db.students.updateMany(
  { course: 'BCA' },
  { $set: { course: 'Computer Applications' } }
);

db.students.deleteOne({ name: 'Neha' });
db.students.deleteMany({ age: 20 });