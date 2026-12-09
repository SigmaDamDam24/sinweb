const DATABASE_URL = "paper3_100_database_v06.json";
const ROMAN = ["i","ii","iii","iv","v","vi","vii","viii","ix","x"];
const $ = (selector) => document.querySelector(selector);

const topbar = $(".topbar");
const yearFilter = $("#year-filter");
const flagFilter = $("#flag-filter");
const randomButton = $("#random-button");
const flagButton = $("#flag-button");
const recordCount = $("#record-count");
const viewer = $("#viewer");
const emptyState = $("#empty-state");
const extractMeta = $("#extract-meta");
const extractTitle = $("#extract-title");
const statementImage = $("#statement-image");
const statementId = $("#statement-id");
const questionCards = [...document.querySelectorAll(".question-card")];

let records = [];
let currentRecord = null;
let flaggedOnly = false;
const FLAG_STORAGE_KEY = "damdam_sinhala_paper3_flagged_v1";
let flaggedIds = new Set();
let previousScrollY = window.scrollY;
try {
  flaggedIds = new Set(JSON.parse(localStorage.getItem(FLAG_STORAGE_KEY) || "[]"));
} catch {
  flaggedIds = new Set();
}

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  if (currentScrollY <= 0 || currentScrollY < previousScrollY) {
    topbar.classList.remove("is-condensed");
  } else if (currentScrollY > previousScrollY) {
    topbar.classList.add("is-condensed");
  }
  previousScrollY = currentScrollY;
}, { passive: true });

function assetPath(path) {
  // Database paths are relative to the website root, e.g. output/2016/...
  return String(path || "").replace(/^\.\//, "");
}

function setImage(img, path, description) {
  if (!img) return;
  const oldNote = img.parentElement?.querySelector(`.missing-image-note[data-for="${img.className}"]`);
  oldNote?.remove();
  img.hidden = false;
  img.alt = description;
  img.onerror = () => {
    img.onerror = null;
    img.hidden = true;
    const note = document.createElement("div");
    note.className = "missing-image-note";
    note.dataset.for = img.className;
    note.textContent = `Image not found: ${path}. Upload the output/ folder to the website root.`;
    img.insertAdjacentElement("afterend", note);
  };
  img.src = assetPath(path);
}

function getCandidates() {
  return records.filter((record) => {
    const yearMatches = yearFilter.value === "all" || String(record.year) === yearFilter.value;
    const flagMatches = !flaggedOnly || flaggedIds.has(record.id);
    return yearMatches && flagMatches;
  });
}

function persistFlags() {
  localStorage.setItem(FLAG_STORAGE_KEY, JSON.stringify([...flaggedIds]));
}

function closeAllAnswers() {
  for (const card of questionCards) {
    card.classList.remove("is-revealed");
    card.querySelector(".answer-panel").setAttribute("aria-hidden", "true");
    card.querySelector(".reveal-button").setAttribute("aria-expanded", "false");
    card.querySelector(".reveal-button").textContent = "Show answer";
  }
}

function showRecord(record) {
  currentRecord = record;
  closeAllAnswers();
  viewer.hidden = false;
  emptyState.hidden = true;
  const roman = record.extract_identifier || ROMAN[(Number(record.year_item_number) || 1) - 1] || "?";
  extractMeta.textContent = `YEAR ${record.year}  ·  PAPER III  ·  EXTRACT ${String(record.global_number).padStart(3,"0")}/100`;
  extractTitle.textContent = `Extract (${roman})`;
  statementId.textContent = `(${roman})`;
  setImage(statementImage, record.statement?.image, `Extract statement (${roman}), ${record.year}`);
  flagButton.setAttribute("aria-pressed", String(flaggedIds.has(record.id)));
  flagButton.title = flaggedIds.has(record.id) ? "Remove flag" : "Flag this extract";

  record.subquestions.slice(0, 2).forEach((subquestion, index) => {
    const card = questionCards[index];
    const label = subquestion.label || (index === 0 ? "අ" : "ආ");
    card.querySelector(".question-label").textContent = `(${label})`;
    card.querySelector(".answer-heading").textContent = `MARKING SCHEME · (${label})`;
    const qImg = card.querySelector(".question-image");
    const aImg = card.querySelector(".answer-image");
    setImage(qImg, subquestion.question?.image, `Question (${label}) for extract (${roman})`);
    setImage(aImg, subquestion.answer?.image, `Marking scheme answer (${label}) for extract (${roman})`);
    card.querySelector(".answer-panel").setAttribute("aria-hidden", "true");
  });
  recordCount.textContent = records.length;
}

function chooseRandom() {
  const candidates = getCandidates();
  if (!candidates.length) {
    viewer.hidden = true;
    emptyState.hidden = false;
    return;
  }
  let selected = candidates[Math.floor(Math.random() * candidates.length)];
  if (candidates.length > 1 && currentRecord) {
    let attempts = 0;
    while (selected.id === currentRecord.id && attempts < 12) {
      selected = candidates[Math.floor(Math.random() * candidates.length)];
      attempts++;
    }
  }
  showRecord(selected);
}

for (const card of questionCards) {
  const button = card.querySelector(".reveal-button");
  button.addEventListener("click", () => {
    const reveal = !card.classList.contains("is-revealed");
    card.classList.toggle("is-revealed", reveal);
    card.querySelector(".answer-panel").setAttribute("aria-hidden", String(!reveal));
    button.setAttribute("aria-expanded", String(reveal));
    button.textContent = reveal ? "Hide answer" : "Show answer";
  });
}

randomButton.addEventListener("click", chooseRandom);
yearFilter.addEventListener("change", chooseRandom);
flagFilter.addEventListener("click", () => {
  flaggedOnly = !flaggedOnly;
  flagFilter.setAttribute("aria-pressed", String(flaggedOnly));
  chooseRandom();
});
flagButton.addEventListener("click", () => {
  if (!currentRecord) return;
  if (flaggedIds.has(currentRecord.id)) flaggedIds.delete(currentRecord.id);
  else flaggedIds.add(currentRecord.id);
  persistFlags();
  flagButton.setAttribute("aria-pressed", String(flaggedIds.has(currentRecord.id)));
  if (flaggedOnly && !flaggedIds.has(currentRecord.id)) chooseRandom();
});

async function init() {
  try {
    const response = await fetch(DATABASE_URL, { cache: "no-cache" });
    if (!response.ok) throw new Error(`Could not load ${DATABASE_URL} (${response.status})`);
    const data = await response.json();
    records = Array.isArray(data) ? data : data.records;
    if (!Array.isArray(records) || !records.length) throw new Error("The database contains no extract records.");
    const years = [...new Set(records.map((record) => Number(record.year)))].sort((a,b) => a-b);
    for (const year of years) {
      const option = document.createElement("option");
      option.value = String(year);
      option.textContent = year;
      yearFilter.append(option);
    }
    recordCount.textContent = records.length;
    chooseRandom();
  } catch (error) {
    viewer.hidden = true;
    emptyState.hidden = false;
    emptyState.innerHTML = "";
    const heading = document.createElement("h2");
    heading.textContent = "Couldn't load the Paper III database.";
    const detail = document.createElement("p");
    detail.textContent = `${error.message}. Check that paper3_100_database_v06.json is in the same folder as paper3.html.`;
    emptyState.append(heading, detail);
    console.error(error);
  }
}

init();
