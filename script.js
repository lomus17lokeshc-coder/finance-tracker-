const API_BASE = "/api";

let transactions = [];

async function loadTransactions() {
    try {
        const response = await fetch(`${API_BASE}/transactions/`);
        if (!response.ok) {
            throw new Error("Failed to load transactions");
        }
        transactions = await response.json();
        updateSummary();
        renderTransactions();
    } catch (error) {
        console.error(error);
        alert("Could not connect to server. Make sure Django is running on port 8000.");
    }
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
        if (t.transaction_type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    document.getElementById("income").textContent = `₹${income}`;
    document.getElementById("expense").textContent = `₹${expense}`;
    document.getElementById("balance").textContent = `₹${income - expense}`;
}

function renderTransactions() {
    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach((t) => {
        const li = document.createElement("li");
        const sign = t.transaction_type === "income" ? "+" : "-";
        const color = t.transaction_type === "income" ? "#22c55e" : "#ef4444";

        li.innerHTML = `
            <strong>${t.title}</strong>
            <span style="color:${color}; float:right;">
                ${sign}₹${t.amount}
            </span>
        `;
        list.appendChild(li);
    });
}

async function addTransaction() {
    const title = document.getElementById("desc").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const transaction_type = document.getElementById("type").value;

    if (!title || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/add/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, amount, transaction_type }),
        });

        const data = await response.json();

        if (!response.ok) {
            alert("Error: " + JSON.stringify(data));
            return;
        }

        transactions.push(data);
        updateSummary();
        renderTransactions();

        document.getElementById("desc").value = "";
        document.getElementById("amount").value = "";
    } catch (error) {
        console.error(error);
        alert("Failed to add transaction. Is the server running?");
    }
}

function sendMessage() {
    const input = document.getElementById("chatInput");
    const message = input.value.trim().toLowerCase();
    const chatBox = document.getElementById("chatBox");

    if (!message) return;

    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
        if (t.transaction_type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    const balance = income - expense;
    let reply = "";

    if (message.includes("balance")) {
        reply = `Your current balance is ₹${balance}.`;
    } else if (message.includes("income")) {
        reply = `Your total income is ₹${income}.`;
    } else if (message.includes("expense")) {
        reply = `Your total expenses are ₹${expense}.`;
    } else if (message.includes("hello") || message.includes("hi")) {
        reply = "Hello! Ask me about your balance, income, or expenses.";
    } else {
        reply = "I can help with balance, income, or expenses. Try asking about one of those!";
    }

    const div = document.createElement("div");
    div.className = "bot-msg";
    div.textContent = reply;
    chatBox.appendChild(div);

    input.value = "";
}

loadTransactions();
