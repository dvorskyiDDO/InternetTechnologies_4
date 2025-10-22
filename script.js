const form = document.getElementById("form");
const inputs = form.querySelectorAll("input[required]");
const submitBtn = document.getElementById("submitBtn");
const successDiv = document.getElementById("success");
const welcomeText = document.getElementById("welcome-text");

const validators = {
    name: value => /^[A-ZА-ЯІЇЄ][a-zA-Zа-яА-ЯіІїЇєЄ]*$/.test(value.trim()),
    surname: value => /^[A-ZА-ЯІЇЄ][a-zA-Zа-яА-ЯіІїЇєЄ]*$/.test(value.trim()),
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    password: value => {
        return /[A-ZА-ЯІЇЄ]/.test(value) &&
               /[a-zа-яіїє]/.test(value) &&
               /\d/.test(value) &&
               /[!@#$%^&*]/.test(value) &&
               value.length >= 8;
    }
};

const errors = {
    name: "Має починатися з великої літери. Допускаються лише англійські або українські букви.",
    surname: "Має починатися з великої літери. Допускаються лише англійські або українські букви.",
    email: "Невірний формат e-mail (example@example.com).",
    password: "Пароль має містити мінімум 8 символів, одну велику, малу літеру, цифру та спецсимвол."
};

// 🔹 Жива валідація
inputs.forEach(input => {
    input.addEventListener("input", () => validateField(input));
});

function validateField(input) {
    const fieldName = input.name;
    const isValid = validators[fieldName](input.value);

    const errorEl = document.getElementById(fieldName + "Error");
    if (isValid) {
        input.classList.remove("invalid");
        input.classList.add("valid");
        errorEl.textContent = "";
    } else {
        input.classList.remove("valid");
        input.classList.add("invalid");
        errorEl.textContent = errors[fieldName];
    }
    checkFormValidity();
}

function checkFormValidity() {
    const allValid = Array.from(inputs).every(i => i.classList.contains("valid"));
    submitBtn.disabled = !allValid;
}

// 🔹 Показ/приховування пароля
document.getElementById("showPassword").addEventListener("change", e => {
    const passwordField = document.getElementById("password");
    passwordField.type = e.target.checked ? "text" : "password";
});

// 🔹 Відправлення форми
form.addEventListener("submit", e => {
    e.preventDefault();

    const allValid = Array.from(inputs).every(i => i.classList.contains("valid"));
    if (!allValid) {
        alert("Будь ласка, виправте помилки у формі!");
        return;
    }

    const userName = document.getElementById("name").value;
    console.log("Форма успішно відправлена!");
    console.log({
        name: userName,
        surname: document.getElementById("surname").value,
        email: document.getElementById("email").value
    });

    form.style.display = "none";
    successDiv.style.display = "flex";
    welcomeText.textContent = `REGISTRATION SUCCESSFUL! Welcome, ${userName}!`;

    setTimeout(() => {
        successDiv.style.display = "none";
        form.style.display = "block";
        form.reset();
        inputs.forEach(i => i.classList.remove("valid", "invalid"));
        submitBtn.disabled = true;
    }, 5000);
});
