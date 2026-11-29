export interface Task {
  id: number;
  titre: string;
  description?: string;
  dateLimite: string;
  priorite: 'Faible' | 'Moyenne' | 'Élevée';
  terminee: boolean;
}

