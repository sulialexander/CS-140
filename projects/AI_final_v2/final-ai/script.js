// AI-generated JavaScript: written by Claude (Anthropic) for the Questions page form (final-ai version).
// It checks that every field is filled in and the email looks valid,
// then shows a thank-you message instead of reloading the page.

const form = document.querySelector("form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("personname").value.trim();
    const email = document.getElementById("email").value.trim();
    const topic = document.getElementById("topic").value;
    const question = document.getElementById("question").value.trim();

    // Check that nothing is empty
    if (name === "" || email === "" || question === "") {
        message.textContent = "Please fill in your name, email, and question.";
        message.style.color = "darkred";
        return;
    }

    // Simple check that the email has an @ and a dot after it
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "darkred";
        return;
    }

    // Success: thank the visitor and clear the form
    message.textContent = "Thanks, " + name + "! Your question about \"" + topic + "\" has been sent.";
    message.style.color = "green";
    form.reset();
});
