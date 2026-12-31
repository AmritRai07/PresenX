const studentName = localStorage.getItem("studentName");
document.getElementById("welcome").textContent = "Welcome, " + studentName;

document.getElementById("mark").addEventListener("click", async function () {
    const roll = localStorage.getItem("roll");
    const code = prompt("Enter the class code");
    const response = await fetch("http://localhost:3000/?roll=" + encodeURIComponent(roll) + "&code=" + encodeURIComponent(code));
    document.getElementById("status").textContent = await response.text();
});