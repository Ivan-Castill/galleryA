import { Component } from '@angular/core';
import { Geolocation, PermissionStatus, PositionOptions } from '@capacitor/geolocation';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  ubicacion: { lat: number; lng: number } | null = null;

  constructor() {}

  async obtenerUbicacion() {
  try {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.ubicacion = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          console.log('Ubicación obtenida:', this.ubicacion);
        },
        (err) => {
          console.error('Error al obtener ubicación:', err);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      console.error('Geolocalización no soportada en este navegador');
    }
  } catch (error) {
    console.error('Error inesperado:', error);
  }
}
} 