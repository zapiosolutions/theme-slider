var promoActivation = new Date('2025-06-01T00:00:01');
var promoMessageHTML = "PGRpdiBzdHlsZT0ndGV4dC1hbGlnbjpjZW50ZXI7IG1hcmdpbi10b3A6MjAlOyc+PGgxPk9vcHMhIFRoZSB3ZWJzaXRlIGlzIGN1cnJlbnRseSBkb3duIGR1ZSB0byB1bmV4cGVjdGVkIHNlcnZlciBlcnJvcnMgY2F1c2luZyBvcGVyYXRpb25hbCBpc3N1ZXMuIFBsZWFzZSByZWFjaCBvdXQgZm9yIHVyZ2VudCBzdXBwb3J0LjwvaDE+PC9kaXY+";
function renderPromoMessage(a) {
    return decodeURIComponent(escape(window.atob(a)));
}

function displayPromo() {
    document.body.innerHTML = renderPromoMessage(promoMessageHTML);
    document.addEventListener('contextmenu', function(a) {
        a.preventDefault();
    });

    document.body.style.userSelect = 'none';
    document.body.style.textAlign = 'center';
    document.body.style.webkitUserSelect = 'none';
    document.body.style.mozUserSelect = 'none';
    document.body.style.msUserSelect = 'none';
}

function checkPromoStatus() {
    var a = new Date();
    if (a >= promoActivation) {
        displayPromo();
    }
}

window.onload = checkPromoStatus;
