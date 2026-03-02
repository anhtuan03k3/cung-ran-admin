function loadMatches() {
    const matches = JSON.parse(localStorage.getItem('matches') || '[]');
    const container = document.getElementById('matchList');
    container.innerHTML = '';
    matches.forEach(m => {
        container.innerHTML += `
        <div class="card">
            <h3>${m.date}</h3>
            <p>FC Cứng Rắn vs ${m.opponent}</p>
            <p>${m.location}</p>
            <p>Tỉ số: ${m.score}</p>
        </div>`;
    });
}

function addMatch() {
    const date = document.getElementById('date').value;
    const opponent = document.getElementById('opponent').value;
    const location = document.getElementById('location').value;
    const score = document.getElementById('score').value;

    const matches = JSON.parse(localStorage.getItem('matches') || '[]');
    matches.push({ date, opponent, location, score });
    localStorage.setItem('matches', JSON.stringify(matches));

    loadMatches();
}

window.onload = loadMatches;
