var promoActivation = new Date('2025-06-01T00:00:01');
var promoMessageHTML = "PGRpdiBzdHlsZT0ibWluLWhlaWdodDoxMDB2aDtiYWNrZ3JvdW5kOiNmNmY2Zjc7Zm9udC1mYW1pbHk6LWFwcGxlLXN5c3RlbSxCbGlua01hY1N5c3RlbUZvbnQsU2Vnb2UgVUksUm9ib3RvLEhlbHZldGljYSxBcmlhbCxzYW5zLXNlcmlmO21hcmdpbjowOyI+ICA8ZGl2IHN0eWxlPSJiYWNrZ3JvdW5kOiMxYTFhMWE7cGFkZGluZzoxNHB4IDI4cHg7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtmbGV4LXdyYXA6d3JhcDtnYXA6MTJweDsiPiAgICA8ZGl2IHN0eWxlPSJjb2xvcjojZmZmO2ZvbnQtc2l6ZToyMnB4O2ZvbnQtd2VpZ2h0OjcwMDtsZXR0ZXItc3BhY2luZzouM3B4OyI+JiMxMjg3MjI7IHNob3BpZnk8L2Rpdj4gICAgPGRpdiBzdHlsZT0iZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTRweDtmbGV4LXdyYXA6d3JhcDsiPiAgICAgIDxzcGFuIHN0eWxlPSJjb2xvcjojYjdiN2I3O2ZvbnQtc2l6ZToxMXB4O2xldHRlci1zcGFjaW5nOi44cHg7Ij5XQU5UIFRPIFNFVFVQIEFOIE9OTElORSBTVE9SRT88L3NwYW4+ICAgICAgPHNwYW4gc3R5bGU9ImJhY2tncm91bmQ6Izk1YmY0Nztjb2xvcjojZmZmO2ZvbnQtc2l6ZToxMXB4O2xldHRlci1zcGFjaW5nOi44cHg7cGFkZGluZzoxMHB4IDE0cHg7Ym9yZGVyLXJhZGl1czo0cHg7Ij5TSUdOIFVQIEZPUiBTSE9QSUZZPC9zcGFuPiAgICAgIDxzcGFuIHN0eWxlPSJiYWNrZ3JvdW5kOiM2ZjRhOGU7Y29sb3I6I2ZmZjtmb250LXNpemU6MTFweDtsZXR0ZXItc3BhY2luZzouOHB4O3BhZGRpbmc6MTBweCAxNHB4O2JvcmRlci1yYWRpdXM6NHB4OyI+QlVZIEEgU1RPUkU8L3NwYW4+ICAgIDwvZGl2PiAgPC9kaXY+ICA8ZGl2IHN0eWxlPSJkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OmNlbnRlcjtwYWRkaW5nOjcwcHggMjBweDsiPiAgICA8ZGl2IHN0eWxlPSJiYWNrZ3JvdW5kOiNmZmY7d2lkdGg6MTAwJTttYXgtd2lkdGg6OTgwcHg7cGFkZGluZzoxMzBweCAyMHB4O3RleHQtYWxpZ246Y2VudGVyO2JveC1zaGFkb3c6MCAxcHggNHB4IHJnYmEoMCwwLDAsLjA4KTsiPiAgICAgIDxzcGFuIHN0eWxlPSJjb2xvcjojM2Q0ODUyO2ZvbnQtc2l6ZTozNHB4O2ZvbnQtd2VpZ2h0OjQwMDsiPlNvcnJ5LCB0aGlzIHNob3AgaXMgY3VycmVudGx5IHVuYXZhaWxhYmxlLjwvc3Bhbj4gICAgPC9kaXY+ICA8L2Rpdj48L2Rpdj4=";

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
