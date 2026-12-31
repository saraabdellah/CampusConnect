// ========================================
// 1. SELECT ELEMENTS
// ========================================

const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

const formTitle = document.getElementById("form-title");
const formDescription = document.getElementById("form-description");

const openRegister = document.getElementById("open-register");
const openLogin = document.getElementById("open-login");


// ========================================
// 2. SWITCH BETWEEN FORMS
// ========================================

function showLogin() {
// Open registration form when URL contains #register

if (window.location.hash === "#register") {
    showRegister();
}
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    formTitle.textContent = "Welcome Back!";

    formDescription.textContent =
        "Enter your details to access your account.";

}


function showRegister() {

    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    formTitle.textContent = "Create Account";

    formDescription.textContent =
        "Join CampusConnect and organize your academic life.";

}


loginTab.addEventListener("click", showLogin);

registerTab.addEventListener("click", showRegister);

openRegister.addEventListener("click", showRegister);

openLogin.addEventListener("click", showLogin);


// ========================================
// 3. PASSWORD VISIBILITY
// ========================================

const passwordButtons = document.querySelectorAll(".show-password");

passwordButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId = button.dataset.target;

        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            button.textContent = "Hide";

        } else {

            passwordInput.type = "password";

            button.textContent = "Show";

        }

    });

});


// ========================================
// 4. REGISTRATION FORM VALIDATION
// ========================================

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("full-name").value.trim();

    const email = document.getElementById("register-email").value.trim();

    const studentId = document.getElementById("student-id").value.trim();

    const password = document.getElementById("register-password").value;

    const confirmPassword = document.getElementById("confirm-password").value;

    const terms = document.getElementById("terms").checked;

    const message = document.getElementById("register-message");


    message.className = "form-message";


    if (fullName.length < 3) {

        showMessage(message, "Please enter your full name.", "error");

        return;

    }


    if (studentId.length < 2) {

        showMessage(message, "Please enter a valid student ID.", "error");

        return;

    }


    if (password.length < 8) {

        showMessage(message, "Password must contain at least 8 characters.", "error");

        return;

    }


    if (password !== confirmPassword) {

        showMessage(message, "Passwords do not match.", "error");

        return;

    }


    if (!terms) {

        showMessage(message, "Please accept the terms and conditions.", "error");

        return;

    }


    showMessage(
        message,
        "Registration form validated successfully! Backend registration will be added later.",
        "success"
    );

});


// ========================================
// 5. LOGIN FORM VALIDATION
// ========================================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();

    const password = document.getElementById("login-password").value;

    const message = document.getElementById("login-message");


    message.className = "form-message";


    if (!email || !password) {

        showMessage(message, "Please fill in all fields.", "error");

        return;

    }


    showMessage(
        message,
        "Your login form is valid. Actual login will be connected to the backend later.",
        "success"
    );

});


// ========================================
// 6. DISPLAY FORM MESSAGES
// ========================================

function showMessage(element, text, type) {

    element.textContent = text;

    element.className = "form-message " + type;

}


// ========================================
// 7. FORGOT PASSWORD
// ========================================

document.getElementById("forgot-password").addEventListener("click", function (event) {

    event.preventDefault();

    alert("Password recovery will be available after backend development.");

});


// ========================================
// 8. AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent = new Date().getFullYear();


console.log("CampusConnect authentication interface loaded.");