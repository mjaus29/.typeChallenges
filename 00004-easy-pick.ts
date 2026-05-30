// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<Expected1, MyPick<Todo, "title">>>,
  Expect<Equal<Expected2, MyPick<Todo, "title" | "completed">>>,
  // @ts-expect-error
  MyPick<Todo, "title" | "completed" | "invalid">,
];

interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

interface Expected1 {
  title: string;
}

interface Expected2 {
  title: string;
  completed: boolean;
}

// ============= Your Code Here =============
// MyPick utility type that selects a subset of properties from type T
// T: the source type to pick from
// K: a union of keys that must exist in T (constrained by keyof T)
// Uses mapped types to iterate over K and create new type with T[P] for each property
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
