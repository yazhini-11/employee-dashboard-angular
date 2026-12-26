import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';
import { Footer } from './components/footer/footer';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeForm } from './components/employee-form/employee-form';
import { EmployeeCard } from './components/employee-card/employee-card';
import { Employee } from './models/employee.model';

const DATA = 'Asha Raman,E;Vikram Iyer,E;Meena Kumar,H;Rahul Das,M;Divya Nair,S;Karthik S,M;Priya Sharma,E;Arun Prakash,H;Sneha Reddy,E;Mohammed Irfan,S;Lakshmi Menon,M;Suresh Babu,E;Anitha Raj,H;Deepak Verma,S;Kavya Pillai,E;Naveen Kumar,M;Pooja Singh,E;Ramesh Gupta,H;Swathi Krishnan,S;Ajay Thomas,E;Nisha Joseph,M;Harish Rao,E;Revathi Sundar,H;Manoj Pandey,S;Keerthana V,E;Sanjay Mehta,M;Fathima Begum,E;Ganesh Murthy,S;Ishita Bose,H;Vignesh R,E';

const TITLES = 'Frontend Developer,QA Engineer,HR Manager,SEO Specialist,Support Lead,Content Writer,Backend Developer,Recruiter,UI Designer,Support Engineer,Marketing Manager,DevOps Engineer,HR Executive,Help Desk Analyst,Data Analyst,Brand Executive,Frontend Developer,Payroll Officer,Customer Advisor,Team Lead,Social Media Executive,QA Engineer,Training Specialist,Support Engineer,Backend Developer,SEO Specialist,UI Designer,Help Desk Analyst,Recruiter,DevOps Engineer'.split(',');

const DEPTS: Record<string, string> = { E: 'Engineering', H: 'Human Resources', M: 'Marketing', S: 'Support' };

@Component({
  selector: 'app-root',
  imports: [FormsModule, Header, Sidebar, Footer, EmployeeList, EmployeeForm, EmployeeCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  employees: Employee[] = DATA.split(';').map((row, i) => {
    const [name, code] = row.split(',');
    const email = name.split(' ')[0].toLowerCase() + '@example.com';
    return { id: i + 1, name, email, department: DEPTS[code], title: TITLES[i], status: ['Active', 'On Leave', 'Inactive'][i % 3] };
  });
  departments = Object.values(DEPTS);
  search = '';
  department = '';
  formOpen = false;
  editing: Employee | null = null;
  selected: Employee | null = null;
  toast = signal('');

  get filtered() {
    const q = this.search.toLowerCase();
    return this.employees.filter(e =>
      (e.name + ' ' + e.email).toLowerCase().includes(q) &&
      (!this.department || e.department === this.department));
  }

  get active() {
    return this.employees.filter(e => e.status === 'Active').length;
  }

  get departmentCount() {
    return new Set(this.employees.map(e => e.department)).size;
  }

  openForm(employee: Employee | null) {
    this.editing = employee;
    this.formOpen = true;
  }

  save(emp: Employee) {
    if (emp.id) {
      this.employees = this.employees.map(e => e.id === emp.id ? emp : e);
      this.notify('Employee updated');
    } else {
      const id = Math.max(0, ...this.employees.map(e => e.id)) + 1;
      this.employees = [{ ...emp, id }, ...this.employees];
      this.notify('Employee added');
    }
    this.formOpen = false;
  }

  remove(emp: Employee) {
    if (!confirm('Delete ' + emp.name + '?')) return;
    this.employees = this.employees.filter(e => e.id !== emp.id);
    this.notify('Employee deleted');
  }

  private notify(text: string) {
    this.toast.set(text);
    setTimeout(() => this.toast.set(''), 2000);
  }
}
