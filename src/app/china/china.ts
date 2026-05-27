import { Component } from '@angular/core';
import { ScrollService } from '../services/scroll';
import { Router } from '@angular/router';

@Component({
  selector: 'app-china',
  imports: [],
  templateUrl: './china.html',
  styleUrl: '../app.css',
})
export class China {
  wallImg = "images/china/pexels-manjose-19872.jpg"

  chongqing = "images/china/pexels-fotoslian-2875254.jpg"
  nature = "images/china/pexels-souvenirpixels-1531660.jpg"
  shanghai = "images/china/li-yang-5h_dMuX_7RE-unsplash.jpg"
  roofs = "images/china/pexels-fotoslian-2915957.jpg"
  skyline = "images/china/willy-wong-fYURA6AsYqI-unsplash.jpg"

  japan = "/images/japan/pexels-liger-pham-232622-1108701.jpg"
  vietnam  = "/images/vietnam/pexels-qhung999-2965773.jpg"
  kasachstan = "/images/kasachstan/IMG_7367.JPG"

  constructor(
    public scrollServices: ScrollService,
    private router: Router
  ){}

  scrollToTop() {
    this.scrollServices.scrollToTop();
  }

  goTo(country: string) {
    this.router.navigate([country]);
  }

}


