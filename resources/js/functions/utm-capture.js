const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid'];
const STORAGE_KEY = 'wj_tracking';

function captureFromCurrentUrl() {
    const params = new URLSearchParams(window.location.search);
    const captured = {};
    let hasAny = false;

    UTM_KEYS.forEach((key) => {
        const value = params.get(key);
        if (value) {
            captured[key] = value;
            hasAny = true;
        }
    });

    if (hasAny) {
        captured.landing_url = window.location.href;
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
        } catch (e) {}
    }
}

function getStored() {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        return {};
    }
}

function populateForm(form) {
    const stored = getStored();

    const setField = (name, value) => {
        const input = form.querySelector(`input[name="${name}"]`);
        if (input) input.value = value;
    };

    setField('source_url', window.location.href);
    setField('landing_url', stored.landing_url || window.location.href);
    UTM_KEYS.forEach((key) => setField(key, stored[key] || ''));
}

function init() {
    captureFromCurrentUrl();

    document.addEventListener(
        'submit',
        (event) => {
            const form = event.target;
            if (form && form.tagName === 'FORM' && form.querySelector('input[name="source_url"]')) {
                populateForm(form);
            }
        },
        true
    );
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
