// ===== LeadPredictor — input validation =====

(function () {
    const startInput = document.getElementById('campaign-start');
    const endInput = document.getElementById('campaign-end');
    const revenueInput = document.getElementById('total-revenue');
    const orderValueInput = document.getElementById('avg-order-value');
    const errorBox = document.getElementById('form-error');

    const t = (key, fallback) => (window.LP_T ? window.LP_T(key) : fallback);

    function validate() {
        const errors = [];

        const datesValid = new Date(endInput.value) > new Date(startInput.value);
        endInput.classList.toggle('invalid', !datesValid);
        if (!datesValid) {
            errors.push(t('errorDates', 'Campaign End must be after Campaign Start.'));
        }

        const revenueValid = Number(revenueInput.value) > 0;
        const orderValueValid = Number(orderValueInput.value) > 0;
        revenueInput.classList.toggle('invalid', !revenueValid);
        orderValueInput.classList.toggle('invalid', !orderValueValid);
        if (!revenueValid || !orderValueValid) {
            errors.push(t('errorNumbers', 'Revenue and order value must be greater than 0.'));
        }

        errorBox.textContent = errors.join(' ');
        errorBox.hidden = errors.length === 0;
    }

    [startInput, endInput, revenueInput, orderValueInput].forEach((input) => {
        input.addEventListener('input', validate);
    });
    document.addEventListener('language-changed', validate);

    validate();
})();
