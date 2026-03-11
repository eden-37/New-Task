let students = [];

const inputField = document.getElementById("studentInput");
const addButton = document.getElementById("addStudentBtn");
const listArea = document.getElementById("studentList");

addButton.addEventListener("click", function(){

    const studentName = inputField.value;

    students.push(studentName);

    listArea.innerHTML = "";

    for(let i = 0; i < students.length; i++){
        listArea.innerHTML += "<li>" + students[i] + "</li>";
    }

    inputField.value = "";
});

