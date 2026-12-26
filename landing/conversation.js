const turns = [
  ["Shall we eat outside?", "On mange dehors ?", "Opening question", "Try a conversation"],
  ["Yes, I’ll bring…", "Oui, j’apporte…", "Reply · Early draft", "Refine the reply"],
  ["Yes, I’ll bring the bread.", "Oui, j’apporte le pain.", "Reply · Refined", "Replay conversation"],
];

const advance = document.querySelector("#advance");
const phase = document.querySelector("#phase");
let turn = 0;
advance.hidden = false;
advance.addEventListener("click", () => {
  turn = (turn + 1) % turns.length;
  const [english, french, status, action] = turns[turn];
  document.querySelector("#english").textContent = english;
  document.querySelector("#french").textContent = french;
  phase.textContent = status;
  advance.querySelector("span").textContent = action;
});
