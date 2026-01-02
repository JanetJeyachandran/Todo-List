export function renderProjects(projects, selectedProjectId, projectListEl) {
  projectListEl.innerHTML = "";

  projects.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p.name;
    li.style.cursor = "pointer";

    if (p.id === selectedProjectId) li.style.fontWeight = "bold";

    li.onclick = () => {
      window.selectProject(p.id);
    };

    projectListEl.appendChild(li);
  });
}

export function renderTodos(project, todoListEl) {
  todoListEl.innerHTML = "";

  if (!project) return;

  project.todos.forEach((t) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${t.title}</strong> (Due: ${t.dueDate}, Priority: ${t.priority})<br>
      <small>${t.description}</small><br>
      <button data-id="${t.id}">Delete</button>
    `;

    li.querySelector("button").onclick = () => {
      window.deleteTodo(t.id);
    };

    todoListEl.appendChild(li);
  });
}
