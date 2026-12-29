const studentName = localStorage.getItem("studentName");
document.getElementById("welcome").textContent = "Welcome, " + studentName;

document.getElementById("mark").addEventListener("click", function () {
    const time = new Date().toLocaleTimeString();
    document.getElementById("status").textContent = "Present, marked at " + time;
});