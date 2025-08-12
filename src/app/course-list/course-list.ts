// src/app/course-list/course-list.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Available Courses</h2>
    <ul>
      <li *ngFor="let course of courses" style="margin-bottom:0.5rem;">
        <strong>{{ course.title }}</strong>
        <button (click)="selectCourse(course)" style="margin-left:1rem;">View Details</button>
      </li>
    </ul>
  `
})
export class CourseListComponent {
  @Input() selectedCourse: any | null = null;
  @Output() courseSelected = new EventEmitter<any>();

  courses = [
    { id: 1, title: 'Angular Basics', description: 'Learn the basics of Angular.' },
    { id: 2, title: 'Advanced Angular', description: 'Deep dive into Angular.' },
    { id: 3, title: 'TypeScript Mastery', description: 'Master TypeScript for Angular.' }
  ];

  selectCourse(course: any) {
    this.courseSelected.emit(course);
  }
}
