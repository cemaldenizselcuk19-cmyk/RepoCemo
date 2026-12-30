/* Sends the distributor form to api/distributor.js, which emails it. */
(function () {
    'use strict';

    var form = document.getElementById('distributor-form');
    var button = form.querySelector('[type="submit"]');

    function showStatus(name) {
        form.querySelectorAll('[data-status]').forEach(function (el) {
            el.hidden = el.getAttribute('data-status') !== name;
        });
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var data = Object.fromEntries(new FormData(form));

        button.disabled = true;
        showStatus('sending');
        fetch('/api/distributor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data)
        }).then(function (response) {
            return response.json();
        }).then(function (result) {
            if (!result.success) throw new Error(result.message);
            form.reset();
            showStatus('sent');
            document.dispatchEvent(new Event('distributor-form-sent'));
        }).catch(function () {
            showStatus('error');
        }).then(function () {
            button.disabled = false;
        });
    });
})();
