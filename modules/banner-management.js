export default {
    init() {
        console.log('Banner Management module initialized');
        this.setupEventListeners();
        this.loadBanners();
    },

    refresh() {
        console.log('Banner Management refreshed');
        this.loadBanners();
    },

    setupEventListeners() {
        // Create banner button
        document.getElementById('create-banner-btn')?.addEventListener('click', () => {
            this.openBannerCreator();
        });

        // Add banner card
        document.getElementById('add-banner-card')?.addEventListener('click', () => {
            this.openBannerCreator();
        });

        // Filter change listeners
        document.querySelectorAll('#banner-filters select').forEach(select => {
            select.addEventListener('change', () => {
                this.filterBanners();
            });
        });

        // Search input
        const searchInput = document.querySelector('input[placeholder="Search by title, campaign..."]');
        if (searchInput) {
            let timeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    this.searchBanners(e.target.value);
                }, 300);
            });
        }

        // Template selection
        document.querySelectorAll('.template-thumbnail').forEach(template => {
            template.addEventListener('click', () => {
                this.selectTemplate(template);
            });
        });
    },

    loadBanners() {
        // In real app, fetch banners from API
        console.log('Loading banners...');
        
        // Update banner stats
        this.updateBannerStats();
    },

    updateBannerStats() {
        // Update stats from API response
        const stats = {
            active: 8,
            clicks: 2458,
            conversion: 4.2,
            scheduled: 3
        };

        console.log('Banner stats updated:', stats);
    },

    filterBanners() {
        const status = document.querySelector('#banner-filters select:nth-child(1)')?.value;
        const type = document.querySelector('#banner-filters select:nth-child(2)')?.value;
        const campaign = document.querySelector('#banner-filters select:nth-child(3)')?.value;

        console.log('Filtering banners:', { status, type, campaign });
        // In real app, filter banners based on criteria
    },

    searchBanners(query) {
        console.log('Searching banners for:', query);
        // In real app, search banners
    },

    openBannerCreator() {
        const modalHTML = `
            <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 modal-animate-in">
                <div class="relative top-10 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-3/4 shadow-lg rounded-xl bg-white max-h-[90vh] overflow-y-auto">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-xl font-semibold text-gray-800">Create New Banner</h3>
                        <button class="text-gray-400 hover:text-gray-600" onclick="this.closest('.modal-animate-in').remove()">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <!-- Preview Panel -->
                        <div class="lg:col-span-2">
                            <div class="bg-gray-50 rounded-xl p-6 border">
                                <h4 class="font-semibold text-gray-800 mb-4">Preview</h4>
                                <div id="banner-preview" class="bg-white border rounded-lg p-4 min-h-[300px] flex items-center justify-center">
                                    <p class="text-gray-500">Banner preview will appear here</p>
                                </div>
                                <div class="mt-4 grid grid-cols-2 gap-4">
                                    <button id="preview-desktop" class="px-3 py-2 bg-orange-500 text-white rounded-lg text-sm">
                                        <i class="fas fa-desktop mr-2"></i>Desktop
                                    </button>
                                    <button id="preview-mobile" class="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50">
                                        <i class="fas fa-mobile-alt mr-2"></i>Mobile
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Settings Panel -->
                        <div class="space-y-6">
                            <!-- Basic Settings -->
                            <div class="bg-gray-50 rounded-xl p-6 border">
                                <h4 class="font-semibold text-gray-800 mb-4">Banner Settings</h4>
                                
                                <div class="space-y-4">
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Banner Title</label>
                                        <input type="text" class="w-full border rounded-lg px-3 py-2" placeholder="Enter banner title">
                                    </div>
                                    
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Banner Type</label>
                                        <select class="w-full border rounded-lg px-3 py-2">
                                            <option value="hero">Hero Banner (1200x400)</option>
                                            <option value="sidebar">Sidebar Banner (300x600)</option>
                                            <option value="popup">Popup (500x500)</option>
                                            <option value="notification">Notification Bar (1200x80)</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Campaign</label>
                                        <select class="w-full border rounded-lg px-3 py-2">
                                            <option value="">Select Campaign</option>
                                            <option value="summer">Summer Sale</option>
                                            <option value="winter">Winter Getaway</option>
                                            <option value="weekend">Weekend Special</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <!-- Design Settings -->
                            <div class="bg-gray-50 rounded-xl p-6 border">
                                <h4 class="font-semibold text-gray-800 mb-4">Design</h4>
                                
                                <div class="space-y-4">
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
                                        <input type="color" class="w-full h-10 rounded-lg" value="#FF6B35">
                                    </div>
                                    
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
                                        <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                                            <i class="fas fa-cloud-upload-alt text-gray-400 text-2xl mb-2"></i>
                                            <p class="text-sm text-gray-600">Drag & drop or click to upload</p>
                                            <input type="file" class="hidden" accept="image/*">
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Action Buttons -->
                            <div class="flex space-x-3">
                                <button type="button" class="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50" onclick="this.closest('.modal-animate-in').remove()">
                                    Cancel
                                </button>
                                <button type="button" id="save-banner-btn" class="flex-1 px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                                    Save & Publish
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Setup preview toggles
        document.getElementById('preview-desktop')?.addEventListener('click', (e) => {
            e.target.classList.add('bg-orange-500', 'text-white');
            e.target.classList.remove('border', 'border-gray-300', 'text-gray-700');
            document.getElementById('preview-mobile')?.classList.remove('bg-orange-500', 'text-white');
            document.getElementById('preview-mobile')?.classList.add('border', 'border-gray-300', 'text-gray-700');
        });

        document.getElementById('preview-mobile')?.addEventListener('click', (e) => {
            e.target.classList.add('bg-orange-500', 'text-white');
            e.target.classList.remove('border', 'border-gray-300', 'text-gray-700');
            document.getElementById('preview-desktop')?.classList.remove('bg-orange-500', 'text-white');
            document.getElementById('preview-desktop')?.classList.add('border', 'border-gray-300', 'text-gray-700');
        });

        // Save banner
        document.getElementById('save-banner-btn')?.addEventListener('click', () => {
            this.saveBanner();
        });
    },

    saveBanner() {
        // Collect form data
        const title = document.querySelector('input[placeholder="Enter banner title"]')?.value;
        const type = document.querySelector('select:first-child')?.value;
        const campaign = document.querySelector('select:nth-child(2)')?.value;
        
        console.log('Saving banner:', { title, type, campaign });
        
        // In real app, save to API
        alert('Banner saved successfully!');
        document.querySelector('.modal-animate-in')?.remove();
        this.loadBanners();
    },

    selectTemplate(template) {
        const templateType = template.querySelector('p').textContent;
        console.log('Selected template:', templateType);
        
        // In real app, load template design
        this.openBannerCreator();
        // Pre-fill with template settings
    }
};