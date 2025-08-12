import { CommonModule} from '@angular/common';
import { Component ,OnInit} from '@angular/core';
import { LocalStorageService } from '../../services/local-storage';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-profile',
  imports: [CommonModule],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css'
})
export class EditProfile implements OnInit {
  userName: string | null = null;

  constructor(private storage: LocalStorageService, private router: Router) {}

  ngOnInit(): void {
    const currentUser = this.storage.getCurrentUser();
    if (currentUser && currentUser.name) {
      this.userName = currentUser.name;
    }
  }

  goToProfile(): void {
    this.router.navigate(['/profile-edit']);
  }
}
