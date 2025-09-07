import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GlobalState } from '../config/global-state';

@Component({
  selector: 'app-teacher',
  imports: [CommonModule, FormsModule],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css'
})
export class Teacher {
  teacherId: string = '';
  teacherName: string = '';
  showTeacherName: boolean = false;
  loading: boolean = false;
  error: string = '';
  private apiCalled: boolean = false;

  constructor() { }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    // Only call API if teacher ID is entered and API hasn't been called yet for this ID
    if (this.teacherId.trim() && !this.apiCalled && !this.loading) {
      this.fetchTeacherData();
    }
  }

  private fetchTeacherData(): void {
    this.loading = true;
    this.error = '';
    this.apiCalled = true;

    // Replace this URL with your actual API endpoint for teachers
    const apiUrl = `https://jsonplaceholder.typicode.com/users/${this.teacherId}`;
    this.teacherName = `Teacher ${this.teacherId}`;
    this.showTeacherName = true;
    this.loading = false;
  }

  // Reset form when teacher ID changes
  onTeacherIdChange(): void {
    this.showTeacherName = false;
    this.teacherName = '';
    this.error = '';
    this.apiCalled = false;
  }

  getStudentIdFromGlobalState(): string {
    return GlobalState.getInstance().studentId;
  }

  getStudentIdDisplay(): string {
    const studentId = this.getStudentIdFromGlobalState();
    console.log(studentId)
    return studentId || '';
  }
}
