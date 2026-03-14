let phoneInput = document.getElementById("phone");


phoneInput.addEventListener("input", function () {


    let phone = phoneInput.value;



    let pattern = /^\+92[0-9]{10}$/;



    if (pattern.test(phone)) {

        phoneInput.classList.remove("is-invalid");
        phoneInput.classList.add("is-valid");

    } else {

        phoneInput.classList.remove("is-valid");
        phoneInput.classList.add("is-invalid");

    }

});

/* PASSWORD STRENGTH CHECK */

let password = document.getElementById("password");
let strengthFill = document.getElementById("strengthFill");

password.addEventListener("input", function () {

    let value = password.value;

    let strength = 0;

    if (value.length >= 6) {
        strength++;
    }

    if (/[A-Z]/.test(value)) {
        strength++;
    }

    if (/[!@#$%^&*]/.test(value)) {
        strength++;
    }

    if (strength === 1) {
        strengthFill.style.width = "33%";
        strengthFill.style.background = "red";
    }

    else if (strength === 2) {
        strengthFill.style.width = "66%";
        strengthFill.style.background = "orange";
    }

    else if (strength === 3) {
        strengthFill.style.width = "100%";
        strengthFill.style.background = "green";
    }

});