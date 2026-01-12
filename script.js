function enhancePrompt() {
  const raw = document.getElementById("rawPrompt").value.trim();
  const type = document.getElementById("promptType").value;
  const tone = document.getElementById("tone").value;
  const length = document.getElementById("length").value;

  if (!raw) {
    alert("Write something first.");
    return;
  }

  const objectives = [
    "Develop a narrative that treats the subject as an active obstacle rather than background.",
    "Explore the subject as a force that interferes with human intent and planning.",
    "Construct a scenario where the topic creates friction, resistance, or limitation.",
    "Present the topic as a practical problem with tangible consequences."
  ];

  const focuses = [
    "Emphasize physical and logistical challenges caused by the situation.",
    "Highlight gradual failures and accumulated stress rather than dramatic events.",
    "Focus on human response to persistent inconvenience or pressure.",
    "Show how minor disruptions compound into serious outcomes."
  ];

  const constraints = [
    "Avoid symbolic, poetic, or romantic interpretations.",
    "Do not frame the subject as cleansing, healing, or inspirational.",
    "Prioritize realism and cause-and-effect logic.",
    "Keep descriptions functional, not decorative."
  ];

  const styles = [
    "Use precise, restrained language with concrete details.",
    "Maintain a neutral, analytical tone.",
    "Write with controlled pacing and minimal emotional exaggeration.",
    "Favor clarity over imagery."
  ];

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  const enhanced = `
Enhanced Prompt

Objective:
${pick(objectives)}

Focus:
${pick(focuses)}

Constraints:
- ${pick(constraints)}
- Maintain a ${tone.toLowerCase()} tone
- Keep the output ${length.toLowerCase()} in length

Writing Style:
${pick(styles)}

Base Topic:
"${raw}"
  `.trim();

  document.getElementById("finalPrompt").value = enhanced;
}