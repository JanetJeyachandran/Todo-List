export default function Project(name) {
  return {
    name,
    todos: [],
    id: Date.now()
  };
}
