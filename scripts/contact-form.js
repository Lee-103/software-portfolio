/*
Student Name: Micah Lingerfelt
File Name: contact-form.js
Date: 12/04/2026
Chapter: 11
Assignment: Consider Your Turn
*/


/* Chapter 11: Contact form submission */

(function () {
    "use strict";

    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    if (!form || !status) {
        return;
    }

    const button = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        if (button) {
            button.disabled = true;
            button.textContent = "Sending...";
        }

        status.className = "form-status";
        status.textContent = "Sending your message...";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                form.reset();

                status.className = "form-status success";
                status.textContent =
                    "Message sent successfully! " +
                    "Thank you for reaching out.";

            } else {
                status.className = "form-status error";

                const data = await response.json().catch(() => null);

                if (response.status === 429) {
                    status.textContent =
                        "Too many messages were sent recently. " +
                        "Please try again later.";

                } else if (
                    data &&
                    Array.isArray(data.errors) &&
                    data.errors.length
                ) {
                    status.textContent = data.errors
                        .map(error => error.message)
                        .join(" ");

                } else {
                    status.textContent =
                        "Your message could not be sent. " +
                        "Please try again.";
                }
            }

        } catch (error) {
            status.className = "form-status error";
            status.textContent =
                "Connection problem. Please check your " +
                "internet connection and try again.";

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = "Send Message";
            }
        }
    });
})();
