import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { supabase } from '../supabase.client';

@Component({
  selector: 'app-casos-pendentes',
  templateUrl: './casos-pendentes.page.html',
  styleUrls: ['./casos-pendentes.page.scss'],
  standalone: false,
})
export class CasosPendentesPage {
  constructor(private router: Router) {}

  async ionViewWillEnter() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      await this.router.navigateByUrl('/home', { replaceUrl: true });
    }
  }
}