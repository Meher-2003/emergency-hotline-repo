let hearts = 0;
let coins = 100;
let copies = 2;

const heartCount = document.getElementById('heart-count');
const coinCount = document.getElementById('coin-count');
const copyCount = document.getElementById('copy-count');
const historyList = document.getElementById('history-list');

// Heart button listeners
document.querySelectorAll('.heart-button').forEach(button => {
    button.addEventListener('click', () => {
        hearts++;
        heartCount.innerText = hearts;
    });
});

// Copy button listeners
document.querySelectorAll('.copy-button').forEach(button => {
    const card = button.closest('.bg-white');
    const number = card.querySelector('h1.text-2xl').innerText;
    button.addEventListener('click', () => {
        navigator.clipboard.writeText(number).then(() => {
            copies++;
            copyCount.innerText = copies;
            alert(`Copied ${number} to clipboard!`);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert("Failed to copy number!");
        });
    });
});

// Call button listeners
document.querySelectorAll('.call-button').forEach(button => {
    const card = button.closest('.bg-white');
    const number = card.querySelector('h1.text-2xl').innerText;
    const serviceName = card.querySelector('h1.text-xl').innerText;
    button.addEventListener('click', () => {
        if (coins < 20) {
            alert("Not enough coins to make this call!");
            return;
        }
        coins -= 20;
        coinCount.innerText = coins;
        alert(`Calling ${serviceName} – ${number}`);
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        const p = document.createElement('p');
        p.innerHTML = `<strong class="text-lg">${serviceName}</strong><br><div class="flex justify-between"><span>
        ${number}</span><span>${timeStr}</span></div>`;
        historyList.appendChild(p);
    });
});

// Clear history button listener
document.querySelector('.clear-history-button').addEventListener('click', () => {
    historyList.innerHTML = '';
});