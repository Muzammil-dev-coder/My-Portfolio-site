// Initialize Lucide icons
lucide.createIcons();

// Scroll Reveal Animation using Intersection Observer
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.15, // 15% of the element must be visible
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Mobile Menu Toggle (Basic implementation)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        // Simple toggle for mobile - in a real app, we'd add a class and style it properly in CSS
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 10, 12, 0.95)';
            navLinks.style.padding = '2rem';
            navLinks.style.textAlign = 'center';
            navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        }
    });
}

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 12, 0.95)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 12, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Hide mobile menu on click
        if (window.innerWidth <= 768) {
            navLinks.style.display = 'none';
        }

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for navbar
                behavior: 'smooth'
            });
        }
    });
});

// ----------------------------------------------------
// ----------------------------------------------------
// Real-Time Clock
// ----------------------------------------------------
const clockElement = document.getElementById('real-time-clock');
if (clockElement) {
    setInterval(() => {
        const now = new Date();
        clockElement.innerText = "Local Time: " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }, 1000);
    // Initial call to prevent 1-sec delay
    clockElement.innerText = "Local Time: " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// ----------------------------------------------------
// Dynamic Calendar System
// ----------------------------------------------------
const monthYearText = document.getElementById('cal-month-year');
const datesGrid = document.getElementById('calendar-dates');
const prevBtn = document.getElementById('cal-prev');
const nextBtn = document.getElementById('cal-next');
const selectedDateInput = document.getElementById('selected-date');

let currentDate = new Date(); // Start with current month
let selectedDate = null; // Store selected date

function renderCalendar() {
    if (!datesGrid) return;

    // Clear previous
    datesGrid.innerHTML = '';

    // Set Header
    const monthOptions = { month: 'long', year: 'numeric' };
    monthYearText.innerText = currentDate.toLocaleDateString('en-US', monthOptions);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // First day of month (0 = Sunday, 1 = Monday...)
    const firstDay = new Date(year, month, 1).getDay();
    // Total days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();

    // Pad empty days at start
    for (let i = 0; i < firstDay; i++) {
        const emptySpan = document.createElement('span');
        datesGrid.appendChild(emptySpan);
    }

    // Fill days
    for (let day = 1; day <= daysInMonth; day++) {
        const dateSpan = document.createElement('span');
        dateSpan.innerText = day;

        const thisDate = new Date(year, month, day);
        const todayStripped = new Date(today.getFullYear(), today.getMonth(), today.getDate());

        if (thisDate < todayStripped) {
            // Past date
            dateSpan.classList.add('disabled');
        } else {
            // Future or today
            dateSpan.classList.add('date-selectable');
            const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            dateSpan.setAttribute('data-date', dateString);

            // Check if selected
            if (selectedDate === dateString) {
                dateSpan.classList.add('active');
            }

            // Highlight today visually
            if (thisDate.getTime() === todayStripped.getTime() && selectedDate !== dateString) {
                dateSpan.classList.add('today');
            }
        }

        datesGrid.appendChild(dateSpan);
    }
}

// Initial render
renderCalendar();

// Event delegation for clicks on dynamic dates
if (datesGrid) {
    datesGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('date-selectable')) {
            selectedDate = e.target.getAttribute('data-date');
            if (selectedDateInput) {
                selectedDateInput.value = "Selected Date: " + selectedDate;
            }
            renderCalendar(); // Re-render to show active state

            // Show the time slot section
            const timeSlotSection = document.getElementById('time-slot-section');
            if (timeSlotSection) {
                timeSlotSection.style.display = 'block';
            }

            // Reset any previously selected time
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
            const selectedTimeInput = document.getElementById('selected-time');
            if (selectedTimeInput) selectedTimeInput.value = '';
        }
    });
}

// Time slot selection
const timeSlotContainer = document.getElementById('time-slots');
if (timeSlotContainer) {
    timeSlotContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('time-slot')) {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
            e.target.classList.add('active');
            const selectedTimeInput = document.getElementById('selected-time');
            if (selectedTimeInput) {
                selectedTimeInput.value = "Selected Time: " + e.target.textContent;
            }
        }
    });
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
}

// ----------------------------------------------------
// Google Sheets Integration for Forms
// ----------------------------------------------------
// ⚠️ IMPORTANT: Replace this URL with your actual Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxaKKSyzbVOBYrdBtSb9-a-hZkIpR7hO3bb5c0kTdnJBYtn9LV9zyptP3h7_QRydP0IyA/exec";

function handleFormSubmit(formId, submitBtnId, statusId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();

        const submitBtn = document.getElementById(submitBtnId);
        const statusText = document.getElementById(statusId);

        // Visual feedback
        const originalText = submitBtn.innerText;
        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;

        // Collect form data
        const formData = new FormData(form);

        // Add timestamp automatically
        formData.append("timestamp", new Date().toLocaleString());

        // Explicitly include selected time (in case hidden field wasn't populated)
        const selectedTimeEl = document.getElementById('selected-time');
        if (selectedTimeEl && selectedTimeEl.value) {
            formData.set("time", selectedTimeEl.value);
        } else {
            formData.set("time", "No time selected");
        }

        // Send to Google Apps Script
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Solves typical CORS issues when sending to Google Script
            body: formData
        })
            .then(response => {
                // Since we use no-cors, response is opaque, assume success
                statusText.style.display = "block";
                statusText.style.color = "#25D366";
                statusText.innerText = "Success! Your details have been sent.";
                form.reset();

                // Hide message after 5 seconds
                setTimeout(() => {
                    statusText.style.display = "none";
                }, 5000);
            })
            .catch(error => {
                console.error('Error!', error.message);
                statusText.style.display = "block";
                statusText.style.color = "#ff4444";
                statusText.innerText = "Oops! Something went wrong. Try again later.";
            })
            .finally(() => {
                // Restore button
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Initialize listeners for both forms
handleFormSubmit('contact-form', 'contact-submit', 'contact-status');
handleFormSubmit('book-form', 'book-submit', 'book-status');
