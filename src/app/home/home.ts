import {Component, signal} from '@angular/core';
import {Router} from '@angular/router';
import {ScrollService} from '../services/scroll';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: '../app.css',
})

export class Home {
  protected readonly title = signal('webTravelBlogAngular');

  homeimage = 'images/home/pexels-nanamusic-31623918.jpg';
  mapOfAsia = '/images/home/Design%20ohne%20Titel.png'
  chinaCard = 'images/china/pexels-fotoslian-2915957.jpg'
  kasachstanCard = 'images/kasachstan/pexels-aleksei-mikhalchuk-213162190-17350503.jpg'
  vietnamCard = 'images/vietnam/pexels-foodoncam-58597.jpg'
  japanCard = 'images/japan/pexels-belle-co-99483-402028.jpg'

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

  darkMode() {
    document.body.classList.toggle('dark-mode')
    console.log("test")
}
}
