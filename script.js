const API_URL = 'http://localhost:5000/transactions';

const form = document.getElementById('transactionForm');
const transactionList = document.getElementById('transactionList');

async function loadTransactions() {
    try {
        const response = await fetch(API_URL);
        const transactions = await response.json();

        transactionList.textContent = '';

        let totalIncome = 0;
        let totalExpense = 0;

        transactions.forEach(transaction => {
            const amount = Number(transaction.amount);

            if (transaction.type === 'income') {
                totalIncome += amount;
            } else {
                totalExpense += amount;
            }

            const row = document.createElement('tr');

            [
                transaction.description,
                `₹${amount.toFixed(2)}`,
                transaction.type,
                transaction.category,
                new Date(transaction.date).toLocaleDateString('en-IN')
            ].forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            transactionList.appendChild(row);
        });

        document.getElementById('income').textContent =
            `₹${totalIncome.toFixed(2)}`;

        document.getElementById('expense').textContent =
            `₹${totalExpense.toFixed(2)}`;

        document.getElementById('balance').textContent =
            `₹${(totalIncome - totalExpense).toFixed(2)}`;

    } catch (error) {
        alert('Unable to connect to the backend. Please check the server.');
    }
}

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const transaction = {
        description: document.getElementById('description').value,
        amount: Number(document.getElementById('amount').value),
        type: document.getElementById('type').value,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transaction)
        });

        if (!response.ok) {
            throw new Error('Failed to add transaction');
        }

        alert('Transaction added successfully!');

        form.reset();
        loadTransactions();

    } catch (error) {
        alert('Error adding transaction. Please try again.');
    }
});

loadTransactions();