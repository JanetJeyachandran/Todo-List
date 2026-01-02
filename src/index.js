import Project from "./project";
import Todo from "./todo";
import { save, load } from "./storage";
import { renderProjects, renderTodos } from "./dom";

let projects = load();
let selectedProjectId = projects[0]?.id || null;

const projectListEl = document.getElementById("projectList");
const todoListEl = document.getElementById("todoList");

function updateUI() {
  const selectedProject = projects.find((p) => p.id === selectedProjectId);
  renderProjects(projects, selectedProjectId, projectListEl);
  renderTodos(selectedProject, todoListEl);
}

window.selectProject = function (id) {
  selectedProjectId = id;
  updateUI();
};

window.deleteTodo = function (todoId) {
  const project = projects.find((p) => p.id === selectedProjectId);
  project.todos = project.todos.filter((t) => t.id !== todoId);

  save(projects);
  updateUI();
};

document.getElementById("addProjectBtn").onclick = () => {
  const name = document.getElementById("projectInput").value;
  if (!name) return;

  const project = Project(name);
  projects.push(project);
  selectedProjectId = project.id;

  save(projects);
  updateUI();
};

document.getElementById("addTodoBtn").onclick = () => {
  const title = document.getElementById("todoTitle").value;
  const desc = document.getElementById("todoDesc").value;
  const date = document.getElementById("todoDate").value;
  const priority = document.getElementById("todoPriority").value;

  if (!title) return;

  const todo = Todo(title, desc, date, priority);
  const project = projects.find((p) => p.id === selectedProjectId);

  project.todos.push(todo);

  save(projects);
  updateUI();
};

updateUI();
