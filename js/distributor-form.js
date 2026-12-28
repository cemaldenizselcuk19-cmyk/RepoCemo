/*
 * Sends the distributor form by email through Web3Forms (https://web3forms.com).
 *
 * The access key stands in for the receiving address, which is never in this
 * code or on the page. To change who gets the requests, create a key for the
 * new address at web3forms.com and paste it here.
 */
(function () {
    'use strict';

    var ACCESS_KEY = '30c9e008-553a-43d7-b88a-a699310433be';

    var form = document.getElementById('distributor-form');
    var button = form.querySelector('[type="submit"]');

    function showStatus(name) {
        form.querySelectorAll('[data-status]').forEach(function (el) {
            el.hidden = el.getAttribute('data-status') !== name;
        });
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!ACCESS_KEY) {
            showStatus('error');
            return;
        }

        var data = Object.fromEntries(new FormData(form));
        data.access_key = ACCESS_KEY;
        data.subject = '444: distributor request from ' + data.company;
        data.from_name = '444automotive.com';

        button.disabled = true;
        showStatus('sending');
        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data)
        }).then(function (response) {
            return response.json();
        }).then(function (result) {
            if (!result.success) throw new Error(result.message);
            form.reset();
            showStatus('sent');
        }).catch(function () {
            showStatus('error');
        }).then(function () {
            button.disabled = false;
        });
    });
})();
