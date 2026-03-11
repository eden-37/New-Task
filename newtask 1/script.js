const form = document.getElementById("nameForm");

form.addEventListener("submit", function(event) {

    event.preventDefault(); 

    const name = document.getElementById("username").value;

    document.getElementById("output").textContent = "Welcome, " + name + "!";
});
