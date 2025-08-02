function saveGoal() {
  const input = document.getElementById("goalInput").value;
  const display = document.getElementById("savedGoal");
  if (input.trim() === "") {
    alert("Please enter a goal!");
  } else {
    display.textContent = "✅ " + input;
    document.getElementById("goalInput").value = "";
  }
}

function addSubject() {
  const input = document.getElementById("subjectInput").value;
  const list = document.getElementById("subjectList");

  if (input.trim() === "") {
    alert("Please enter a subject or topic!");
  } else {
    const li = document.createElement("li");
    li.textContent = input;
    list.appendChild(li);
    document.getElementById("subjectInput").value = "";
  }
}

function toggleTips() {
  const tips = document.getElementById("tips");
  tips.style.display = tips.style.display === "none" ? "block" : "none";
}
