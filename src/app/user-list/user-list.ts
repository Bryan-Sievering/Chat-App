import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Chat } from '../chat';
import { User } from '../models';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  users: User[];

  constructor(private chat: Chat){
    this.users = this.chat.getUsers();
  }
  
  onSelect(user:any){
    this.chat.selectUser(user);
  }
}
