import { Routes } from '@angular/router';
import { Home } from './home/home';
import { China } from './china/china'
import { Kasachstan } from './kasachstan/kasachstan'
import {Japan} from './japan/japan';
import { Vietnam } from './vietnam/vietnam'

export const routes: Routes = [
  { path: '', component: Home},
  { path: 'china', component: China },
  { path: 'kasachstan', component: Kasachstan },
  { path: 'japan', component: Japan },
  { path: 'vietnam', component: Vietnam }
];
