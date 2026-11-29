
  import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  templateUrl: './stats-bar.html',
  styleUrl: './stats-bar.css'
})
export class StatsBar {
  @Input() total: number = 0;
  @Input() pending: number = 0;
  @Input() completed: number = 0;
}

