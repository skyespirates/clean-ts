import { v4 as uuidv4 } from "uuid";

export interface ITodoRepository {
  addTodo(title: string): Promise<string>;
  getTodoById(id: string): Todo;
  getAllTodos(): Todo[];
  updateTodo(id: string): boolean;
  deleteTodo(id: string): boolean;
}

export class Todo {
  id: string;
  title: string;
  completed: boolean;
  created_at: Date;
  updated_at: Date;

  constructor(title: string) {
    this.id = uuidv4();
    this.title = title;
    this.completed = false;
    this.created_at = new Date();
    this.updated_at = new Date();
  }
}
