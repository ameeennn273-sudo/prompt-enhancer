function generatePrompt() {
  const keywords = document.getElementById("keywords").value;
  const type = document.getElementById("genType").value;

  if (!keywords.trim()) {
    alert("Enter keywords first");
    return;
  }

  const prompt = `
You are an expert ${type} AI.

Create a high-quality, structured prompt using the following keywords:

"${keywords}"

Apply:
- Clear role definition
- Specific task
- Relevant context
- Constraints
- Output format

Follow best prompt engineering practices.
(Zero-shot prompt)
  `.trim();

  document.getElementById("generatedPrompt").value = prompt;
}

function copyGenerated() {
  const output = document.getElementById("generatedPrompt");
  output.select();
  document.execCommand("copy");
  alert("Copied");
}