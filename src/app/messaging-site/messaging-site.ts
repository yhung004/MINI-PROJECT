import { Component,OnInit} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MessageService } from '../message-service';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

interface ChatMessage {
  sender: string;
  text: string;
}

@Component({
  selector: 'app-messaging-site',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './messaging-site.html',
  styleUrl: './messaging-site.css'
})
export class MessagingSite implements OnInit {


    chatForm = new FormGroup({
      message: new FormControl('')
    });
  
    messages: ChatMessage[] = [];
    currentUser = 'UserA'; // Replace with logged-in user
    conversationId = 'lostItem123_UserA_UserB'; // Unique ID per chat
  
    constructor(private chatService: MessageService) {}
  
    ngOnInit() {
      this.chatService.getMessages(this.conversationId, (msgs) => {
        this.messages = msgs as ChatMessage[];
      });
    }
  
    sendMessage() {
      const text = this.chatForm.value.message?.trim();
      if (!text) return;
  
      this.chatService.sendMessage(this.conversationId, this.currentUser, text);
      this.chatForm.reset();
    }
  }
  

