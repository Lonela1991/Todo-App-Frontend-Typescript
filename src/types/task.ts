export interface Task {
  id: number;
  title: string;
  completed: boolean;
  important: boolean;
  task_category_id?: number | null;
}
