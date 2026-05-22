var fullName = document.getElementById("fullName")
var cnic = document.getElementById("cnic")
var course = document.getElementById("course")
var campus = document.getElementById("campus")
var image = document.getElementById("image")
var imageName = document.getElementById("imageName")

var studentImage = document.getElementById("studentImage")
var studentName = document.getElementById("studentName")
var studentCourse = document.getElementById("studentCourse")
var studentRollNo = document.getElementById("studentRollNo")
var studentCampus = document.getElementById("studentCampus")
var studentCnic = document.getElementById("studentCnic")

var idCard = document.getElementById("idCard")
var messege = document.querySelector(".message")

function generateIdCard() {
    var rollNum = ""
    for (let i = 0; i < 6; i++) {
        var randomNum = Math.floor(Math.random() * 10)
        rollNum += randomNum
    }

    if (!fullName.value.trim()) {
        return sweetie('error', 'Name Required', 'Please enter your name.');
    }

    if (!cnic.value.trim()) {
        return sweetie('error', 'CNIC Required', 'Please enter your CNIC number.');
    }

    if (cnic.value.length != 13) {
        return sweetie('error', 'Invalid CNIC', 'CNIC number must be 13 digits long.');
    }


    if (!course.value) {
        return sweetie('error', 'Course Required', 'Please select a course.');
    }

    if (!campus.value) {
        return sweetie('error', 'Campus Required', 'Please select a campus.');
    }

    if (image.files.length == 0) {
        return sweetie('error', 'Image Required', 'Please upload your image.');
    } else {
        var imageURL = URL.createObjectURL(image.files[0])
    }


    if (!idCard.classList.contains("active")) {
        idCard.classList.add("active")
        messege.style.visibility = "hidden"
    }

    idCard.scrollIntoView({ behavior: 'smooth' });

    studentName.innerText = fullName.value
    studentCnic.innerText = cnic.value
    studentCourse.innerText = course.value
    studentCampus.innerText = campus.value
    studentRollNo.innerText = rollNum
    studentImage.src = imageURL


    fullName.value = ""
    cnic.value = ""
    course.selectedIndex = 0
    campus.selectedIndex = 0
    image.value = ""
    imageName.style.display = "none"
    imageName.innerText = ""
}


function showImageName() {
    imageName.style.display = "block"
    imageName.innerText = "Selected: " + image.files[0].name
}



function sweetie(icon, title, messege) {
    Swal.fire({
        icon: icon,
        title: title,
        text: messege,
        heightAuto: false
    });
}