import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss']
})
export class Edit {
  changingPassword = false;

  togglePasswordChange() {
    this.changingPassword = !this.changingPassword;
  }
}
