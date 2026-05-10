/* main.js - Core Application Utilities */

const App = {
    init() {
        this.initToasts();
        console.log('PortfolioDeveloper Initialized');
    },


    initToasts() {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        this.toastContainer = container;
    },

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = '';
        switch(type) {
            case 'success': icon = '✅'; break;
            case 'error': icon = '❌'; break;
            case 'warning': icon = '⚠️'; break;
            default: icon = 'ℹ️';
        }

        toast.innerHTML = `
            <span>${icon}</span>
            <span class="weight-500">${message}</span>
        `;

        this.toastContainer.appendChild(toast);

        // Remove after 4 seconds
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            toast.style.opacity = '0';
            toast.style.transition = '0.4s var(--ease)';
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
