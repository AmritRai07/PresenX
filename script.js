const button = document.querySelector("button");

button.addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();

    if (name === "" || roll === "") {
        alert("Please fill all fields");
    } else {
        localStorage.setItem("studentName", name);
        localStorage.setItem("roll", roll);
        window.location.href = "dashboard.html";
    }
});