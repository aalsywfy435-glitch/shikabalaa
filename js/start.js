function login() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    // بيانات الدخول
    var correctUsername = "shikabala";
    var correctPassword = "531986";

    if(user === correctUsername && pass === correctPassword) {

        localStorage.setItem("loggedIn", "true"); // لتذكر تسجيل الدخول

        // تحويل المستخدم للصفحة الرئيسية
        window.location.href = "index.html";

    } else {
        alert("Wrong username or password!");
    }
}
