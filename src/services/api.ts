import type { Todo } from '@/types/todo'

const API_URL = "https://dummyjson.com";
const TASKS_COUNT = 10;

// Helper function to check if the response is a valid array of todos. This is to avoid type errors if the response structure in the API changes.
const isTodo = (value: unknown): value is Todo => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const todo = value as Record<string, unknown>;
  return (
    typeof todo.id === 'number' &&
    typeof todo.todo === 'string' &&
    typeof todo.completed === 'boolean' &&
    typeof todo.userId === 'number'
  );
};

export const fetchTodos = async (signal?: AbortSignal): Promise<Todo[]> => {
  const response = await fetch(`${API_URL}/todos/random/${TASKS_COUNT}`, { signal });

  if (!response.ok) {
    throw new Error("Error fetching todos");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isTodo)) {
    throw new Error("Unexpected todos response format");
  }

  return data;
};