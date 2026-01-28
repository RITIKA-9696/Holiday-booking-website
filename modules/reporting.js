export default {
    init() {
        console.log('Reporting module initialized');
        this.setupEventListeners();
        this.initCharts();
        this.loadReportData();
    },

    refresh() {
        console.log('Reporting refreshed');
        this.initCharts();
        this.loadReportData();
    },

    setupEventListeners() {
        // Custom report button
        document.getElementById('custom-report-btn')?.addEventListener('click', () => {
            this.openCustomReportBuilder();
        });

        // Export all button
        document.getElementById('export-all-btn')?.addEventListener('click', () => {
            this.exportAllReports();
        });

        // Report tabs
        document.querySelectorAll('.report-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchReportTab(e.target.dataset.tab);
            });
        });

        // Generate report button
        document.querySelector('button:contains("Generate Report")')?.addEventListener('click', () => {
            this.generateReport();
        });

        // Template buttons
        document.querySelectorAll('.template-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.generateTemplateReport(e.target.closest('.template-card').querySelector('h5').textContent);
            });
        });
    },

    initCharts() {
        // Booking Trends Chart
        const trendsCtx = document.getElementById('bookingTrendsChart');
        if (trendsCtx) {
            new Chart(trendsCtx.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Bookings',
                        data: [42, 38, 56, 48, 52, 78, 65],
                        backgroundColor: '#FF6B35',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
        }

        // Revenue Sources Chart
        const sourcesCtx = document.getElementById('revenueSourcesChart');
        if (sourcesCtx) {
            new Chart(sourcesCtx.getContext('2d'), {
                type: 'pie',
                data: {
                    labels: ['Room Bookings', 'Packages', 'Add-ons', 'Services'],
                    datasets: [{
                        data: [65, 20, 10, 5],
                        backgroundColor: [
                            '#FF6B35',
                            '#4C51BF',
                            '#38B2AC',
                            '#ED8936'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right'
                        }
                    }
                }
            });
        }
    },

    loadReportData() {
        console.log('Loading report data...');
        // In real app, fetch report data from API
    },

    switchReportTab(tabName) {
        // Update active tab
        document.querySelectorAll('.report-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Show active content
        document.querySelectorAll('.report-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-report`);
            content.classList.toggle('hidden', content.id !== `${tabName}-report`);
        });

        console.log('Switched to tab:', tabName);
    },

    openCustomReportBuilder() {
        console.log('Opening custom report builder');
        // In real app, open custom report builder modal
        alert('Custom report builder would open here');
    },

    exportAllReports() {
        console.log('Exporting all reports');
        // In real app, generate and download all reports
        const filename = `reports-${new Date().toISOString().split('T')[0]}.zip`;
        alert(`All reports exported as ${filename}`);
    },

    generateReport() {
        const dateRange = {
            from: document.querySelector('input[type="date"]:first-child')?.value,
            to: document.querySelector('input[type="date"]:last-child')?.value
        };
        const reportType = document.querySelector('select:first-child')?.value;
        const property = document.querySelector('select:last-child')?.value;

        console.log('Generating report:', { dateRange, reportType, property });
        // In real app, generate and display report
    },

    generateTemplateReport(templateName) {
        console.log('Generating template report:', templateName);
        // In real app, generate specific template report
        alert(`Generating ${templateName} report...`);
    }
};