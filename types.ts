export interface Todo {
  id: string | number;
  title: string;
  completed: boolean;
  createdAt: number;
}

export interface CreateTodoDto {
  title: string;
}

export interface UpdateTodoDto {
  title?: string;
  completed?: boolean;
}