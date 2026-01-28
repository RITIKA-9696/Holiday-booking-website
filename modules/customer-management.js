export default {
    init() {
        console.log('Customer Management module initialized');
        this.setupEventListeners();
        this.loadCustomers();
    },

    refresh() {
        console.log('Customer Management refreshed');
        this.loadCustomers();
    },

    setupEventListeners() {
        // Search input with debounce
        const searchInput = document.querySelector('input[placeholder*="Search customers"]');
        if (searchInput) {
            let timeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    this.searchCustomers(e.target.value);
                }, 300);
            });
        }

        // Filter and sort changes
        document.querySelectorAll('#customer-filters select').forEach(select => {
            select.addEventListener('change', () => {
                this.applyCustomerFilters();
            });
        });

        // Add customer button
        document.querySelector('button:contains("Add Customer")')?.addEventListener('click', () => {
            this.openAddCustomerModal();
        });

        // Advanced filters button
        document.querySelector('button:contains("Advanced Filters")')?.addEventListener('click', () => {
            this.openAdvancedFilters();
        });
    },

    loadCustomers() {
        // In real app, fetch customers from API
        console.log('Loading customers...');
        
        // Update customer stats
        this.updateCustomerStats();
    },

    updateCustomerStats() {
        const stats = {
            total: 1248,
            active: 342,
            avgLTV: 42000,
            avgRating: 4.8
        };

        console.log('Customer stats updated:', stats);
    },

    searchCustomers(query) {
        console.log('Searching customers for:', query);
        // In real app, search customers
    },

    applyCustomerFilters() {
        const status = document.querySelector('#customer-filters select:first-child')?.value;
        const sortBy = document.querySelector('#customer-filters select:nth-child(2)')?.value;

        console.log('Applying filters:', { status, sortBy });
        // In real app, filter and sort customers
    },

    openAddCustomerModal() {
        const modalHTML = `
            <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 modal-animate-in">
                <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-2/3 lg:w-1/2 shadow-lg rounded-xl bg-white">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-xl font-semibold text-gray-800">Add New Customer</h3>
                        <button class="text-gray-400 hover:text-gray-600" onclick="this.closest('.modal-animate-in').remove()">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <form id="add-customer-form">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input type="text" class="w-full border rounded-lg px-3 py-2" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input type="text" class="w-full border rounded-lg px-3 py-2" required>
                            </div>
                        </div>
                        
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input type="email" class="w-full border rounded-lg px-3 py-2" required>
                        </div>
                        
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input type="tel" class="w-full border rounded-lg px-3 py-2">
                        </div>
                        
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Customer Segment</label>
                            <select class="w-full border rounded-lg px-3 py-2">
                                <option value="regular">Regular</option>
                                <option value="vip">VIP</option>
                                <option value="frequent">Frequent Traveler</option>
                            </select>
                        </div>
                        
                        <div class="flex justify-end space-x-3">
                            <button type="button" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50" onclick="this.closest('.modal-animate-in').remove()">
                                Cancel
                            </button>
                            <button type="submit" class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                                Add Customer
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        document.getElementById('add-customer-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitNewCustomer(new FormData(e.target));
        });
    },

    submitNewCustomer(formData) {
        console.log('Adding new customer:', Object.fromEntries(formData));
        // In real app, submit to API
        alert('Customer added successfully!');
        document.querySelector('.modal-animate-in')?.remove();
        this.loadCustomers();
    },

    openAdvancedFilters() {
        // Implement advanced filtering modal
        console.log('Opening advanced filters');
    }
};