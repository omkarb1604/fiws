const labels = ["Bowled", "LBW", "Caught behind", "Other catches", "Stumped", "Hit wicket"];
const bowlers = [
  { name: "Rowan Vale", counts: [3, 2, 2, 3, 0, 0] },
  { name: "Ellis Reed", counts: [1, 1, 1, 6, 1, 0] }
];

function makeCard(bowler) {
  const card = document.createElement("article");
  card.innerHTML = `<h2>${bowler.name}</h2><output aria-label="FIWS"></output><meter min="0" max="100" aria-label="FIWS percentage"></meter><p class="fraction"></p>`;
  labels.forEach((label, i) => {
    const row = document.createElement("label");
    row.textContent = label;
    const input = document.createElement("input");
    Object.assign(input, {type: "number", min: "0", max: "9999", step: "1", value: bowler.counts[i], required: true});
    input.setAttribute("aria-label", bowler.name + " " + label);
    row.append(input);
    card.append(row);
  });
  document.querySelector("main").append(card);
  return card;
}

const cards = bowlers.map(makeCard);
const format = n => n.toLocaleString("en", {maximumFractionDigits: 1});
function render() {
  const shares = cards.map(card => {
    const inputs = Array.from(card.querySelectorAll("input"));
    const valid = inputs.every(input => input.validity.valid);
    const counts = inputs.map(input => input.valueAsNumber);
    const total = counts.reduce((a,b) => a+b, 0);
    const included = counts[0] + counts[1] + counts[2];
    const share = valid && total > 0 ? 100 * included / total : null;
    card.querySelector("output").textContent = share === null ? "—" : format(share) + "%";
    card.querySelector("meter").value = share ?? 0;
    card.querySelector("meter").hidden = share === null;
    card.querySelector(".fraction").textContent = !valid ? "Enter whole counts between 0 and 9,999." : total ? `${included} qualifying wickets out of ${total} credited.` : "No credited wickets yet.";
    return share;
  });
  const [a,b] = shares;
  document.querySelector("#comparison").textContent = a === null || b === null ? "Both bowlers need valid counts and at least one credited wicket to compare." : a === b ? "The two bowlers have the same qualifying wicket share." : `${bowlers[a > b ? 0 : 1].name} took a greater share of wickets bowled, LBW or caught behind. The gap is ${format(Math.abs(a-b))} percentage points.`;
}
document.querySelector("main").addEventListener("input", render);
document.querySelector("#reset").onclick = () => {
  cards.forEach((card,i) => card.querySelectorAll("input").forEach((input,j) => input.value = bowlers[i].counts[j]));
  render();
};
render();
