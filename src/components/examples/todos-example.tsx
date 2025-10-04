/**
 * Todos Example Component
 *
 * Demonstrates complex state management with Immer middleware
 * Shows CRUD operations and filtering
 */

"use client";

import { useState, useMemo } from "react";
import { useTodosStore } from "@/stores";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TodosExample() {
  const [newTodoTitle, setNewTodoTitle] = useState("");

  // Get todos object directly (stable reference)
  const todosObject = useTodosStore((state) => state.todos);
  const filter = useTodosStore((state) => state.filter);

  // Convert to array and filter in a single useMemo
  const todos = useMemo(() => {
    const todosList = Object.values(todosObject);
    switch (filter) {
      case "active":
        return todosList.filter((todo) => !todo.completed);
      case "completed":
        return todosList.filter((todo) => todo.completed);
      default:
        return todosList;
    }
  }, [todosObject, filter]);

  const stats = useMemo(() => {
    const todosList = Object.values(todosObject);
    return {
      total: todosList.length,
      active: todosList.filter((t) => !t.completed).length,
      completed: todosList.filter((t) => t.completed).length,
    };
  }, [todosObject]);

  const addTodo = useTodosStore((state) => state.addTodo);
  const toggleTodo = useTodosStore((state) => state.toggleTodo);
  const deleteTodo = useTodosStore((state) => state.deleteTodo);
  const setFilter = useTodosStore((state) => state.setFilter);
  const clearCompleted = useTodosStore((state) => state.clearCompleted);

  const handleAddTodo = () => {
    if (newTodoTitle.trim()) {
      addTodo({
        title: newTodoTitle,
        completed: false,
        priority: "medium",
      });
      setNewTodoTitle("");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Todos Store Example</CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary">{stats.active} Active</Badge>
            <Badge variant="outline">{stats.completed} Done</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Todo */}
        <div className="flex gap-2">
          <Input
            placeholder="Add a new todo..."
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          />
          <Button onClick={handleAddTodo} size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={(v: any) => setFilter(v)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Todo List */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {todos.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No todos yet. Add one above!
            </p>
          ) : (
            todos
              .sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime()
              )
              .map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-2 p-2 rounded-lg border"
                >
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => toggleTodo(todo.id)}
                  />
                  <span
                    className={`flex-1 ${
                      todo.completed ? "line-through text-muted-foreground" : ""
                    }`}
                  >
                    {todo.title}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
          )}
        </div>

        {/* Actions */}
        {stats.completed > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearCompleted}
            className="w-full"
          >
            Clear Completed ({stats.completed})
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
