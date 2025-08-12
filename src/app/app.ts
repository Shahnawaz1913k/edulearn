// src/app/app.component.ts
import { Component } from '@angular/core';
import { CourseListComponent } from './course-list/course-list';
import { CourseDetailComponent } from './course-detail/course-detail';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CourseListComponent, CourseDetailComponent],
  template: `
    <div style="max-width:800px;margin:2rem auto;font-family:Arial, Helvetica, sans-serif;">
      <h1>EduLearn Courses</h1>

      <app-course-list
        [selectedCourse]="selectedCourse"
        (courseSelected)="onCourseSelected($event)">
      </app-course-list>

      <app-course-detail
        *ngIf="selectedCourse"
        [course]="selectedCourse">
      </app-course-detail>
    </div>
  `
})
export class AppComponent {
  selectedCourse: any = null;

  onCourseSelected(course: any) {
    // shallow copy to avoid accidental two-way edits from the list
    this.selectedCourse = course;
  }
}
