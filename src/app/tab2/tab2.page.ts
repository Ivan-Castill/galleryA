import { Component, OnInit } from '@angular/core';
import { PhotoService } from '../services/photo';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {

  constructor(public photoService: PhotoService) {}

  async ngOnInit() {
    // Cargar las fotos guardadas al iniciar la pestaña
    await this.photoService.loadSaved();
  }

  addPhotoToGallery() {
    this.photoService.addNewToGallery();
    console.log('Foto añadida a la galería');
  }
}
