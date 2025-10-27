import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loading-modal.html',
  styleUrls: ['./loading-modal.css']
})
export class LoadingModal {
  @Input() visible = false; // afficher ou cacher
  @Input() message = 'Please wait...'; // message dynamique
  @Input() success = false; // pour afficher la coche ou spinner

}
