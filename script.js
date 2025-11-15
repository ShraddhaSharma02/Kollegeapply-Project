// Get university name from page title
const getUniversityName = () => {
    const title = document.title;
    if (title.includes('SRM')) return 'SRM University';
    if (title.includes('KIITEE')) return 'KIITEE University';
    return 'University';
};

// API Configuration
const API_BASE_URL = window.location.origin;
// IMPORTANT: Replace this with your actual Pipedream webhook URL
// To get your webhook URL:
// 1. Go to https://pipedream.com
// 2. Create a new workflow
// 3. Add an HTTP trigger
// 4. Copy the webhook URL and paste it below
const PIPEDREAM_WEBHOOK_URL = 'https://eomsmkpm7980s3t.m.pipedream.net';

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Form submission
    const form = document.getElementById('leadForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to form
function scrollToForm() {
    const formSection = document.getElementById('contact');
    if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Download Brochure
function downloadBrochure() {
    const universityName = getUniversityName();
    alert(`Thank you for your interest! The ${universityName} brochure will be sent to your email.`);
    // In a real implementation, this would trigger a download or email
}

// Open Fees Modal
function openFeesModal() {
    const modal = document.getElementById('feesModal');
    if (modal) {
        modal.style.display = 'block';
        loadFeesData();
    }
}

// Close Fees Modal
function closeFeesModal() {
    const modal = document.getElementById('feesModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('feesModal');
    if (event.target === modal) {
        closeFeesModal();
    }
}

// Load Fees Data from API
async function loadFeesData() {
    const feesContent = document.getElementById('feesContent');
    const universityName = getUniversityName();
    const apiEndpoint = universityName === 'SRM University' 
        ? `${API_BASE_URL}/api/fees/srm` 
        : `${API_BASE_URL}/api/fees/kiit`;

    try {
        feesContent.innerHTML = '<p>Loading fees...</p>';
        const response = await fetch(apiEndpoint);
        const data = await response.json();
        
        if (data.courses && Array.isArray(data.courses)) {
            let html = '<div class="fees-list">';
            data.courses.forEach(course => {
                html += `
                    <div class="fee-item">
                        <h3>${course.name}</h3>
                        <p><strong>Fee Range:</strong> ₹${course.feeRange.min} - ₹${course.feeRange.max} per year</p>
                        <p><strong>Duration:</strong> ${course.duration}</p>
                    </div>
                `;
            });
            html += '</div>';
            feesContent.innerHTML = html;
        } else {
            feesContent.innerHTML = '<p>Fee information not available at the moment.</p>';
        }
    } catch (error) {
        console.error('Error loading fees:', error);
        feesContent.innerHTML = '<p>Error loading fee information. Please try again later.</p>';
    }
}

// Handle Form Submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        state: formData.get('state'),
        course: formData.get('course'),
        intakeYear: formData.get('intakeYear'),
        consent: formData.get('consent') === 'on',
        university: getUniversityName(),
        timestamp: new Date().toISOString()
    };

    const messageDiv = document.getElementById('formMessage');
    messageDiv.className = 'form-message';
    messageDiv.textContent = 'Submitting...';
    messageDiv.style.display = 'block';

    try {
        // Submit to Pipedream
        const response = await fetch(PIPEDREAM_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Thank you! Your application has been submitted successfully. Our team will contact you soon.';
            form.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 5000);
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        messageDiv.className = 'form-message error';
        messageDiv.textContent = 'Sorry, there was an error submitting your application. Please try again later.';
    }
}

// Phone number validation
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});

