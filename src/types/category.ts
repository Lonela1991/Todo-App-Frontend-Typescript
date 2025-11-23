export type TaskCategory = 'Arbete' | 'Privat' | 'Skola' | 'Shopping' | 'Viktigt';

export interface Category {
  id: number;
  task_category: TaskCategory;
}
