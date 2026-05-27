import { Component } from '@angular/core';
import { ScrollService } from '../services/scroll';
import {Router} from '@angular/router';

@Component({
  selector: 'app-kasachstan',
  imports: [],
  templateUrl: './kasachstan.html',
  styleUrl: '../app.css',
})
export class Kasachstan {

  lake =  "/images/kasachstan/IMG_7238.JPG"
  lake2 = "/images/kasachstan/IMG_7214.JPG"
  blackCanyon = "/images/kasachstan/IMG_7367.JPG"
  canyon = "/images/kasachstan/IMG_7075.JPG"
  canyon2 = "/images/kasachstan/pexels-valeria-drozdova-2148646707-34814717.jpg"
  blackCanyon2 = "/images/kasachstan/IMG_7314.JPG"

  china =  "/images/china/pexels-manjose-19872.jpg"
  vietnam = "/images/vietnam/pexels-qhung999-2965773.jpg"
  japan = "/images/japan/pexels-liger-pham-232622-1108701.jpg"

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
