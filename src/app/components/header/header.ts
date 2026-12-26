import { Component, Input } from '@angular/core';

@Component({ selector: 'app-header', templateUrl: './header.html', styleUrl: './header.css' })
export class Header {
  @Input() total = 0;
  @Input() departments = 0;
  @Input() active = 0;
}
