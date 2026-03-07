import { Component, AfterViewInit, ViewChild, ElementRef, OnInit } from '@angular/core';
import { CommanModules } from '../../../shared/commanModule/comman.shared';
import { MaterialModules } from '../../../shared/matrialModule/material.shared';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-360',
  imports: [RouterModule, MaterialModules, CommanModules],
  templateUrl: './product-360.component.html',
  styleUrl: './product-360.component.css'
})
export class Product360Component implements OnInit, AfterViewInit {
  images: string[] = [];
  currentImageIndex = 0;
  currentImage = '';

  isDragging = false;
  startX = 0;

  constructor() { }

  ngOnInit(): void {
    // Load 36 images dynamically
    for (let i = 1; i <= 23; i++) {
      const index = i.toString().padStart(2, '0');
      this.images.push(`assets/ShoesImg/shoe1_${index}.jpg`);
    }
    this.currentImage = this.images[0];

  }

  ngAfterViewInit(): void { }

  startDrag(event: MouseEvent | TouchEvent) {
    this.isDragging = true;
    this.startX = this.getClientX(event);
  }

  onDrag(event: MouseEvent | TouchEvent) {
    if (!this.isDragging) return;

    const currentX = this.getClientX(event);
    const diff = currentX - this.startX;

    if (Math.abs(diff) > 10) { // adjust threshold to slow down rotation
      if (diff > 0) this.prevImage();
      else this.nextImage();
      this.startX = currentX;
    }
  }

  stopDrag() {
    this.isDragging = false;
  }

  onClick() {
    this.nextImage(); // rotate 1 frame per click
  }

  getClientX(event: MouseEvent | TouchEvent): number {
    return (event instanceof MouseEvent) ? event.clientX : event.touches[0].clientX;
  }

  nextImage() {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
    this.currentImage = this.images[this.currentImageIndex];
  }

  prevImage() {
    this.currentImageIndex = (this.currentImageIndex - 1 + this.images.length) % this.images.length;
    this.currentImage = this.images[this.currentImageIndex];
  }

}
