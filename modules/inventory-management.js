export default {
    init() {
        console.log('Inventory Management module initialized');
        this.setupEventListeners();
        this.loadInventoryData();
    },

    refresh() {
        console.log('Inventory Management refreshed');
        this.loadInventoryData();
    },

    setupEventListeners() {
        // Add room button
        document.getElementById('add-room-btn')?.addEventListener('click', () => {
            this.openAddRoomModal();
        });

        // Bulk update button
        document.getElementById('bulk-update-btn')?.addEventListener('click', () => {
            this.openBulkUpdateModal();
        });

        // Calendar navigation
        document.querySelectorAll('.calendar-nav').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.navigateCalendar(e.target.closest('button').dataset.direction);
            });
        });

        // Rate plan button
        document.querySelector('button:contains("Add Rate Plan")')?.addEventListener('click', () => {
            this.openRatePlanModal();
        });
    },

    loadInventoryData() {
        // Load inventory data from API
        console.log('Loading inventory data...');
        
        // Update stats
        this.updateInventoryStats();
    },

    updateInventoryStats() {
        const stats = {
            totalRooms: 156,
            occupancyRate: 78,
            availableToday: 24,
            avgRate: 189
        };

        console.log('Inventory stats updated:', stats);
    },

    navigateCalendar(direction) {
        console.log('Navigating calendar:', direction);
        // In real app, update calendar view
    },

    openAddRoomModal() {
        const modalHTML = `
            <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 modal-animate-in">
                <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-2/3 lg:w-1/2 shadow-lg rounded-xl bg-white">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-xl font-semibold text-gray-800">Add New Room Type</h3>
                        <button class="text-gray-400 hover:text-gray-600" onclick="this.closest('.modal-animate-in').remove()">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <form id="add-room-form">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Room Name</label>
                                <input type="text" class="w-full border rounded-lg px-3 py-2" placeholder="Deluxe Room" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Room Code</label>
                                <input type="text" class="w-full border rounded-lg px-3 py-2" placeholder="DLX" required>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Total Rooms</label>
                                <input type="number" class="w-full border rounded-lg px-3 py-2" min="1" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Base Price ($)</label>
                                <input type="number" class="w-full border rounded-lg px-3 py-2" min="1" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Max Occupancy</label>
                                <select class="w-full border rounded-lg px-3 py-2">
                                    <option value="2">2 Adults</option>
                                    <option value="3">3 Adults</option>
                                    <option value="4">4 Adults</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Amenities</label>
                            <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                                <label class="flex items-center">
                                    <input type="checkbox" class="mr-2">
                                    <span class="text-sm">WiFi</span>
                                </label>
                                <label class="flex items-center">
                                    <input type="checkbox" class="mr-2">
                                    <span class="text-sm">TV</span>
                                </label>
                                <label class="flex items-center">
                                    <input type="checkbox" class="mr-2">
                                    <span class="text-sm">AC</span>
                                </label>
                                <label class="flex items-center">
                                    <input type="checkbox" class="mr-2">
                                    <span class="text-sm">Balcony</span>
                                </label>
                                <label class="flex items-center">
                                    <input type="checkbox" class="mr-2">
                                    <span class="text-sm">Sea View</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea class="w-full border rounded-lg px-3 py-2" rows="3" placeholder="Describe the room..."></textarea>
                        </div>
                        
                        <div class="flex justify-end space-x-3">
                            <button type="button" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50" onclick="this.closest('.modal-animate-in').remove()">
                                Cancel
                            </button>
                            <button type="submit" class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                                Add Room Type
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        document.getElementById('add-room-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitNewRoom(new FormData(e.target));
        });
    },

    submitNewRoom(formData) {
        console.log('Adding new room:', Object.fromEntries(formData));
        // In real app, submit to API
        alert('Room type added successfully!');
        document.querySelector('.modal-animate-in')?.remove();
        this.loadInventoryData();
    },

    openBulkUpdateModal() {
        console.log('Opening bulk update modal');
        // Implement bulk update functionality
    },

    openRatePlanModal() {
        console.log('Opening rate plan modal');
        // Implement rate plan creation
    }
};