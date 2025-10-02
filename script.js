const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalEl = document.getElementById("total");
const filterCategory = document.getElementById("filter-category");
const categorySummary = document.getElementById("category-summary");

let expenses = [];

form.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const description = document.getElementById("description").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (!description || !amount || !category) return;

  const expense = {
    id: Date.now(),
    description,
    amount,
    category
  };

  expenses.push(expense);
  renderExpenses();
  form.reset();
});

function renderExpenses() {
  expenseList.innerHTML = "";

  const filtered = filterCategory.value === "All" 
    ? expenses 
    : expenses.filter(e => e.category === filterCategory.value);

  filtered.forEach(expense => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${expense.description} - ₹${expense.amount} (${expense.category})</span>
      <button onclick="deleteExpense(${expense.id})">X</button>
    `;
    expenseList.appendChild(li);
  });

  updateSummary();
}

function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  renderExpenses();
}

function updateSummary() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  totalEl.textContent = total.toFixed(2);

  const categoryTotals = {};
  expenses.forEach(e => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });

  categorySummary.innerHTML = "";
  for (let cat in categoryTotals) {
    const li = document.createElement("li");
    li.textContent = `${cat}: ₹${categoryTotals[cat].toFixed(2)}`;
    categorySummary.appendChild(li);
  }
}

filterCategory.addEventListener("change", renderExpenses);
