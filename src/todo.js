export default function Todo(title, description, dueDate, priority) {
  return { title, description, dueDate, priority, id: Date.now() };
}
