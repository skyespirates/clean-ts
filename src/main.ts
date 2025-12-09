import express from "express";
import { Handler } from "./ports/http";
import { DB } from "./adapters/db/db";
import { TodoRepository } from "./adapters/db/todo_repository";
import { TodoService } from "./usecases/todo_service";
import { asyncHandler } from "./utils/async_handler";
import { errorHandler } from "./utils/errors";

const app = express();

app.use(express.json());

const db = new DB();
const repo = new TodoRepository(db.pool);
const service = new TodoService(repo);

const handler = new Handler(service);

app.get("/", asyncHandler(handler.createTodo));

app.use(errorHandler);

app.listen(3000, () => {
  console.log("server running on port 3000");
});
