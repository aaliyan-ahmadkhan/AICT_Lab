function calculateAge() {
    let birthYear = prompt("Please enter your birth year (e.g., 2005):");

    if (birthYear !== null && birthYear.trim() !== "" && !isNaN(birthYear)) {
        let currentYear = 2026;
        let age = currentYear - Number(birthYear);
        document.getElementById("result").innerHTML = "Your age in " + currentYear + " is: " + age + " years old.";
    } else {
        document.getElementById("result").innerHTML = "Please enter a valid numeric birth year.";
    }
}
