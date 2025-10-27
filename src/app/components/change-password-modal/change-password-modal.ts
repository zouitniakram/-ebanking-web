import { Component, Input, inject } from '@angular/core';
import {AccountsService} from '../../services/accounts-service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-change-password-modal',
  imports: [
    FormsModule
  ],
  templateUrl: './change-password-modal.html',
  styleUrl: './change-password-modal.css'
})
export class ChangePasswordModal {
  private accountService = inject(AccountsService);


  @Input() userId!: number; // reçoit l'id de l'utilisateur depuis le parent

  oldPassword = '';
  newPassword = '';

  updatePassword() {
    if (!this.oldPassword || !this.newPassword) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    this.accountService.updatePassword(this.userId, this.oldPassword, this.newPassword).subscribe({
      next: (res: any) => {
        alert(res.message);
        this.oldPassword = '';
        this.newPassword = '';
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.message || 'Erreur lors de la mise à jour du mot de passe');
      }
    });
  }

  getPasswordStrength(): number {
    if (!this.newPassword) return 0;

    let strength = 0;
    if (this.newPassword.length >= 8) strength += 40;
    if (/[A-Z]/.test(this.newPassword)) strength += 20;
    if (/[0-9]/.test(this.newPassword)) strength += 20;
    if (/[^A-Za-z0-9]/.test(this.newPassword)) strength += 20;

    return Math.min(strength, 100);
  }

  getPasswordStrengthText(): string {
    const strength = this.getPasswordStrength();
    if (strength < 40) return 'Faible';
    if (strength < 70) return 'Moyen';
    return 'Fort';
  }
}
