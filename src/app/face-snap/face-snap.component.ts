import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-face-snap',
  templateUrl: './face-snap.component.html',
  styleUrls: ['./face-snap.component.css']
})
export class FaceSnapComponent implements OnInit {

  title!: string;
  description!: string;
  createdDate!: Date;
  snaps!: number;
  imageUrl!: string;
  buttonText!: string;

  ngOnInit() {
    this.title = 'Montagne enneigée';
    this.description = 'Une magnifique montagne enneigée';
    this.createdDate = new Date();
    this.snaps = 6;
    this.imageUrl = 'https://picsum.photos/300/200';
    this.buttonText = 'Oh Snap !';
  }

  onSnap() {
    if (this.buttonText === 'Oh Snap !') {
      this.snaps++;
      this.buttonText = 'Oops, un Snap !';
    } else {
      this.snaps--;
      this.buttonText = 'Oh Snap !';
    }
  }
}
