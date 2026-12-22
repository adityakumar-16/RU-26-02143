
function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting ABC College Annual Fest!";
}

fetch("student.json")
    .then(response => response.json())
    .then(data => {
        document.getElementById("student").innerHTML =
            "Name: " + data.name +
            "<br>Roll Number: " + data.rollNumber +
            "<br>Section: " + data.section;
    })
    .catch(error => {
        document.getElementById("student").innerHTML =
            "Student information could not be loaded.";
    });
