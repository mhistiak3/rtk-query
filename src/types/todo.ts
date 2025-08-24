export interface Todo {
  id: number;
  userId: number;
  todo: string;
  completed: boolean;
}

export interface TodoFormData {
  todo: string;
  userId: number;
}

export interface TodoUpdateData {
  id: number;
  todo?: string;
  completed?: boolean;
}
