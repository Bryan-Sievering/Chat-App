import { Injectable } from '@angular/core';
import { User, Message } from './models';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Chat {
  private users: User[] = [
    {id: 1, name: 'Daphne'},
    {id: 2, name: 'Velma'},
    {id: 3, name: 'Fred'},
    {id: 4, name: 'Shaggy'},
    {id: 5, name: 'Scooby'},
  ];

  private messages: Message[] = [
    { senderId: 1, text: 'There is something awfully fishy going on here!', timestamp: new Date() },
    { senderId: 2, text: 'I will build one of my famouse traps!', timestamp: new Date() }
  ];

  private selectedUserSubject = new BehaviorSubject<User | null>(null);
  selectedUser$ = this.selectedUserSubject.asObservable();

  private messagesSubject = new BehaviorSubject<Message[]>(this.messages);
  messages$ = this.messagesSubject.asObservable();

  getUsers(){return this.users};

  selectUser(user: User){
    this.selectedUserSubject.next(user);
  }

  sendMessge(text: string){
    const newMessage: Message = {
      senderId: 0,
      text,
      timestamp: new Date()
    };
    this.messages = [...this.messages, newMessage];
    this.messagesSubject.next(this.messages);
  }
}