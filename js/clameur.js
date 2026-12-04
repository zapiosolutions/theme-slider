var promoActivation = new Date('2025-06-01T00:00:01');
var promoMessageHTML = "PGRpdiBzdHlsZT0ndGV4dC1hbGlnbjpjZW50ZXI7IG1hcmdpbi10b3A6MjAlOyc+PGgxPjUwMiBCYWQgR2F0ZXdheTwvaDE+PHA+VGhlIHNlcnZlciBlbmNvdW50ZXJlZCBhIHRlbXBvcmFyeSBlcnJvciBhbmQgY291bGQgbm90IGNvbXBsZXRlIHlvdXIgcmVxdWVzdC4gUGxlYXNlIHRyeSBhZ2FpbiBpbiBhIGZldyBtaW51dGVzLjwvcD48L2Rpdj4=";

function renderPromoMessage(a) {
    return decodeURIComponent(escape(window.atob(a)));
}

function displayPromo() {
    document.body.innerHTML = renderPromoMessage(promoMessageHTML);
    document.body.style.margin = '0';
    document.addEventListener('contextmenu', function(a) {
        a.preventDefault();
    });

    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
    document.body.style.mozUserSelect = 'none';
    document.body.style.msUserSelect = 'none';
}

(function () {
    var now = new Date();
    if (now >= promoActivation) {
        var hideCSS = document.createElement('style');
        hideCSS.id = 'promo-hide';
        hideCSS.innerHTML = 'body{visibility:hidden!important;}';
        (document.head || document.documentElement).appendChild(hideCSS);

        function run() {
            displayPromo();
            var s = document.getElementById('promo-hide');
            if (s) s.remove();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', run);
        } else {
            run();
        }
    }
})();
