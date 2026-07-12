
let loader = document.getElementById('preloader');

window.addEventListener('load', function () {
    loader.style.display = 'none';
});


document.addEventListener("DOMContentLoaded", function () {
    const themeBtn = document.getElementById("themeToggle");

    // 1. Check if dark mode was saved in the browser memory before
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-theme");
    }

    // 2. When the button is clicked, flip the dark theme on or off
    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-theme");

            // 3. Save the current choice so it doesn't reset on refresh
            if (document.body.classList.contains("dark-theme")) {
                localStorage.setItem("darkMode", "enabled");
            } else {
                localStorage.setItem("darkMode", "disabled");
            }
        });
    }
});


/* =======================================================
   BOOKING FORM -> PAYMENT SECTION
   Clicking "Book Now" on the flight form reveals payment
   ======================================================= */
const bookBtn = document.getElementById('book');
const paymentSection = document.getElementById('payment-section');

if (bookBtn && paymentSection) {
    bookBtn.addEventListener('click', function (e) {
        e.preventDefault();
        paymentSection.style.display = 'block';
        paymentSection.scrollIntoView({ behavior: 'smooth' });
    });
}

const payNowBtn = document.getElementById('pay-now');
if (payNowBtn && paymentSection) {
    payNowBtn.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Ticket Confirmed! You will get an email soon.');
        paymentSection.style.display = 'none';
    });
}


/* =======================================================
   LIVE TRAVELER COUNTER
   Just goes up by 1 every second for a "live" feel
   ======================================================= */
let count = 2465;
const numberEl = document.getElementById('number');

function newnum() {
    count++;
    if (numberEl) {
        numberEl.innerHTML = count;
    }
}

if (numberEl) {
    setInterval(newnum, 1000);
}


/* =======================================================
   CONTACT FORM "THANK YOU" MESSAGE
   ======================================================= */
const contactBtn = document.getElementById('btn');
const nameInput = document.getElementById('name');

if (contactBtn) {
    contactBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (nameInput && nameInput.value) {
            alert('Thank you, ' + nameInput.value + ', for your message');
        } else {
            alert('Thank you for your message');
        }
    });
}


/* =======================================================
   FAVORITE HEART BUTTON
   Toggles a filled/empty heart on tour cards
   ======================================================= */
document.querySelectorAll('.favorite-heart-btn').forEach(heartBtn => {
    heartBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // don't trigger the card click underneath

        this.classList.toggle('is-active');

        if (this.classList.contains('is-active')) {
            this.innerHTML = '&#9829;';
        } else {
            this.innerHTML = '&#9825;';
        }
    });
});


/* =======================================================
   AUTO-SLIDING CARD CAROUSELS (Tours + Deals)
   ======================================================= */
const track = document.getElementById('tourTrack');

if (track) {
    function slideAndFlip() {
        track.style.transition = "transform 0.5s ease-in-out";
        track.style.transform = "translateX(-33.333%)";

        setTimeout(function () {
            let firstCard = track.children[0];
            track.appendChild(firstCard);

            track.style.transition = "none";
            track.style.transform = "translateX(0)";
        }, 500);
    }

    setInterval(slideAndFlip, 4000);
}

const track2 = document.getElementById('dealsTrack');
if (track2) {
    function slideandflip2() {
        track2.style.transition = "transform 0.5s ease-in-out";
        track2.style.transform = "translateX(-33.333%)";

        setTimeout(function () {
            let firstdeal = track2.children[0];
            track2.appendChild(firstdeal);

            track2.style.transition = "none";
            track2.style.transform = "translateX(0)";
        }, 600);
    }
    setInterval(slideandflip2, 4000);
}


/* =======================================================
   CARD DETAILS POPUP
   Works for the Featured Destination cards AND the
   Tour / Deal cards. Clicking anywhere on a card (or its
   "Book Journey" / "Explore Package" / "Claim Deal" button)
   opens a popup with the full details.
   ======================================================= */

// Grab the popup (modal) pieces once
const modalEl = document.getElementById('detailsModal');
const modalTitle = document.getElementById('modalTitle');
const modalImg = document.getElementById('modalImg');
const modalBadge = document.getElementById('modalBadge');
const modalStars = document.getElementById('modalStars');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalBookBtn = document.getElementById('modalBookBtn');

// This function reads the info out of whichever card was clicked
// and puts it into the popup
function openDetailsPopup(card) {
    if (!modalEl) return; // popup not on this page, stop here

    // Try to find each piece of info inside the clicked card.
    // Featured Destination cards and Tour/Deal cards use slightly
    // different class names, so we check for both.
    const img = card.querySelector('.destination-img, .tour-img');
    const title = card.querySelector('.destination-title, .tour-title');
    const desc = card.querySelector('.destination-text, .tour-desc');
    const price = card.querySelector('.price-amount, .tour-price-val');
    const badge = card.querySelector('.destination-tag, .tour-badge, .deal-tag-badge');
    const stars = card.querySelector('.stars, .tour-stars');

    if (img) modalImg.src = img.src;
    if (title) modalTitle.textContent = title.textContent;
    if (desc) modalDesc.textContent = desc.textContent;
    if (price) modalPrice.textContent = price.textContent;

    if (badge) {
        modalBadge.textContent = badge.textContent;
        modalBadge.style.display = 'inline-block';
    } else {
        modalBadge.style.display = 'none';
    }

    modalStars.textContent = stars ? stars.textContent : '';

    // Remember which destination this was, so the "Book This"
    // button can send it to the booking form
    modalBookBtn.dataset.destination = title ? title.textContent : '';

    // Show the popup using Bootstrap's modal component
    const popup = new bootstrap.Modal(modalEl);
    popup.show();
}

// Open the popup when clicking any Featured Destination card
document.querySelectorAll('.destination-card').forEach(card => {
    card.addEventListener('click', function () {
        openDetailsPopup(card);
    });
});

// Open the popup when clicking any Tour or Deal card
document.querySelectorAll('.tour-card').forEach(card => {
    card.addEventListener('click', function () {
        openDetailsPopup(card);
    });
});

// When "Book This" is clicked inside the popup, send the visitor
// to the flight booking form and fill in the destination for them
if (modalBookBtn) {
    modalBookBtn.addEventListener('click', function () {
        goToBookingForm(this.dataset.destination);
    });
}

// Reusable helper: scrolls to the booking form on this page,
// or jumps to it on the homepage if we're on another page
function goToBookingForm(destinationName) {
    const toInput = document.getElementById('inputs2');
    const bookingSection = document.getElementById('booking-section');

    if (bookingSection) {
        if (toInput && destinationName) {
            toInput.value = destinationName;
        }
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        // We're on a different page (like destinations.html),
        // so go back to the homepage booking form instead
        window.location.href = 'index.html#booking-section';
    }
}

// The "Book Journey" button on a Featured Destination card should
// jump straight to the booking form (not just open the popup)
document.querySelectorAll('.btn-destination-action').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation(); // don't also trigger the card popup
        const card = btn.closest('.destination-card');
        const title = card ? card.querySelector('.destination-title') : null;
        goToBookingForm(title ? title.textContent : '');
    });
});