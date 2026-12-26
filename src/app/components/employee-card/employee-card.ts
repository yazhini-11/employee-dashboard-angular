import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Employee } from '../../models/employee.model';

@Component({ selector: 'app-employee-card', templateUrl: './employee-card.html', styleUrl: './employee-card.css' })
export class EmployeeCard {
  @Input() employee!: Employee;
  @Output() closed = new EventEmitter<void>();
}
