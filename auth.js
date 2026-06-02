/* ==========================================
   P-Restaurant Services
   Authentication Module
========================================== */

/* Register User */
function registerUser(name, email, password) {

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(
        user => user.email === email
    );

    if (userExists) {
        return {
            success: false,
            message: "User already exists."
        };
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    return {
        success: true,
        message: "Registration successful."
    };
}

/* Login User */
function loginUser(email, password) {

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
        u =>
            u.email === email &&
            u.password === password
    );

    if (!user) {
        return {
            success: false,
            message: "Invalid email or password."
        };
    }

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(user)
    );

    return {
        success: true,
        message: "Login successful.",
        user: user
    };
}

/* Logout User */
function logoutUser() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
}

/* Check Login Status */
function isLoggedIn() {

    const user =
        localStorage.getItem("loggedInUser");

    return user !== null;
}

/* Get Current User */
function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("loggedInUser")
    );
}

/* Protect Pages */
function protectPage() {

    if (!isLoggedIn()) {

        alert("Please login first.");

        window.location.href =
            "login.html";
    }
}

/* Update User Profile */
function updateProfile(name) {

    let currentUser = getCurrentUser();

    if (!currentUser) return;

    currentUser.name = name;

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    users = users.map(user => {

        if (user.id === currentUser.id) {
            return currentUser;
        }

        return user;
    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(currentUser)
    );

    return true;
}

/* Delete Account */
function deleteAccount() {

    const currentUser = getCurrentUser();

    if (!currentUser) return;

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    users = users.filter(
        user => user.id !== currentUser.id
    );

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    localStorage.removeItem(
        "loggedInUser"
    );

    localStorage.removeItem(
        "cart"
    );

    alert("Account deleted.");

    window.location.href =
        "register.html";
}

/* Auto Display User Name */
function displayUserName(elementId) {

    const user = getCurrentUser();

    if (!user) return;

    const element =
        document.getElementById(elementId);

    if (element) {
        element.innerText =
            "Welcome, " + user.name;
    }
}

/* Debug Function */
function showAllUsers() {

    console.log(
        JSON.parse(
            localStorage.getItem("users")
        )
    );
}