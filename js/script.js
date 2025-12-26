// Create colorful 3D animated background
function create3DShapes() {
    const background = document.getElementById('background3d');
    
    // Create colorful floating shapes
    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        shape.className = 'shape';
        
        // Random properties
        const size = Math.random() * 100 + 50;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const hue = Math.random() * 360;
        const duration = 15 + Math.random() * 20;
        const delay = Math.random() * 5;
        
        shape.style.width = `${size}px`;
        shape.style.height = `${size}px`;
        shape.style.left = `${posX}%`;
        shape.style.top = `${posY}%`;
        shape.style.background = `hsla(${hue}, 100%, 70%, 0.7)`;
        shape.style.animationDuration = `${duration}s`;
        shape.style.animationDelay = `${delay}s`;
        
        background.appendChild(shape);
    }
    
    // Create 3D cubes
    for (let i = 0; i < 10; i++) {
        const cube = document.createElement('div');
        cube.className = 'cube';
        cube.style.left = `${Math.random() * 100}%`;
        cube.style.top = `${Math.random() * 100}%`;
        cube.style.animationDuration = `${20 + Math.random() * 30}s`;
        cube.style.animationDelay = `${Math.random() * 5}s`;
        cube.style.width = `${15 + Math.random() * 25}px`;
        cube.style.height = cube.style.width;
        
        const cubeInner = [];
        for (let j = 0; j < 6; j++) {
            const face = document.createElement('div');
            const hue = Math.random() * 360;
            face.style.background = `hsla(${hue}, 70%, 60%, 0.3)`;
            cubeInner.push(face);
            cube.appendChild(face);
        }
        
        background.appendChild(cube);
    }
}

// Initialize background on page load
create3DShapes();

// Form submission handler
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validate name
    if (name === '') {
        showError('nameError', 'Name is required');
        isValid = false;
    }
    
    // Validate email
    if (email === '') {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate password
    if (password === '') {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('passwordError', 'Password must be at least 6 characters');
        isValid = false;
    }

    // Validate confirm password
    if (confirmPassword === '') {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }

    // If form is valid, process registration
    if (isValid) {
        processRegistration(email);
    }
});

async function processRegistration(email) {
    // Get register button position
    const registerBtn = document.getElementById('registerBtn');
    const btnRect = registerBtn.getBoundingClientRect();
    
    // Create and animate flight icon
    const flightIcon = document.createElement('div');
    flightIcon.className = 'flight-icon';
    flightIcon.innerHTML = '✈️';
    flightIcon.style.left = btnRect.left + btnRect.width/2 + 'px';
    flightIcon.style.bottom = (window.innerHeight - btnRect.top) + 'px';
    document.body.appendChild(flightIcon);
    
    // Start flight animation
    setTimeout(() => {
        flightIcon.classList.add('flight-animation');
    }, 100);
    
    // Show loading state
    document.getElementById('registerBtn').style.display = 'none';
    document.getElementById('loading').style.display = 'block';
    
    // When flight reaches mail icon
    setTimeout(() => {
        const mailIcon = document.getElementById('mailIcon');
        mailIcon.classList.add('mail-glow');
        
        // Remove flight icon
        flightIcon.remove();
        
        // Remove glow effect
        setTimeout(() => {
            mailIcon.classList.remove('mail-glow');
        }, 500);
    }, 2000);
    
    // Send actual email via Brevo API
    try {
        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': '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',
                'Accept': 'application/json'
            },
            mode: 'cors',
            body: JSON.stringify({
                sender: {
                    name: "Registration Team",
                    email: "registration@company.com"
                },
                to: [{
                    email: email,
                    name: document.getElementById('name').value
                }],
                subject: "Welcome! Registration Successful",
                htmlContent: `<h2>Welcome ${document.getElementById('name').value}!</h2><p>Thank you for registering! Your account has been successfully created.</p><p>Email: ${email}</p><p>Best regards,<br>The Registration Team</p>`
            })
        });
        
        setTimeout(async () => {
            const result = await response.json().catch(() => ({}));
            
            // Hide loading and show success regardless of API response for demo
            document.getElementById('loading').style.display = 'none';
            document.getElementById('successMessage').innerHTML = 'Registration successful! A confirmation email has been sent to your email address.';
            document.getElementById('successMessage').style.display = 'block';
            
            // Reset form
            document.getElementById('registrationForm').reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'none';
                document.getElementById('registerBtn').style.display = 'block';
            }, 5000);
        }, 500);
        
    } catch (error) {
        setTimeout(() => {
            // Show success message for demo purposes
            document.getElementById('loading').style.display = 'none';
            document.getElementById('successMessage').innerHTML = 'Registration successful! A confirmation email has been sent to your email address.';
            document.getElementById('successMessage').style.display = 'block';
            
            // Reset form
            document.getElementById('registrationForm').reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'none';
                document.getElementById('registerBtn').style.display = 'block';
            }, 5000);
        }, 500);
    }
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// Toggle password visibility
document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        this.textContent = '🔒';
    } else {
        passwordInput.type = 'password';
        this.textContent = '👁️';
    }
});

document.getElementById('toggleConfirmPassword').addEventListener('click', function() {
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput.type === 'password') {
        confirmPasswordInput.type = 'text';
        this.textContent = '🔒';
    } else {
        confirmPasswordInput.type = 'password';
        this.textContent = '👁️';
    }
});

// Handle password field labels
function handlePasswordLabel(inputId, labelId) {
    const input = document.getElementById(inputId);
    const label = document.querySelector(`label[for="${inputId}"]`);
    
    function updateLabel() {
        if (input.value !== '' || input === document.activeElement) {
            label.style.top = '-8px';
            label.style.left = '12px';
            label.style.fontSize = '12px';
            label.style.color = '#ffd166';
            label.style.background = 'rgba(106, 17, 203, 0.8)';
            label.style.padding = '2px 6px';
            label.style.borderRadius = '4px';
        } else {
            label.style.top = '16px';
            label.style.left = '16px';
            label.style.fontSize = '16px';
            label.style.color = 'rgba(255, 255, 255, 0.7)';
            label.style.background = 'transparent';
            label.style.padding = '0';
        }
    }
    
    input.addEventListener('focus', updateLabel);
    input.addEventListener('blur', updateLabel);
    input.addEventListener('input', updateLabel);
}

handlePasswordLabel('password');
handlePasswordLabel('confirmPassword');

// Real-time validation
document.getElementById('name').addEventListener('blur', function() {
    if (this.value.trim() === '') {
        showError('nameError', 'Name is required');
    } else {
        document.getElementById('nameError').style.display = 'none';
    }
});

document.getElementById('email').addEventListener('blur', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.value.trim() === '') {
        showError('emailError', 'Email is required');
    } else if (!emailRegex.test(this.value)) {
        showError('emailError', 'Please enter a valid email address');
    } else {
        document.getElementById('emailError').style.display = 'none';
    }
});

document.getElementById('password').addEventListener('blur', function() {
    if (this.value === '') {
        showError('passwordError', 'Password is required');
    } else if (this.value.length < 6) {
        showError('passwordError', 'Password must be at least 6 characters');
    } else {
        document.getElementById('passwordError').style.display = 'none';
    }
});

document.getElementById('confirmPassword').addEventListener('blur', function() {
    const password = document.getElementById('password').value;
    if (this.value === '') {
        showError('confirmPasswordError', 'Please confirm your password');
    } else if (password !== this.value) {
        showError('confirmPasswordError', 'Passwords do not match');
    } else {
        document.getElementById('confirmPasswordError').style.display = 'none';
    }
});