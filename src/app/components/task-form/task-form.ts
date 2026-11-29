

import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<Task>();

  titre: string = '';
  description: string = '';
  dateLimite: string = '';
  priorite: 'Faible' | 'Moyenne' | 'Élevée' = 'Moyenne';
  erreur: string = '';

  onSubmit(): void {
    if (!this.titre.trim()) {
      this.erreur = 'Le titre est obligatoire.';
      return;
    }
    if (!this.dateLimite) {
      this.erreur = 'La date limite est obligatoire.';
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      titre: this.titre.trim(),
      description: this.description.trim(),
      dateLimite: this.dateLimite,
      priorite: this.priorite,
      terminee: false
    };

    this.taskCreated.emit(newTask);

    // Reset du formulaire
    this.titre = '';
    this.description = '';
    this.dateLimite = '';
    this.priorite = 'Moyenne';
    this.erreur = '';
  }
}
