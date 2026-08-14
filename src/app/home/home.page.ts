import { Component } from '@angular/core';
import { supabase } from '../supabase.client';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  username = '';
  password = '';
  statusMessage = '';
  hasError = false;
  loading = false;

  constructor(private router: Router) {}

  async login() {
    const username = this.username.trim().toLowerCase();

    if (!username || !this.password) {
      this.hasError = true;
      this.statusMessage = 'Informe o usuário e a senha.';
      return;
    }

    this.loading = true;
    this.statusMessage = '';
    this.hasError = false;

    const email = username.includes('@')
      ? username
      : `${username}@casesnotify.local`;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: this.password,
    });

    if (error) {
      this.loading = false;
      this.hasError = true;
      this.statusMessage = 'Usuário ou senha inválidos.';
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('username, is_admin')
      .maybeSingle();

    this.loading = false;
    this.password = '';
    this.statusMessage = profile?.is_admin
      ? `Bem-vindo, ${profile.username}. Você é administrador.`
      : `Bem-vindo, ${profile?.username ?? username}.`;
	  await this.router.navigateByUrl('/casos-pendentes', { replaceUrl: true });
  }
}