import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './components/student/student';
import { Teacher } from './components/teacher/teacher';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Student, Teacher],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-app');
}
