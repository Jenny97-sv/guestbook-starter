import { addMessage } from "./messageService.js";
import { renderMessages } from "./render.js";
import { form, formError, messageInput, nameInput } from "./Dom.js"

export function initializeEvents(): void {
    form.addEventListener("submit", handleSubmit);
}

function handleSubmit(event: SubmitEvent): void {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    addMessage(nameInput.value, messageInput.value);
    renderMessages();
    form.reset();
}

function validateForm(): boolean {
    const nameMissing = nameInput.value.trim() === "";
    const messageMissing = messageInput.value.trim() === "";
    const isValid = !nameMissing && !messageMissing;

    nameInput.setAttribute("aria-invalid", String(nameMissing));
    messageInput.setAttribute("aria-invalid", String(messageInput));
    formError.textContent = isValid ? "" : "Please enter both your name and a message";
    return isValid; 
}