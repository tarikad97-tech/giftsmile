const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");

// حساب افتراضي
const adminUser = {
    username: "admin",
    password: "123456"
};

// تحقق عند الضغط على زر تسجيل الدخول
loginBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if(username === adminUser.username && password === adminUser.password){
        // تسجيل الدخول ناجح
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "admin.html";
    } else {
        errorMsg.innerText = "اسم المستخدم أو كلمة المرور خاطئة ❌";
    }
});

// إذا كان المستخدم بالفعل مسجل الدخول، نوجهه مباشرة للصفحة
if(localStorage.getItem("isLoggedIn") === "true"){
    window.location.href = "admin.html";
}