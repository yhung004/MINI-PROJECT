import { Component,OnInit } from '@angular/core';
import { LocalStorageService } from '../../services/local-storage';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BackButton } from '../../components/back-button/back-button';


@Component({
  selector: 'app-edit-profile-page',
  imports: [CommonModule,FormsModule,BackButton],
  templateUrl: './edit-profile-page.html',
  styleUrl: './edit-profile-page.css'
})
export class EditProfilePage implements OnInit {
  user: any = {};

  constructor(private storage: LocalStorageService, private router: Router) {}

  ngOnInit(): void {
    const currentUser = this.storage.getCurrentUser();
    if (currentUser) {
      this.user = { ...currentUser };
    }
  }

  saveChanges(): void {
    this.storage.setCurrentUser(this.user);
    alert('Profile updated successfully!');
    this.router.navigate(['/dashboard']); // Redirect after saving
  }
}
