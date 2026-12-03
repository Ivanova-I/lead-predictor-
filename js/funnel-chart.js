// ===== LeadPredictor — monthly funnel chart (Chart.js) =====
//
// Shows how many prospects, leads and customers are needed
// cumulatively by the end of each month of the campaign.

(function () {
    const canvas = document.getElementById('funnel-chart');
    if (!canvas || typeof Chart === 'undefined') {
        return;
    }

    // Uses translations if i18n.js is loaded, otherwise English.
    const t = (key, fallback) => (window.LP_T ? window.LP_T(key) : fallback);

    const COLORS = {
        prospects: '#6b7385',
        leads: '#8b93a3',
        customers: '#c3c8d2',
        grid: 'rgba(255, 255, 255, 0.08)',
        text: '#e6e9ef',
    };

    let lastResult = { prospects: 0, leads: 0, customers: 0, months: 1 };

    // Splits a total evenly over the months, cumulatively, rounding up.
    function cumulative(total, months) {
        const values = [];
        for (let month = 1; month <= months; month++) {
            values.push(Math.ceil((total * month) / months));
        }
        return values;
    }

    function dataset(label, data, color, order) {
        return {
            label,
            data,
            backgroundColor: color,
            borderWidth: 0,
            categoryPercentage: 0.9,
            barPercentage: 1,
            grouped: false, // bars are drawn on top of each other
            order,          // higher order = drawn further back
        };
    }

    const chart = new Chart(canvas, {
        type: 'bar',
        data: { labels: [], datasets: [] },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 300 },
            interaction: { mode: 'index', intersect: true },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#5f6778',
                    borderColor: '#d0d4dc',
                    borderWidth: 1,
                    cornerRadius: 0,
                    displayColors: false,
                    itemSort: (a, b) => a.datasetIndex - b.datasetIndex,
                    titleFont: { weight: 'normal' },
                    callbacks: {
                        title: (items) => `${t('month', 'Month')} #${items[0].label}`,
                        label: (item) => `${item.dataset.label}: ${item.raw}`,
                    },
                },
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: COLORS.grid },
                    ticks: {
                        color: COLORS.text,
                        font: { size: 10 },
                        callback: (value) => `${value} ${t('people', 'people')}`,
                    },
                },
                y: {
                    grid: { color: COLORS.grid },
                    ticks: { color: COLORS.text, font: { size: 10 } },
                    title: {
                        display: true,
                        text: t('months', 'Months'),
                        color: COLORS.text,
                        font: { size: 10 },
                    },
                },
            },
        },
    });

    function render(result) {
        const months = Math.min(result.months, 36); // keep the chart readable
        const labels = Array.from({ length: months }, (_, i) => String(i + 1));

        chart.data.labels = labels;
        chart.data.datasets = [
            dataset(t('prospects', 'Prospects'), cumulative(result.prospects, months), COLORS.prospects, 3),
            dataset(t('leads', 'Leads'), cumulative(result.leads, months), COLORS.leads, 2),
            dataset(t('customers', 'Customers'), cumulative(result.customers, months), COLORS.customers, 1),
        ];
        chart.options.scales.y.title.text = t('months', 'Months');
        chart.update();
    }

    document.addEventListener('results-updated', (event) => {
        lastResult = event.detail;
        render(lastResult);
    });

    // Re-draw with translated labels when the language changes.
    document.addEventListener('language-changed', () => render(lastResult));
})();
