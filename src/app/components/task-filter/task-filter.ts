
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.css'
})
export class TaskFilterComponent {
  @Input() currentFilter: 'toutes' | 'attente' | 'terminees' = 'toutes';
  @Output() filterChange = new EventEmitter<'toutes' | 'attente' | 'terminees'>();

  selectFilter(filter: 'toutes' | 'attente' | 'terminees'): void {
    this.filterChange.emit(filter);
  }
}
