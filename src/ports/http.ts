import type { Request, Response } from "express";
import { TodoRepository } from "../adapters/db/todo_repository";
import { ITodoService } from "../usecases/todo_service";

interface IHandler {
  createTodo(req: Request, res: Response): void;
  getTodo(req: Request, res: Response): void;
  getAllTodos(req: Request, res: Response): void;
  updateTodo(req: Request, res: Response): void;
  deleteTodo(req: Request, res: Response): void;
}

export class Handler implements IHandler {
  service: ITodoService;
  constructor(service: ITodoService) {
    this.service = service;
  }
  createTodo = async (req: Request, res: Response) => {
    const insertedId = await this.service.addTodo("hello world");
    const data = {
      insertedId,
    };
    const json = {
      status: "success",
      message: "todo created successfully",
      data,
    };
    res.json(json);
  };
  getTodo(req: Request, res: Response) {}
  getAllTodos(req: Request, res: Response) {}
  updateTodo(req: Request, res: Response) {}
  deleteTodo(req: Request, res: Response) {}
}
