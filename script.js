
// Regular Expression Patterns

const namePattern = /^[A-Za-z0-9 ]{3,20}$/;

const userPattern = /^[A-Za-z0-9_]{3,20}$/;

const emailPattern = /^[\w-]+(?:\.[\w-]+)*@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;

const passPattern = /^[A-Za-z0-9!@#$%^&*()_]{6,20}$/;


// Validation Function

function validateForm() {

    // Get values from input fields

    const name = document.getElementById("name").value.trim();

    const username = document.getElementById("username").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;


    // Clear previous messages

    document.getElementById("nameError").textContent = "";

    document.getElementById("usernameError").textContent = "";

    document.getElementById("emailError").textContent = "";

    document.getElementById("passwordError").textContent = "";

    document.getElementById("success").textContent = "";


    // Variable to check form status

    let valid = true;


    // Validate Name

    if (name === "") {

        document.getElementById("nameError").textContent =
        "Name is required";

        valid = false;

    } else if (!namePattern.test(name)) {

        document.getElementById("nameError").textContent =
        "Name must be 3-20 characters";

        valid = false;
    }


    // Validate Username

    if (username === "") {

        document.getElementById("usernameError").textContent =
        "Username is required";

        valid = false;

    } else if (!userPattern.test(username)) {

        document.getElementById("usernameError").textContent =
        "Invalid username (3-20 characters)";

        valid = false;
    }


    // Validate Email

    if (email === "") {

        document.getElementById("emailError").textContent =
        "Email is required";

        valid = false;

    } else if (!emailPattern.test(email)) {

        document.getElementById("emailError").textContent =
        "Enter a valid email address";

        valid = false;
    }


    // Validate Password

    if (password === "") {

        document.getElementById("passwordError").textContent =
        "Password is required";

        valid = false;

    } else if (!passPattern.test(password)) {

        document.getElementById("passwordError").textContent =
        "Password must be 6-20 characters";

        valid = false;
    }


    // Check final result

    if (valid) {

        document.getElementById("success").textContent =
        "Registration successful!";

        return false;
    }

    return false;
}
