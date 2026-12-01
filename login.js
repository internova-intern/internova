
// ======================================
// INTERNOVA - LOGIN & REGISTER SYSTEM
// ======================================

// GET HTML ELEMENTS

const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");


// ======================================
// SWITCH BETWEEN LOGIN AND REGISTER
// ======================================

showRegister.addEventListener("click", function(e) {
    e.preventDefault();

    loginBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
});

showLogin.addEventListener("click", function(e) {
    e.preventDefault();

    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
});


// ======================================
// REGISTER FUNCTION
// ======================================

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    // GET REGISTER DETAILS

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email")
        .value.trim().toLowerCase();

    const registerNumber = document.getElementById("registerNumber")
        .value.trim();

    const department = document.getElementById("department").value;

    const year = document.getElementById("year").value;

    const accountType = document.getElementById("accountType").value;

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("registerMessage");


    // PASSWORD VALIDATION

    if (password.length < 6) {
        message.style.color = "red";
        message.textContent =
            "Password must contain at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match!";
        return;
    }


    // GET EXISTING USERS

    let users = JSON.parse(
        localStorage.getItem("internovaUsers")
    ) || [];


    // CHECK EXISTING ACCOUNT

    const existingUser = users.find(user =>
        user.email === email ||
        user.registerNumber === registerNumber
    );

    if (existingUser) {
        message.style.color = "red";
        message.textContent =
            "Email or Register Number already exists!";
        return;
    }


    // CREATE NEW USER

    const newUser = {
        name: name,
        email: email,
        registerNumber: registerNumber,
        department: department,
        year: year,
        accountType: accountType,
        password: password
    };


    // SAVE USER

    users.push(newUser);

    localStorage.setItem(
        "internovaUsers",
        JSON.stringify(users)
    );


    // SUCCESS MESSAGE

    message.style.color = "green";
    message.textContent =
        "Registration successful! Please login.";


    // CLEAR REGISTER FORM

    document.getElementById("registerForm").reset();

});


// ======================================
// LOGIN FUNCTION
// ======================================

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();


    // GET LOGIN DETAILS

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");


    // GET REGISTERED USERS

    let users = JSON.parse(
        localStorage.getItem("internovaUsers")
    ) || [];


    // VERIFY USER

    const user = users.find(user =>
        user.email === email &&
        user.password === password
    );


    // IF LOGIN SUCCESSFUL

    if (user) {

        // SAVE CURRENT USER DETAILS

        localStorage.setItem(
            "internovaCurrentUser",
            JSON.stringify({
                name: user.name,
                email: user.email,
                registerNumber: user.registerNumber,
                department: user.department,
                year: user.year,
                accountType: user.accountType
            })
        );


        // SUCCESS MESSAGE

        message.style.color = "green";
        message.textContent = "Login successful! Redirecting...";


        // REDIRECT BASED ON ACCOUNT TYPE

        setTimeout(function() {

            if (user.accountType === "student") {

                window.location.href = "index.html?view=student";

            }

            else if (user.accountType === "staff") {

                window.location.href = "index.html?view=faculty";

            }

            else {

                message.style.color = "red";
                message.textContent = "Invalid account type.";

            }

        }, 1000);

    }

    else {

        // LOGIN FAILED

        message.style.color = "red";
        message.textContent = "Invalid email or password!";

    }

});
