import type { Message } from "./types.js"
import { emptyState, entryCount, entryList } from "./Dom.js"
import { getMessages, removeMessage } from "./messageService.js"

export function renderMessages(): void {
    const messages = getMessages();

    entryList.replaceChildren(...messages.map(createEntry));
    entryCount.textContent = String(messages.length);
    emptyState.hidden = messages.length > 0;
}

function createEntry(entry: Message): HTMLLIElement {
    const item = document.createElement("li");
    item.className = "entry";

    const header = document.createElement("div");
    header.className = "entry-header";

    const info = document.createElement("div");

    const author = document.createElement("h3");
    author.className = "entry-author";
    author.textContent = entry.name;

    const date = document.createElement("time");
    date.className = "entry-date";
    date.dateTime = entry.createdAt;
    date.textContent = new Date(entry.createdAt).toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short"
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-danger";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => showDeleteConfirmation(deleteButton, entry));

    const text = document.createElement("p");
    text.className = "entry-message";
    text.textContent = entry.message;

    info.append(author, date);
    header.append(info, deleteButton);
    item.append(header, text);
    return item;
}

function showDeleteConfirmation(deleteButton: HTMLButtonElement, entry: Message) : void {
    const confirmation = document.createElement("div");
    const question = document.createElement("p");
    question.textContent = "Are you sure?";

    const confirmButton = document.createElement("button");
    confirmButton.className = "button button-danger";
    confirmButton.type = "button";
    confirmButton.textContent = "Yes, delete!";
    confirmButton.addEventListener("click", () => {
        removeMessage(entry.id);
        renderMessages();
    });

    const cancelButton = document.createElement("button");
    cancelButton.className = "button";
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";
    cancelButton.addEventListener("click", () => renderMessages());

    confirmation.append(question, confirmButton, cancelButton);
    deleteButton.replaceWith(confirmation);
}