import type { Message } from "./types"

const STORAGE_KEY = "guestbook-messages"
// Save
export function save(msgs: Message[]): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
    } catch (error) {
        console.error(error);
    }
}

// Load
export function load(): Message[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === null) {
            return [];
        }

        const data:unknown = JSON.parse(saved);
        return Array.isArray(data) ? data.filter(isMessage) : [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

function isMessage(value: unknown): value is Message {
    return typeof value === "object" && value !== null
    && "id" in value && typeof value.id === "string"
    && "name" in value && typeof value.name === "string"
    && "message" in value && typeof value.message === "string"
    && "createdAt" in value && typeof value.createdAt === "string";
}