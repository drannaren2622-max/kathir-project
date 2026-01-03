document.addEventListener('DOMContentLoaded', function() {
    // 1. Element-galai select seithal
    const passwordField = document.getElementById('passInput');
    const eyeIcon = document.getElementById('toggleEye');
    const loginForm = document.getElementById('loginForm');

    // 2. Eye Icon toggle logic (Password-ai kaatta/maraikka)
    if (eyeIcon && passwordField) {
        eyeIcon.addEventListener('click', function() {
            if (passwordField.type === 'password') {
                passwordField.type = 'text';
                this.classList.replace('fa-eye-slash', 'fa-eye');
            } else {
                passwordField.type = 'password';
                this.classList.replace('fa-eye', 'fa-eye-slash');
            }
        });
    }

    // 3. Login Button click seithaal vera page-ku sella
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Page refresh aavathai thadukkum
            console.log("Submitting..."); // Work aagudha-nu check panna
            window.location.href = "mainpagebus.html"; // Rename seidha file name
        });
    }
});