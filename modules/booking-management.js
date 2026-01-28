export default {
    init() {
        console.log('Booking Management module initialized');
        this.setupEventListeners();
        this.loadBookings();
    },

    refresh() {
        console.log('Booking Management refreshed');
        this.loadBookings();
    },

    setupEventListeners() {
        // New booking button
        document.getElementById('new-booking-btn')?.addEventListener('click', () => {
            this.openNewBookingModal();
        });

        // Export bookings button
        document.getElementById('export-bookings-btn')?.addEventListener('click', () => {
            this.exportBookings();
        });

        // Filter change listeners
        document.querySelectorAll('#booking-filters select, #booking-filters input').forEach(element => {
            element.addEventListener('change', () => {
                this.applyFilters();
            });
        });

        // Search input with debounce
        const searchInput = document.querySelector('input[placeholder="Search bookings..."]');
        if (searchInput) {
            let timeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    this.searchBookings(e.target.value);
                }, 300);
            });
        }
    },

    loadBookings() {
        // In real app, this would fetch from API
        console.log('Loading bookings...');
        
        // Simulate API call
        setTimeout(() => {
            // Update booking stats
            this.updateBookingStats();
        }, 500);
    },

    updateBookingStats() {
        // Update quick stats cards
        const stats = {
            pending: 12,
            confirmed: 8,
            cancelled: 3
        };

        // In real app, update DOM elements with these stats
        console.log('Booking stats updated:', stats);
    },

    applyFilters() {
        const status = document.querySelector('#booking-filters select:first-child')?.value;
        const date = document.querySelector('#booking-filters input[type="date"]')?.value;
        const property = document.querySelector('#booking-filters select:nth-child(3)')?.value;

        console.log('Applying filters:', { status, date, property });
        // In real app, this would call API with filters
    },

    searchBookings(query) {
        console.log('Searching bookings for:', query);
        // In real app, this would call search API
    },

    openNewBookingModal() {
        // Create modal for new booking
        const modalHTML = `
            <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 modal-animate-in">
                <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-2/3 lg:w-1/2 shadow-lg rounded-xl bg-white">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-xl font-semibold text-gray-800">Create New Booking</h3>
                        <button class="text-gray-400 hover:text-gray-600" onclick="this.closest('.modal-animate-in').remove()">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <form id="new-booking-form">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Customer</label>
                                <select class="w-full border rounded-lg px-3 py-2" required>
                                    <option value="">Select Customer</option>
                                    <option value="1">John Doe</option>
                                    <option value="2">Jane Smith</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Property</label>
                                <select class="w-full border rounded-lg px-3 py-2" required>
                                    <option value="">Select Property</option>
                                    <option value="beach">Beach Resort</option>
                                    <option value="mountain">Mountain Lodge</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
                                <input type="date" class="w-full border rounded-lg px-3 py-2" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
                                <input type="date" class="w-full border rounded-lg px-3 py-2" required>
                            </div>
                        </div>
                        
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                            <textarea class="w-full border rounded-lg px-3 py-2" rows="3" placeholder="Any special requirements..."></textarea>
                        </div>
                        
                        <div class="flex justify-end space-x-3">
                            <button type="button" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50" onclick="this.closest('.modal-animate-in').remove()">
                                Cancel
                            </button>
                            <button type="submit" class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                                Create Booking
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Add form submit handler
        document.getElementById('new-booking-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitNewBooking(new FormData(e.target));
        });
    },

    submitNewBooking(formData) {
        console.log('Submitting new booking:', Object.fromEntries(formData));
        // In real app, submit to API
        
        // Show success message
        alert('Booking created successfully!');
        
        // Close modal
        document.querySelector('.modal-animate-in')?.remove();
        
        // Refresh bookings list
        this.loadBookings();
    },

    exportBookings() {
        // In real app, this would trigger file download
        console.log('Exporting bookings...');
        
        // Simulate export
        setTimeout(() => {
            alert('Bookings exported successfully!');
        }, 1000);
    }
};