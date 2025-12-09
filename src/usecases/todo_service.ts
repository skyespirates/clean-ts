import { ITodoRepository } from "../domain/todo.domain";
import { RepositoryError, ServiceError } from "../utils/errors";

export interface ITodoService {
  addTodo(title: string): Promise<string>;
}

export class TodoService implements ITodoService {
  repo: ITodoRepository;
  constructor(repo: ITodoRepository) {
    this.repo = repo;
  }
  async addTodo(title: string): Promise<string> {
    try {
      const id = await this.repo.addTodo(title);
      return id;
    } catch (error) {
      if (error instanceof RepositoryError) {
        throw new ServiceError("service: failed to create todo", {
          cause: error,
        });
      }
      throw error;
    }
  }
}
