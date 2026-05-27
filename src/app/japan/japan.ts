import { Component } from '@angular/core';
import { ScrollService } from '../services/scroll';
import { Router } from '@angular/router';

@Component({
  selector: 'app-japan',
  imports: [],
  templateUrl: './japan.html',
  styleUrl: '../app.css',
})
export class Japan {

  japan = "/images/japan/pexels-liger-pham-232622-1108701.jpg"

  cityLights = "/images/japan/pexels-apasaric-2506923.jpg"
  nature = "/images/japan/pexels-belle-co-99483-402028.jpg"
  traditionalHouse = "/images/japan/pexels-evgeny-tchebotarev-1058775-2187605.jpg"
  toriGatesKyoto = "/images/japan/pexels-vincent-ma-janssen-1310788.jpg"
  tokyoFromAbove = "/images/japan/pexels-nickkwanhk-2614818.jpg"

  china = "/images/china/pexels-manjose-19872.jpg"
  kasachstan = "/images/kasachstan/IMG_7367.JPG"
  vietnam = "/images/vietnam/pexels-qhung999-2965773.jpg"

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
