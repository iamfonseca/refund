// Select Elements
let form = document.querySelector("form");
let amountInput = document.getElementById("amount");
let expenseInput = document.getElementById("expense");
let categorySelect = document.getElementById("category");
let expensesList = document.querySelector("ul");
let headerCount = document.querySelector("header");

// Event Listener for Amount Input
amountInput.oninput = () => {
    let value = amountInput.value.replace(/[^0-9.]/g, ""); // Remove non-numeric characters except for the decimal point

    value = Number(value) / 100; // Convert the string to a number and divide by 100 to get the correct decimal value

    amountInput.value = formatCurrencyBRL(value); // Update the input field with the cleaned value
};

// Function to Format Currency in Brazilian Real (BRL)
function formatCurrencyBRL(value) {
    // Convert the string to a number
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    return value;
};

// Event Listener for Form Submission
form.onsubmit = (event) => {
    event.preventDefault(); // Prevent form submission

    const newExpense = {
        id: new Date().getTime(), // Unique ID based on timestamp
        amount: amountInput.value,
        expense: expenseInput.value,
        category_id: categorySelect.value,
        category_name: categorySelect.options[categorySelect.selectedIndex].text, // Get the selected category name
        create_at: new Date().toISOString(), // Current date and time in ISO format
    };

    addExpense(newExpense); // Call the function to add the expense
};

function addExpense(expense) {
    try {
        // Create a new list item for the expense
        const expenseItem = document.createElement("li");
        expenseItem.classList.add("expense");
        expenseItem.setAttribute('data-id', expense.id);
        // store numeric value (parse BRL formatted string to Number)
        const numericVal = parseBRL(expense.amount);
        expenseItem.setAttribute('data-value', String(numericVal));
        
        const expenseIcon = document.createElement("img");
        expenseIcon.setAttribute("src", `./img/${expense.category_id}.svg`);
        expenseIcon.setAttribute("alt", "Ícone de tipo da despesa");

        const expenseName = document.createElement("div");
        expenseName.classList.add("expense-info");
        expenseName.innerHTML = `<strong>${expense.expense}</strong><span>${expense.category_name}</span>`;

        const expenseAmount = document.createElement("span");
        expenseAmount.classList.add("expense-amount");
        expenseAmount.innerHTML = `${expense.amount}`;

        const removeIcon = document.createElement("img");
        removeIcon.setAttribute("src", "./img/remove.svg");
        removeIcon.setAttribute("alt", "remover");
        removeIcon.classList.add("remove-icon");

        expenseItem.appendChild(expenseIcon);
        expenseItem.appendChild(expenseName);
        expenseItem.appendChild(expenseAmount);
        expenseItem.appendChild(removeIcon);

        expensesList.appendChild(expenseItem);
        updateHeaderCount();
        updateTotalAmount();

        } catch (error) {
        console.error("Error adding expense:", error);
    }
};

function removeExpense(expenseId) {
    try {
        const expenseItem = document.querySelector(`li[data-id="${expenseId}"]`);
        if (expenseItem) {
            expensesList.removeChild(expenseItem);
        }
    } catch (error) {
        console.error("Error removing expense:", error);
    }
};

// Event Delegation for Remove Icon
expensesList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-icon")) {
    const expenseItem = event.target.closest("li");
        if (expenseItem) {
            expenseItem.remove();
            updateHeaderCount();
            updateTotalAmount();
        }
  }
});

// Update header count based on current number of expenses
function updateHeaderCount() {
    const count = expensesList.children.length;
    if (!headerCount) return;
    headerCount.querySelector("span").textContent = count + (count === 1 ? " despesa" : " despesas");
    headerCount.querySelector("small").textContent = count === 0 ? "R$" : "R$";
};

function updateTotalAmount() {
    try {
        const items = expensesList.querySelectorAll("li");
        let totalSum = 0;
        items.forEach((item) => {
            // prefer numeric data attribute if present
            const dataVal = item.getAttribute('data-value');
            if (dataVal !== null) {
                totalSum += parseFloat(dataVal) || 0;
                return;
            }
            // fallback: parse displayed text like "R$ 1.131,23"
            const text = item.querySelector(".expense-amount").textContent || "";
            // remove any non-digit, non-comma, non-dot, non-minus
            let s = String(text).replace(/[^0-9,.-]/g, '');
            // if comma used as decimal separator (common in pt-BR), remove thousand dots and replace comma
            if (s.indexOf(',') > -1) {
                s = s.replace(/\./g, '').replace(',', '.');
            } else {
                // no comma: just remove thousand separators
                s = s.replace(/,/g, '');
            }
            const amount = parseFloat(s) || 0;
            totalSum += amount;
        });
        // format for pt-BR without currency symbol (header shows symbol separately)
        const formatted = totalSum.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const small = headerCount.querySelector("small");
        if (small && small.nextSibling) {
            small.nextSibling.textContent = ' ' + formatted;
        }
    } catch (error) {
        console.error("Error updating total amount:", error);
    }
};

// Parse a BRL formatted string (e.g. "R$ 1.131,23" or "1.131,23") to a Number
function parseBRL(str) {
    if (!str) return 0;
    let s = String(str).replace(/[^0-9,.-]/g, '');
    if (s.indexOf(',') > -1) {
        s = s.replace(/\./g, '').replace(',', '.');
    } else {
        s = s.replace(/,/g, '');
    }
    const n = parseFloat(s);
    return isNaN(n) ? 0 : n;
}