import { Component, OnInit, inject } from '@angular/core';
import {User} from '../model/user.model';
import {AccountsService} from '../services/accounts-service';
import {catchError, Observable, throwError} from 'rxjs';
import {AsyncPipe, NgOptimizedImage} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ChangePasswordModal} from '../components/change-password-modal/change-password-modal';

@Component({
  selector: 'app-profile',
  imports: [
    AsyncPipe,

    FormsModule,
    ReactiveFormsModule,
    ChangePasswordModal,
    NgOptimizedImage,

  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  private accountService = inject(AccountsService);


  user!: Observable<User>;
  errorMessage!: string;

  ngOnInit(): void {
    this.infoProfile()
  }

  infoProfile() {
    this.user = this.accountService.getProfile().pipe(
      catchError(err=>{
        this.errorMessage=err.message;
        return throwError(err);
      })
    )
  }


  onFileSelected(event: any, userId: number) {
    const file: File = event.target.files[0];
    if (file) {
      this.uploadProfilePhoto(file, userId);
    }
  }

  uploadProfilePhoto(file: File, userId: number) {
    const formData = new FormData();
    formData.append('image', file);

    this.accountService.updateProfilePhoto(userId, formData).subscribe({
      next: (res: any) => {
        alert('Photo de profil mise à jour !');
        // rafraîchir les infos du profil
        this.infoProfile();
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de l\'upload de la photo');
      }
    });
  }



}
