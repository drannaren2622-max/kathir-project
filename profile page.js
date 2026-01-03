document.addEventListener('DOMContentLoaded', function() {
    const profileForm = document.getElementById('profileForm');
    const phoneField = document.getElementById('phone');
    const fileInput = document.getElementById('fileInput');
    const profileImg = document.getElementById('profileImg');

    // Image Preview
    fileInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => profileImg.src = e.target.result;
            reader.readAsDataURL(file);
        }
    });

    // Phone Formatting (12345 67890)
    phoneField.addEventListener('input', function(e) {
        let val = e.target.value.replace(/\D/g, ''); 
        if (val.length > 5) {
            e.target.value = val.slice(0, 5) + ' ' + val.slice(5, 10);
        } else {
            e.target.value = val;
        }
    });

    // Toggle "Others" Inputs
    function setupToggle(selectId, inputId) {
        const select = document.getElementById(selectId);
        const input = document.getElementById(inputId);
        select.addEventListener('change', function() {
            input.style.display = (this.value === 'Others') ? 'block' : 'none';
        });
    }
    setupToggle('deptSelect', 'otherDeptInput');
    setupToggle('stateSelect', 'otherStateInput');
    setupToggle('districtSelect', 'otherDistrictInput');

    // Update 3: Form Submit & Redirect
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Profile details submitted successfully!");
        
        // Redirecting to the Main Search Page (index.html)
        window.location.href = "mainpagebus.html"; 
    });
});