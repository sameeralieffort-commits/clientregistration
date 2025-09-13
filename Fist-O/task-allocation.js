document.addEventListener('DOMContentLoaded', function() {
    const displayProjectName = document.getElementById('displayProjectName');
    const displayDescription = document.getElementById('displayDescription');
    const displayProjectType = document.getElementById('displayProjectType');
    const employeeSelect = document.getElementById('employee');
    // const deadlineInput = document.getElementById('deadline');
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const countdownContainer = document.getElementById('countdownContainer');
    const countdownDisplay = document.getElementById('countdownDisplay');
    const allocateBtn = document.getElementById('allocateBtn');
    const allocationSuccess = document.getElementById('allocationSuccess');
    const allocationSheet = document.getElementById('allocationSheet');
    
    // Sheet elements
    const sheetEmployee = document.getElementById('sheetEmployee');
    const sheetProjectName = document.getElementById('sheetProjectName');
    const sheetProjectType = document.getElementById('sheetProjectType');
    const sheetDescription = document.getElementById('sheetDescription');
    const sheetDeadline = document.getElementById('sheetDeadline');

    let countdownInterval;

    // Load client data from localStorage
    function loadClientData() {
        const clientData = localStorage.getItem('clientData');
        if (clientData) {
            const data = JSON.parse(clientData);
            displayProjectName.textContent = data.projectName || '-';
            displayDescription.textContent = data.projectDescription || '-';
            displayProjectType.textContent = data.projectType || '-';
        }
    }

    // Format time remaining
    function formatTimeRemaining(ms) {
        if (ms <= 0) {
            return 'Deadline passed';
        }

        const days = Math.floor(ms / (1000 * 60 * 60 * 24));
        const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));

        let result = '';
        if (days > 0) result += `${days} day${days > 1 ? 's' : ''} `;
        if (hours > 0) result += `${hours} hour${hours > 1 ? 's' : ''} `;
        if (minutes > 0) result += `${minutes} minute${minutes > 1 ? 's' : ''}`;

        return result.trim() || 'Less than a minute';
    }

    // Update countdown display
    function updateCountdown() {
        const startValue = startDateInput.value;
        const endValue = endDateInput.value;
        
        if (!startValue || !endValue) {
            countdownContainer.style.display = 'none';
            return;
        }

        // const deadlineTime = new Date(deadlineValue).getTime();
         const endTime = new Date(endValue).getTime();
        const now = new Date().getTime();
        // const timeRemaining = deadlineTime - now;
         const timeRemaining = endTime - now;

        countdownContainer.style.display = 'block';
        countdownDisplay.textContent = formatTimeRemaining(timeRemaining);

        if (timeRemaining <= 0) {
            countdownDisplay.style.color = 'var(--destructive)';
        } else {
            countdownDisplay.style.color = 'var(--foreground)';
        }
    }

    // Handle deadline input change
    // deadlineInput.addEventListener('change', function() {
      function handleDateChange() {
        // Clear existing interval
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }

        // if (this.value) {
         if (startDateInput.value && endDateInput.value) {
            // Update immediately
            updateCountdown();
            
            // Update every minute
            countdownInterval = setInterval(updateCountdown, 60000);
        } else {
            countdownContainer.style.display = 'none';
        }
    // });
        }

    startDateInput.addEventListener('change', handleDateChange);
    endDateInput.addEventListener('change', handleDateChange);

    // Handle allocation
    allocateBtn.addEventListener('click', function() {
        const employee = employeeSelect.value;
        // const deadline = deadlineInput.value;
         const startDate = startDateInput.value;
        const endDate = endDateInput.value;
        
        // if (!employee || !deadline) {
        //     alert('Please select an employee and set a deadline.');
         if (!employee || !startDate || !endDate) {
            alert('Please select an employee and set start and end dates.');
            return;
        }

        // Get client data
        const clientData = localStorage.getItem('clientData');
        let projectData = {};
        if (clientData) {
            projectData = JSON.parse(clientData);
        }

        // Show success message
        allocationSuccess.style.display = 'block';
        allocationSuccess.scrollIntoView({ behavior: 'smooth' });

        // Populate allocation sheet
        setTimeout(() => {
            sheetEmployee.textContent = employee;
            sheetProjectName.textContent = projectData.projectName || '-';
            sheetProjectType.textContent = projectData.projectType || '-';
            sheetDescription.textContent = projectData.projectDescription || '-';
            
            // Format deadline for display
            // const deadlineDate = new Date(deadline);
            // const formattedDeadline = deadlineDate.toLocaleString('en-US', {
            const startDateFormatted = new Date(startDate).toLocaleString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
             const endDateFormatted = new Date(endDate).toLocaleString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            // sheetDeadline.textContent = formattedDeadline;
             sheetDeadline.textContent = `${startDateFormatted} - ${endDateFormatted}`;

            // Show allocation sheet
            allocationSheet.style.display = 'block';
            allocationSheet.scrollIntoView({ behavior: 'smooth' });

            // Store allocation data
            const allocationData = {
                employee: employee,
                // deadline: deadline,
                startDate: startDate,
                endDate: endDate,
                projectName: projectData.projectName,
                projectType: projectData.projectType,
                description: projectData.projectDescription,
                allocatedAt: new Date().toISOString()
            };
            
            localStorage.setItem('allocationData', JSON.stringify(allocationData));

        }, 1000);
    });

    // Form validation
    const inputs = document.querySelectorAll('select, input');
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

    // Initialize
    loadClientData();

    // Set minimum datetime to current time
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    // deadlineInput.min = `${year}-${month}-${day}T${hours}:${minutes}`;
    const minDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
    startDateInput.min = minDateTime;
     endDateInput.min = minDateTime;
});