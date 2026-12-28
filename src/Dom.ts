function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
    const element = document.getElementById(id);
    if (!(element instanceof type)) {
        throw new Error(`Element ${id} is missing or has the wrong type`);
    }
    return element;
}

export const form = getElement("guestbook-form", HTMLFormElement);
export const nameInput = getElement("name", HTMLInputElement);
export const messageInput = getElement("message", HTMLTextAreaElement);
export const formError = getElement("form-error", HTMLParagraphElement);
export const entryCount = getElement("entry-count", HTMLSpanElement);
export const emptyState = getElement("empty-state", HTMLParagraphElement);
export const entryList = getElement("entry-list", HTMLUListElement);