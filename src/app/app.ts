import { Component } from '@angular/core';
import { Task } from './models/task.model';
import { StatsBar} from './components/stats-bar/stats-bar';
import { TaskCardComponent } from './components/task-card/task-card';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskFilterComponent } from './components/task-filter/task-filter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StatsBar, TaskCardComponent,TaskFormComponent,TaskFilterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  tasks: Task[] = [
    {
      id: 1,
      titre: 'Préparer le rapport de stage',
      description: 'Rédiger la présentation de la Tunisian Saudi Bank.',
      dateLimite: '2026-12-10',
      priorite: 'Élevée',
      terminee: false
    },
    {
      id: 2,
      titre: 'Finaliser le mini-projet Angular',
      description: 'Découper l’application en composants avec @Input et @Output.',
      dateLimite: '2026-12-05',
      priorite: 'Moyenne',
      terminee: true
    },
    {
      id: 3,
      titre: 'Mettre le projet sur GitHub',
      description: 'Ajouter un fichier README clair et des captures d’écran.',
      dateLimite: '2026-12-12',
      priorite: 'Faible',
      terminee: false
    }
  ];

  filtreActif: 'toutes' | 'attente' | 'terminees' = 'toutes';

  get totalTasks(): number { return this.tasks.length; }
  get pendingTasks(): number { return this.tasks.filter(t => !t.terminee).length; }
  get completedTasks(): number { return this.tasks.filter(t => t.terminee).length; }

  get filteredTasks(): Task[] {
    if (this.filtreActif === 'attente') return this.tasks.filter(t => !t.terminee);
    if (this.filtreActif === 'terminees') return this.tasks.filter(t => t.terminee);
    return this.tasks;
  }

  onAddTask(newTask: Task): void {
    this.tasks.unshift(newTask);
  }

  onToggleTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.terminee = !task.terminee;
  }

  onDeleteTask(id: number): void {
    if (confirm('Supprimer cette tâche ?')) {
      this.tasks = this.tasks.filter(t => t.id !== id);
    }
  }
}

