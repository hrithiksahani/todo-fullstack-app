package todo_backend.service;

import org.springframework.stereotype.Service;
import todo_backend.model.Todo;
import todo_backend.repository.TodoRepository;

import java.util.List;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    // Get all todos
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // Create todo
    public Todo createTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    // Update todo
    public Todo updateTodo(Long id, Todo updatedTodo) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow();

        todo.setTask(updatedTodo.getTask());
        todo.setCompleted(updatedTodo.isCompleted());

        return todoRepository.save(todo);
    }

    // Delete todo
    public void deleteTodo(Long id) {
        todoRepository.deleteById(id);
    }
}