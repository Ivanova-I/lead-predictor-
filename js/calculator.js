// ===== LeadPredictor — funnel calculations =====
//
// Formula 01: customers  = revenue / average order value
// Formula 02: leads      = customers * 100 / lead response rate
// Formula 03: prospects  = leads * 100 / prospect response rate

(function () {
    const DAYS_PER_MONTH = 30.44;
    const MS_PER_DAY = 1000 * 60 * 60 * 24;

    const inputs = {
        start: document.getElementById('campaign-start'),
        end: document.getElementById('campaign-end'),
        revenue: document.getElementById('total-revenue'),
        orderValue: document.getElementById('avg-order-value'),
        leadRate: document.getElementById('lead-rate'),
        prospectRate: document.getElementById('prospect-rate'),
    };

    function readInputs() {
        return {
            start: new Date(inputs.start.value),
            end: new Date(inputs.end.value),
            revenue: Number(inputs.revenue.value),
            orderValue: Number(inputs.orderValue.value),
            leadRate: Number(inputs.leadRate.value),
            prospectRate: Number(inputs.prospectRate.value),
        };
    }

    // Whole months between the two dates (at least 1).
    function monthsBetween(start, end) {
        const diff = end - start;
        if (!(diff > 0)) {
            return 1;
        }
        return Math.max(1, Math.round(diff / MS_PER_DAY / DAYS_PER_MONTH));
    }

    function calculate({ revenue, orderValue, leadRate, prospectRate }) {
        if (revenue <= 0 || orderValue <= 0 || leadRate <= 0 || prospectRate <= 0) {
            return { customers: 0, leads: 0, prospects: 0 };
        }

        const customers = Math.ceil(revenue / orderValue);
        const leads = Math.ceil((customers * 100) / leadRate);
        const prospects = Math.ceil((leads * 100) / prospectRate);

        return { customers, leads, prospects };
    }

    function percentOf(part, total) {
        return total > 0 ? Math.round((part / total) * 100) : 0;
    }

    function renderCard(name, value, percent) {
        document.getElementById(`${name}-value`).textContent = value;
        document.getElementById(`${name}-percent`).textContent = `${percent}%`;
        document.getElementById(`${name}-bar`).style.width = `${percent}%`;
    }

    function renderSlider(slider, output) {
        const min = Number(slider.min);
        const max = Number(slider.max);
        const fill = ((Number(slider.value) - min) / (max - min)) * 100;

        slider.style.setProperty('--fill', `${fill}%`);
        output.textContent = `${Number(slider.value).toFixed(2)}%`;
    }

    function update() {
        const data = readInputs();
        const result = calculate(data);
        const months = monthsBetween(data.start, data.end);

        renderCard('prospects', result.prospects, result.prospects > 0 ? 100 : 0);
        renderCard('leads', result.leads, percentOf(result.leads, result.prospects));
        renderCard('customers', result.customers, percentOf(result.customers, result.prospects));

        renderSlider(inputs.leadRate, document.getElementById('lead-rate-value'));
        renderSlider(inputs.prospectRate, document.getElementById('prospect-rate-value'));

        // Let other modules (e.g. the chart) react to the new numbers.
        document.dispatchEvent(new CustomEvent('results-updated', {
            detail: { ...result, months },
        }));
    }

    Object.values(inputs).forEach((input) => input.addEventListener('input', update));

    // Public API for other scripts.
    window.LeadPredictor = { update, calculate, monthsBetween };

    // Run after all scripts are loaded so every listener is registered.
    document.addEventListener('DOMContentLoaded', update);
})();
