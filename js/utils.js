/**
 * Hospital System Utilities
 * Global helper functions for UI/UX
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Search Functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const tableRows = document.querySelectorAll('.data-table tbody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    }
});


// Premium Notification System
class NotificationManager {
    constructor() {
        this.ensureContainer();
    }

    ensureContainer() {
        this.container = document.getElementById('notification-container');
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'notification-container';
            document.body.appendChild(this.container);
        }
    }

    show(message, type = 'info', duration = 10000) {
        this.ensureContainer();
        const id = Date.now();
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.id = `notif-${id}`;

        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const titles = {
            success: 'Success',
            error: 'Error',
            warning: 'Warning',
            info: 'Information'
        };

        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas ${icons[type] || icons.info}"></i>
            </div>
            <div class="notification-content">
                <span class="notification-title">${titles[type] || titles.info}</span>
                <p class="notification-message">${message}</p>
            </div>
            <div class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </div>
            <div class="notification-progress">
                <div class="notification-progress-bar" style="transition-duration: ${duration}ms; transform: scaleX(0);"></div>
            </div>
        `;

        this.container.appendChild(notification);

        // Trigger animation
        setTimeout(() => {
            notification.classList.add('show');
            const progressBar = notification.querySelector('.notification-progress-bar');
            if (progressBar) progressBar.style.transform = 'scaleX(1)';
        }, 50);

        // Auto-remove
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 500);
            }
        }, duration);
    }
}

const notifier = new NotificationManager();
window.showNotification = (msg, type, dur) => notifier.show(msg, type, dur);

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Search Functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const tableRows = document.querySelectorAll('.data-table tbody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    }

    // Auto-Hook: Show notification on form submissions
    document.addEventListener('submit', (e) => {
        const form = e.target;
        if (form.tagName === 'FORM') {
            const isAjax = form.getAttribute('data-ajax') === 'true';
            if (!isAjax) {
                window.showNotification('Request processed. One moment...', 'info', 3000);
            }
        }
    });

    // Auto-Hook: Tactile feedback on all interactive elements
    document.addEventListener('click', (e) => {
        const target = e.target.closest('button, a, .nav-link, .btn');
        if (target) {
            const text = target.innerText.trim() || target.title || 'Action';
            // Only show for meaningful actions to avoid spamming too much, 
            // but the user said "hum kuch bhi kare ge" so let's be generous.
            if (text.length > 0 && text.length < 30) {
                window.showNotification(`Action: ${text}`, 'info', 3000);
            }
        }
    });

    // Handle session messages if they exist in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('success')) {
        window.showNotification(urlParams.get('success'), 'success', 10000);
    } else if (urlParams.has('error')) {
        window.showNotification(urlParams.get('error'), 'error', 10000);
    }
});


