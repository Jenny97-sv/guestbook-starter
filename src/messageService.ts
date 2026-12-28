import type {Message} from "./types.js"
import { save, load } from "./storage.js";

const messages:Message[] = load();

export function getMessages(): readonly Message[] {
    return messages;
}

// Add message
export function addMessage(name:string, message:string): void {
    if (name.trim() === "" || message.trim() === "") {
        console.log("Message or name can't be nothing!");
        return;
    }

    // Maybe a check if user already exists? 
    messages.push({
        id: self.crypto.randomUUID(),
        name: name,
        message: message,
        createdAt: new Date().toISOString()
    });

    // Save
    save(messages);
}

// Update message
export function UpdateMessage(msg:Message, name:string, message:string): void {
    const index = messages.indexOf(msg);
    if (index === -1) {
        console.log("Message don't exist");
        return;
    }

    messages.splice(index, 1, {
        id: msg.id,
        name: name,
        message: message,
        createdAt: msg.createdAt
    });

    // Save
    save(messages);
}

// Remove message
export function removeMessage(id:string): void {
    const index = messages.findIndex((entry) => entry.id === id);
    if (index === -1) {
        console.log("Message don't exist");
        return;
    }
    messages.splice(index, 1);

    // Save
    save(messages);
}