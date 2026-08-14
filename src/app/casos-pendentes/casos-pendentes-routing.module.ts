import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CasosPendentesPage } from './casos-pendentes.page';

const routes: Routes = [
  {
    path: '',
    component: CasosPendentesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CasosPendentesPageRoutingModule {}
