// src/app/course-detail/course-detail.component.ts
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section style="margin-top:1.5rem;padding:1rem;border:1px solid #ddd;border-radius:8px;">
      <h2>Course Details</h2>
      <div *ngIf="course">
        <label>
          Title:
          <input [(ngModel)]="course.title" placeholder="Edit title" style="margin-left:.5rem;padding:.25rem;" />
        </label>
        <p style="margin-top:0.75rem;"><strong>Description:</strong> {{ course.description }}</p>
      </div>
    </section>
  `
})
export class CourseDetailComponent {
  @Input() course: any | null = null;
}
