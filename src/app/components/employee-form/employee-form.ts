import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.model';

@Component({ selector: 'app-employee-form', imports: [FormsModule], templateUrl: './employee-form.html', styleUrl: './employee-form.css' })
export class EmployeeForm implements OnInit {
  @Input() employee: Employee | null = null;
  @Input() departments: string[] = [];
  @Output() saved = new EventEmitter<Employee>();
  @Output() cancelled = new EventEmitter<void>();
  model: Employee = { id: 0, name: '', email: '', department: 'Engineering', title: '', status: 'Active' };

  ngOnInit() {
    if (this.employee) this.model = { ...this.employee };
  }
}
