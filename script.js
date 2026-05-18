function runDemo() {
  const actions = ["Ask", "Infer", "Omit"];
  const uncertainty = Math.random();

  let decision;

  if (uncertainty > 0.7) {
    decision = actions[0];
  } else if (uncertainty > 0.3) {
    decision = actions[1];
  } else {
    decision = actions[2];
  }

  document.getElementById("demo-output").innerText =
    `Model uncertainty = ${uncertainty.toFixed(2)} → Decision: ${decision}`;
}