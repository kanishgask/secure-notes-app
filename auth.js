function login() {
    const password = document.getElementById("password").value;

    if (password === "1234") {
        localStorage.setItem("auth", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong password!");
    }
}
