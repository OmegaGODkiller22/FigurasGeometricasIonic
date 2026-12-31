import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonItem,
  IonInput,
  IonButton,
  IonText,
} from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/figuras.model';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonItem,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class TrianguloComponent implements OnInit {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;

  constructor() {}

  ngOnInit() {}

  calcularPerimetro(): void {
    if (this.ladoA !== null && this.ladoB !== null && this.ladoC !== null) {
      const triangulo = new TrianguloEscaleno(
        Number(this.ladoA),
        Number(this.ladoB),
        Number(this.ladoC)
      );
      this.perimetro = triangulo.calcularPerimetro();
    }
  }
}