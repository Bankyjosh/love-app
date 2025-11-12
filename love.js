document.getElementById('calculateBtn').addEventListener('click', function() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    const resultDiv = document.getElementById('result');

    if (name1 === '' || name2 === '') {
        resultDiv.textContent = "Please enter both names.";
        return;
    }

    // Generate a random love score between 1 and 100
    const loveScore = Math.floor(Math.random() * 100) + 1;

    let message = `The love score between ${name1} and ${name2} is ${loveScore}%. `;

    if (loveScore > 70) {
        message += "It's a strong match!";
    } else if (loveScore > 40) {
        message += "There's potential for a good connection.";
    } else {
        message += "Keep exploring other options!";
    }

    resultDiv.textContent = message;
});