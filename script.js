// Main Application Script
class HolidayBookingAdmin {
    constructor() {
        this.currentModule = 'dashboard';
        this.modules = {};
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.loadModule('dashboard');
        this.updateDateTime();
        this.loadNotifications();
        this.setupDateNavigation();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const module = item.dataset.module;
                this.switchModule(module);
            });
        });

        // Notification dropdown
        document.getElementById('notification-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            const dropdown = document.getElementById('notification-dropdown');
            dropdown.classList.toggle('hidden');
        });

        // Quick actions dropdown
        document.getElementById('quick-actions-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            const dropdown = document.getElementById('quick-actions-dropdown');
            dropdown.classList.toggle('hidden');
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', () => {
            document.getElementById('notification-dropdown').classList.add('hidden');
            document.getElementById('quick-actions-dropdown').classList.add('hidden');
        });

        // Logout button
        document.getElementById('logout-btn').addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                this.logout();
            }
        });
    }

    switchModule(moduleName) {
        // Update active navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.module === moduleName) {
                item.classList.add('active');
            }
        });

        // Update page title
        const titles = {
            'dashboard': 'Dashboard Overview',
            'booking-management': 'Booking Management',
            'customer-management': 'Customer Management',
            'banner-management': 'Banner Management',
            'inventory-management': 'Inventory Management',
            'financial-management': 'Financial Management',
            'reporting': 'Reporting & Analytics',
            'content-management': 'Content Management',
            'settings': 'System Settings',
            'help': 'Help & Support'
        };

        const subtitles = {
            'dashboard': 'Welcome back! Here\'s what\'s happening today.',
            'booking-management': 'Manage all bookings and reservations',
            'customer-management': 'View and manage customer profiles',
            'banner-management': 'Create and manage promotional banners',
            'inventory-management': 'Manage room availability and rates',
            'financial-management': 'View financial reports and transactions',
            'reporting': 'Analytics and performance reports',
            'content-management': 'Manage website content and pages',
            'settings': 'Configure system settings',
            'help': 'Get help and documentation'
        };

        document.getElementById('page-title').textContent = titles[moduleName] || moduleName;
        document.getElementById('page-subtitle').textContent = subtitles[moduleName] || '';

        // Load module
        this.loadModule(moduleName);
    }

    async loadModule(moduleName) {
        this.currentModule = moduleName;
        
        try {
            // Load HTML
            const htmlResponse = await fetch(`modules/${moduleName}.html`);
            const html = await htmlResponse.text();
            document.getElementById('module-content').innerHTML = html;

            // Load JS if exists
            if (!this.modules[moduleName]) {
                try {
                    const script = await import(`./modules/${moduleName}.js`);
                    this.modules[moduleName] = script.default || script;
                    if (typeof this.modules[moduleName].init === 'function') {
                        this.modules[moduleName].init();
                    }
                } catch (error) {
                    console.log(`No JS file for ${moduleName}`);
                }
            } else if (typeof this.modules[moduleName].refresh === 'function') {
                this.modules[moduleName].refresh();
            }

        } catch (error) {
            console.error(`Error loading module ${moduleName}:`, error);
            document.getElementById('module-content').innerHTML = `
                <div class="text-center py-12">
                    <i class="fas fa-exclamation-triangle text-orange-500 text-5xl mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Module Loading Error</h3>
                    <p class="text-gray-600">Unable to load the ${moduleName} module. Please try again.</p>
                </div>
            `;
        }
    }

    updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
        
        // Update every minute
        setTimeout(() => this.updateDateTime(), 60000);
    }

    setupDateNavigation() {
        document.getElementById('date-prev').addEventListener('click', () => {
            // Implement date navigation logic
            console.log('Previous date');
        });

        document.getElementById('date-next').addEventListener('click', () => {
            // Implement date navigation logic
            console.log('Next date');
        });
    }

    loadNotifications() {
        const notifications = [
            {
                id: 1,
                type: 'booking',
                title: 'New Booking Received',
                message: 'John Doe booked 2 nights at Beach Resort',
                time: '5 minutes ago',
                read: false
            },
            {
                id: 2,
                type: 'payment',
                title: 'Payment Successful',
                message: 'Payment of $450 received for booking #BK12345',
                time: '1 hour ago',
                read: false
            },
            {
                id: 3,
                type: 'alert',
                title: 'Low Inventory Alert',
                message: 'Only 2 rooms left for Nov 15-20',
                time: '2 hours ago',
                read: false
            }
        ];

        const container = document.querySelector('#notification-dropdown .max-h-96');
        if (container) {
            container.innerHTML = notifications.map(notif => `
                <div class="p-3 border-b hover:bg-gray-50 ${!notif.read ? 'bg-orange-50' : ''}">
                    <div class="flex items-start">
                        <div class="flex-shrink-0 mt-1">
                            <div class="w-8 h-8 rounded-full ${this.getNotificationColor(notif.type)} flex items-center justify-center">
                                <i class="fas fa-${this.getNotificationIcon(notif.type)} text-white text-sm"></i>
                            </div>
                        </div>
                        <div class="ml-3 flex-1">
                            <p class="text-sm font-medium text-gray-900">${notif.title}</p>
                            <p class="text-sm text-gray-600">${notif.message}</p>
                            <p class="text-xs text-gray-500 mt-1">${notif.time}</p>
                        </div>
                        ${!notif.read ? '<span class="w-2 h-2 bg-orange-500 rounded-full"></span>' : ''}
                    </div>
                </div>
            `).join('');
        }
    }

    getNotificationColor(type) {
        const colors = {
            'booking': 'bg-blue-500',
            'payment': 'bg-green-500',
            'alert': 'bg-orange-500',
            'system': 'bg-purple-500'
        };
        return colors[type] || 'bg-gray-500';
    }

    getNotificationIcon(type) {
        const icons = {
            'booking': 'calendar-check',
            'payment': 'credit-card',
            'alert': 'exclamation-triangle',
            'system': 'cog'
        };
        return icons[type] || 'bell';
    }

    logout() {
        // Implement logout logic
        alert('Logging out...');
        // In real app: window.location.href = '/logout';
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new HolidayBookingAdmin();
});