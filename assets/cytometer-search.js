const filter = document.getElementById("cytometer-filter");
const query = document.getElementById("cytometer-query");
const statusMessage = document.getElementById("cytometer-results");
const manufacturers = document.querySelectorAll("#cytometer-list section");

function normalizeName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function filterCytometers() {
  const terms = query.value.toLowerCase().match(/[a-z0-9]+/g) || [];
  let matches = 0;

  for (const section of manufacturers) {
    const manufacturer = normalizeName(section.querySelector("h2").textContent);
    let groupMatches = 0;
    for (const model of section.querySelectorAll("li")) {
      const name = manufacturer + normalizeName(model.textContent);
      const visible = terms.every(term => name.includes(term));
      model.hidden = !visible;
      if (visible) groupMatches++;
    }
    section.hidden = groupMatches === 0;
    matches += groupMatches;
  }

  if (terms.length === 0) {
    statusMessage.textContent = "";
  } else if (matches === 0) {
    statusMessage.textContent = "No matching instruments. Try another name or request instrument support below.";
  } else {
    statusMessage.textContent = matches === 1 ? "1 matching instrument" : matches + " matching instruments";
  }
}

query.addEventListener("input", filterCytometers);
filter.hidden = false;
filterCytometers();
