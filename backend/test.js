
const http = require('http');

const data = JSON.stringify({
    description: 'Monthly Salary',
    amount: 15000,
    type: 'income',
    category: 'Salary',
    date: '2026-12-14'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/transactions',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
};

const req = http.request(options, (res) => {
    let response = '';

    res.on('data', chunk => response += chunk);

    res.on('end', () => {
        console.log('Response:', response);
    });
});

req.on('error', err => console.log(err.message));

req.write(data);
req.end();
