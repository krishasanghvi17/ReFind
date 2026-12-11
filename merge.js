
document.getElementById("myform").addEventListener("submit", function(event) {

    event.preventDefault();

    // Getting form valuespr
    let name = document.getElementById("student_name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let photo = document.getElementById("photo").files[0];
    let description = document.getElementById("description").value;
    let country = document.getElementById("country").value;

    let course = document.querySelector('input[name="course"]:checked');
    let confirm = document.getElementById("confirm").checked;

    let academicName = document.getElementById("academic_name").value;
    let marks10 = document.getElementById("marks_10").value;
    let marks12 = document.getElementById("marks_12").value;
    let cet = document.getElementById("cet_score").value;


    //name
    if (name.trim() == "") {
        alert("Name must be filled out");
        return;
    }

    //email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Enter a valid Email ID");
        return;
    }

    //age
    if (age == "" || Number(age) <= 0 || Number(age) > 20) {
        alert("Enter a valid age");
        return;
    }

    //  photo
    if (photo == null || !photo.type.startsWith("image/")) {
        alert("Please upload a valid image");
        return;
    }

    //  address
    if (description.trim() == "") {
        alert("Enter your address");
        return;
    }

    //  course
    if (course == null) {
        alert("Please select an engineering course");
        return;
    }

    // checkbox
    if (confirm == false) {
        alert("Please confirm your information");
        return;
    }

    // academic details
    if (academicName.trim() == "") {
        alert("Enter academic student name");
        return;
    }

    if (marks10 == "" || Number(marks10) < 0 || Number(marks10) > 100) {
        alert("Enter valid 10th marks");
        return;
    }

    if (marks12 == "" || Number(marks12) < 0 || Number(marks12) > 100) {
        alert("Enter valid 12th marks");
        return;
    }

    if (cet == "" || Number(cet) < 0) {
        alert("Enter valid CET score");
        return;
    }


    // If all details are correct
    alert("Form validated successfully!");

    document.getElementById("success").innerHTML = "Registration Successful!";


    // student details
    document.getElementById("result").innerHTML =
        "<h3>Submitted Student Details</h3>" +
        "<p><b>Name:</b> " + name + "</p>" +
        "<p><b>Email:</b> " + email + "</p>" +
        "<p><b>Age:</b> " + age + "</p>" +
        "<p><b>Address:</b> " + description + "</p>" +
        "<p><b>Country:</b> " + country + "</p>" +
        "<p><b>Course:</b> " + course.value + "</p>" +
        "<p><b>Academic Name:</b> " + academicName + "</p>" +
        "<p><b>10th Marks:</b> " + marks10 + "</p>" +
        "<p><b>12th Marks:</b> " + marks12 + "</p>" +
        "<p><b>CET Score:</b> " + cet + "</p>";

});
