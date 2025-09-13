document.addEventListener('DOMContentLoaded', function() {
    const projectTypeSelect = document.getElementById('projectType');
    const customTypeGroup = document.getElementById('customTypeGroup');
    const customTypeInput = document.getElementById('customType');
    const form = document.getElementById('clientForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const successMessage = document.getElementById('successMessage');

    // Handle project type dropdown change
    projectTypeSelect.addEventListener('change', function() {
        if (this.value === 'other') {
            customTypeGroup.style.display = 'block';
            customTypeInput.required = true;
        } else {
            customTypeGroup.style.display = 'none';
            customTypeInput.required = false;
            customTypeInput.value = '';
        }
    });

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        submitBtn.disabled = true;
        submitText.style.display = 'none';
        loadingSpinner.style.display = 'block';

        // Collect form data
        const formData = new FormData(form);
        const clientData = {};
        
        for (let [key, value] of formData.entries()) {
            clientData[key] = value;
        }

        // If "other" is selected, use custom type
        if (clientData.projectType === 'other') {
            clientData.projectType = clientData.customType;
        }

        // Store data in localStorage for the next page
        localStorage.setItem('clientData', JSON.stringify(clientData));

        // Simulate API call
        setTimeout(() => {
            // Hide loading state
            submitBtn.disabled = false;
            submitText.style.display = 'block';
            loadingSpinner.style.display = 'none';
            
            // Show success message
            successMessage.style.display = 'block';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth' });
            
            // Redirect to task allocation page after 2 seconds
            setTimeout(() => {
                window.location.href = 'task-allocation.html';
            }, 2000);
            
        }, 2000); // 2 second loading simulation
    });

    // Form validation styling
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.checkValidity()) {
                this.style.borderColor = 'var(--accent)';
            } else {
                this.style.borderColor = 'var(--destructive)';
            }
        });

        input.addEventListener('input', function() {
            if (this.style.borderColor === 'var(--destructive)' && this.checkValidity()) {
                this.style.borderColor = 'var(--border)';
            }
        });
    });
});

// only accept numeric value

const phoneInput = document.getElementById('contactPhone');
phoneInput.addEventListener('input', function() {
  this.value = this.value.replace(/\D/g, '');
});
