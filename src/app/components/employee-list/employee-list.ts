import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Employee } from '../../models/employee.model';

@Component({ selector: 'app-employee-list', templateUrl: './employee-list.html', styleUrl: './employee-list.css' })
export class EmployeeList {
  @Input() employees: Employee[] = [];
  @Output() view = new EventEmitter<Employee>();
  @Output() edit = new EventEmitter<Employee>();
  @Output() remove = new EventEmitter<Employee>();
}
