

const billingToggle = document.querySelector("#billingToggle");

const prices = document.querySelectorAll(".price");

const periods = document.querySelectorAll(".price-period");

const monthlyLabel = document.querySelector("#monthlyLabel");

const yearlyLabel = document.querySelector("#yearlyLabel");

const billingNotes = document.querySelectorAll(".billing-note");


billingToggle.addEventListener("change", function() {

    prices.forEach(function(price) {

        if (billingToggle.checked) {

            price.textContent = price.dataset.yearly;

        } else {

            price.textContent = price.dataset.monthly;

        }

    });

    periods.forEach(function(period) {

        if (billingToggle.checked) {

            period.textContent = "/ year";

        } else {

            period.textContent = "/ month";

        }

    });

    billingNotes.forEach(function(note) {

        if (billingToggle.checked) {

            note.textContent = "Billed annually";

        } else {

            note.textContent = "Billed monthly";

        }

    });

    if (billingToggle.checked) {

        monthlyLabel.classList.remove("active-label");

        yearlyLabel.classList.add("active-label");

    } else {

        yearlyLabel.classList.remove("active-label");

        monthlyLabel.classList.add("active-label");

    }

});

const planButtons = document.querySelectorAll(".plan-button");

const selectionMessage = document.querySelector("#selectionMessage");


planButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedPlan = button.dataset.plan;

        selectionMessage.textContent =
            "✨ Great choice! You selected the " +
            selectedPlan + " plan.";

        selectionMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});
