import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GlobalState } from '../config/global-state';

@Component({
  selector: 'app-student',
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {
  studentId: string = '';
  studentName: string = '';
  showStudentName: boolean = false;
  loading: boolean = false;
  error: string = '';
  private apiCalled: boolean = false;

  constructor() { }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    // Only call API if student ID is entered and API hasn't been called yet for this ID
    if (this.studentId.trim() && !this.apiCalled && !this.loading) {
      this.fetchStudentData();
    }
  }

  private fetchStudentData(): void {
    this.loading = true;
    this.error = '';
    this.apiCalled = true;

    // Replace this URL with your actual API endpoint
    const apiUrl = `https://jsonplaceholder.typicode.com/users/${this.studentId}`;
    // Adjust this based on your API response structure
    this.studentName = `Student ${this.studentId}`;
    this.showStudentName = true;
    this.loading = false;
    this.onStudentIdChange()

  }

  // Reset form when student ID changes
  onStudentIdChange(): void {
    this.showStudentName = false;
    this.studentName = '';
    this.error = '';
    this.apiCalled = false;

    //save on global state
    GlobalState.getInstance().studentId = this.studentId;
  }
}
