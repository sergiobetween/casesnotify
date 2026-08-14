import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CasosPendentesPageRoutingModule } from './casos-pendentes-routing.module';

import { CasosPendentesPage } from './casos-pendentes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CasosPendentesPageRoutingModule
  ],
  declarations: [CasosPendentesPage]
})
export class CasosPendentesPageModule {}
