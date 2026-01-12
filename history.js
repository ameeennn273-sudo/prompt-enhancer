const list = document.getElementById("historyList");
const history = JSON.parse(localStorage.getItem("prompts")) || [];

if (history.length === 0) {
  list.innerHTML = "<li>No saved prompts yet.</li>";
}

history.forEach((prompt, index) => {
  const li = document.createElement("li");
  li.style.marginBottom = "15px";

  const textarea = document.createElement("textarea");
  textarea.value = prompt;

  const copyBtn = document.createElement("button");
  copyBtn.textContent = "Copy";
  copyBtn.onclick = () => {
    textarea.select();
    document.execCommand("copy");
    alert("Copied");
  };

  li.appendChild(textarea);
  li.appendChild(copyBtn);
  list.appendChild(li);
});

function clearHistory() {
  if (confirm("Delete all saved prompts?")) {
    localStorage.removeItem("prompts");
    location.reload();
  }
}