const findMissingStudent = (yesterday, today) => {
  Your code here
  let missingStudent = ""
  yesterday.forEach((student) => {
    if (!today.includes(student)) {
      missingStudent = student
    }

  }
  )
  console.log(missingStudent)



}



findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
);
// "Reuben"

findMissingStudent(
  ["Alex", "Jordan"],
  ["Jordan", "Alex"]
);
// "" (no one missing)


