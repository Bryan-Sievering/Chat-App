import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserList } from './user-list/user-list';
import { ChatWindow } from './chat-window/chat-window';

@Component({
  selector: 'app-root',
  imports: [UserList, ChatWindow],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Chat-App');
}
