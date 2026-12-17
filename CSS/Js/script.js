document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("active");

            const isExpanded = navbar.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", isExpanded);
            menuToggle.textContent = isExpanded ? "✕" : "☰";
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }
    document.querySelectorAll(".year").forEach(function (year) {
        year.textContent = new Date().getFullYear();
    });

    const checkin = document.getElementById("checkin");
    const checkout = document.getElementById("checkout");

    function getLocalDate() {
        const today = new Date();
        const offset = today.getTimezoneOffset();
        return new Date(today.getTime() - offset * 60000)
            .toISOString()
            .split("T")[0];
    }

    if (checkin && checkout) {
        const today = getLocalDate();

        checkin.min = today;
        checkout.min = today;

        checkin.addEventListener("change", function () {
            checkout.min = checkin.value || today;

            if (checkout.value && checkout.value <= checkin.value) {
                checkout.value = "";
            }
        });
    }
    const bookingForm = document.getElementById("bookingForm");
    const bookingMessage = document.getElementById("bookingMessage");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const guestName = document.getElementById("name").value.trim();
            const selectedRoom = document.getElementById("room").value;
            const arrivalDate = checkin.value;
            const departureDate = checkout.value;

            if (arrivalDate >= departureDate) {
                bookingMessage.textContent =
                    "Please select a check-out date after your check-in date.";
                return;
            }

            bookingMessage.textContent =
                "Thank you, " + guestName +
                "! Your booking enquiry for a " + selectedRoom +
                " has been received in this demonstration.";

            bookingForm.reset();

            if (checkin && checkout) {
                checkin.min = getLocalDate();
                checkout.min = getLocalDate();
            }
        });
    }
    const contactForm = document.getElementById("contactForm");
    const contactMessage = document.getElementById("contactMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const contactName =
                document.getElementById("contactName").value.trim();

            contactMessage.textContent =
                "Thank you, " + contactName +
                "! Your message has been received in this demonstration.";

            contactForm.reset();
        });
    }

});