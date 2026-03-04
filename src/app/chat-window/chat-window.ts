import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Chat } from '../chat';

@Component({
  selector: 'app-chat-window',
  imports: [CommonModule],
  templateUrl: './chat-window.html',
  styleUrl: './chat-window.css',
})
export class ChatWindow {
  constructor(public chatService: Chat){}
  send(text: string) {
    if(text.trim()) {
      this.chatService.sendMessge(text);
    }
  }
}
