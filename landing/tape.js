// Live ledger tape: each settled transfer appends one debit and one credit
// row (never edited, never removed from the sum) so the total stays 0.00.

const MAX_ROWS = 9;
const ACCOUNTS = ["alice", "bob", "carol", "dave", "erin", "frank", "grace", "heidi", "ivan"];

const rowsEl = document.getElementById("tape-rows");
const sumEl = document.getElementById("tape-sum");

let entryId = 1000;
let balanceCents = 0;

function makeRow(kind, account, cents) {
  const li = document.createElement("li");
  const id = document.createElement("span");
  const acc = document.createElement("span");
  const amt = document.createElement("span");
  id.className = "id";
  id.textContent = `#${entryId++}`;
  acc.textContent = `acc_${account}`;
  amt.className = kind;
  amt.textContent = `${kind === "dr" ? "−" : "+"}${(cents / 100).toFixed(2)}`;
  li.append(id, acc, amt);
  return li;
}

/** @param {number} fromIdx @param {number} toIdx */
export function recordTransfer(fromIdx, toIdx) {
  if (!rowsEl || !sumEl) return;
  const cents = (Math.floor(Math.random() * 990) + 10) * 10;
  rowsEl.append(
    makeRow("dr", ACCOUNTS[fromIdx % ACCOUNTS.length], cents),
    makeRow("cr", ACCOUNTS[toIdx % ACCOUNTS.length], cents),
  );
  while (rowsEl.children.length > MAX_ROWS * 2) rowsEl.firstElementChild.remove();
  balanceCents += -cents; // debit row
  balanceCents += cents; // credit row: the pair always nets to zero
  sumEl.textContent = (balanceCents / 100).toFixed(2);
}
