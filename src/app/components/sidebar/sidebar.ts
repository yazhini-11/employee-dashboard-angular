import { Component } from '@angular/core';

@Component({ selector: 'app-sidebar', templateUrl: './sidebar.html', styleUrl: './sidebar.css' })
export class Sidebar {
  go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
