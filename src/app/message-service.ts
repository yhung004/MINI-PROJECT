import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, query, orderBy, where, onSnapshot } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
    constructor(private firestore: Firestore) {}
  
    // Listen to messages in real-time
    getMessages(conversationId: string, callback: (messages: any[]) => void) {
      const q = query(
        collection(this.firestore, 'messages'),
        where('conversationId', '==', conversationId),
        orderBy('timestamp', 'asc')
      );
      onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map(doc => doc.data());
        callback(messages);
      });
    }
  
    // Send message
    async sendMessage(conversationId: string, sender: string, text: string) {
      const messagesRef = collection(this.firestore, 'messages');
      await addDoc(messagesRef, {
        conversationId,
        sender,
        text,
        timestamp: new Date()
      });
    }
  }
  


