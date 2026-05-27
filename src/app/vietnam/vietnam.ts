import { Component } from '@angular/core';
import { ScrollService } from '../services/scroll';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vietnam',
  imports: [],
  templateUrl: './vietnam.html',
  styleUrl: '../app.css',
})
export class Vietnam {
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
