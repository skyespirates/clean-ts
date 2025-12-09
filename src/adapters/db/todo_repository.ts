import { Pool } from "mysql2/promise";
import { Todo, ITodoRepository } from "../../domain/todo.domain";
import { RepositoryError } from "../../utils/errors";

export class TodoRepository implements ITodoRepository {
  pool: Pool;
  constructor(pool: Pool) {
    this.pool = pool;
  }

  async addTodo(title: string): Promise<string> {
    const todo = new Todo(title);
    const query =
      "INSERT INTO todos (id, title, completd, created_at, updated_at) VALUES (?, ?, ?, ?, ?)";
    try {
      await this.pool.execute(query, [
        todo.id,
        todo.title,
        todo.completed,
        todo.created_at,
        todo.updated_at,
      ]);
      return todo.id;
    } catch (error) {
      throw new RepositoryError("failed to insert todo", {
        cause: error,
        query,
        params: { title },
      });
    }
  }
  getTodoById(id: string): Todo {
    return new Todo("hehe");
  }
  getAllTodos(): Todo[] {
    return [];
  }
  updateTodo(id: string): boolean {
    return true;
  }
  deleteTodo(id: string): boolean {
    return true;
  }
}
