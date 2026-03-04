export interface User {
    id: number;
    name: string;
}

export interface Message{
    senderId: number;
    text: string;
    timestamp: Date;
}