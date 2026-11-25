let studentName = "Aaliyan Ahmad Khan";
let rollNumber = " 2601610 ";
let department = "CT Department";
let semester = " 1st ";

let outputHTML =
  "<h2>STudent Information</h2>" +
  "<p>Name: " + studentName + "<p>" +
  "<p>Roll Number: " + rollNumber + "<p>" +
  "<p>department: " + department + "<p>" +
  "<p>semester: " + semester + "<p>";
document.getElementById("student-display").innerHTML = outputHTML;
