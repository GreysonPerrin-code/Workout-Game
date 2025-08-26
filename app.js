// Get buttons
const miniHoopBtn = document.getElementById('mini-hoop-btn');
const plankBtn = document.getElementById('plank-challenge-btn');
const gameContainer = document.getElementById('game-container');

// Mini Hoop Game
miniHoopBtn.addEventListener('click', () => {
    gameContainer.innerHTML = `
    <div class="game-screen">
      <h2>🏀 Mini Hoop</h2>
      <p>Score: <span id="score">0</span></p>
      <div class="buttons">
        <button class="shot-btn" data-points="2">Layup</button>
        <button class="shot-btn" data-points="2">Midrange</button>
        <button class="shot-btn" data-points="3">Three</button>
      </div>
      <button id="back-btn">⬅ Back to Menu</button>
      <p id="message"></p>
    </div>
  `;
  

  const scoreEl = document.getElementById('score');
  const messageEl = document.getElementById('message');
  const shotBtns = document.querySelectorAll('.shot-btn');

  let score = 0;

  let streak = 0; // track consecutive makes

  let xp = 0; // NEW: track total XP
  
  shotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const points = parseInt(btn.dataset.points);
      const made = Math.random() < 0.6; // 60% chance
  
      if (made) {
        streak += 1; // increase streak
        const bonus = streak - 1; // bonus points for streak
        const shotXp = points + streak; // XP gained = points + streak bonus
        xp += shotXp; 
        score += points + bonus;
        scoreEl.textContent = score;
  
        // Show ON FIRE message if streak is 3 or more
        if (streak >= 3) {
          messageEl.textContent = `🔥 ON FIRE! +${points} points +${bonus} bonus | Streak: ${streak} | XP: ${xp} 🔥`;
        } else {
          messageEl.textContent = `You made it! +${points} points${bonus > 0 ? ` +${bonus} bonus` : ''} Streak: ${streak} | XP: ${xp}`;
        }
  
      } else {
        streak = 0; // reset streak
        messageEl.textContent = `Missed! 😬 Do 5 push-ups! Streak reset.`;
      }
    });
  });
  


  
  document.getElementById('back-btn').addEventListener('click', showMenu);
});

// Plank Challenge placeholder
plankBtn.addEventListener('click', () => {
    gameContainer.innerHTML = `
      <div class="game-screen">
        <h2>💪 Plank Challenge</h2>
        <p>Hold your plank! Time: <span id="plank-timer">10</span>s</p>
        <button id="start-plank-btn">Start Plank</button>
        <button id="back-btn">⬅ Back to Menu</button>
        <p id="message"></p>
      </div>
    `;
  
    const timerEl = document.getElementById('plank-timer');
    const messageEl = document.getElementById('message');
    const startBtn = document.getElementById('start-plank-btn');
    let interval;
  
    startBtn.addEventListener('click', () => {
      let timeLeft = 10; // seconds
      timerEl.textContent = timeLeft;
      messageEl.textContent = "Go! Hold it!";
  
      interval = setInterval(() => {
        timeLeft -= 1;
        timerEl.textContent = timeLeft;
  
        if (timeLeft <= 0) {
          clearInterval(interval);
          messageEl.textContent = "✅ Great job! +10 XP!";
        }
      }, 1000);
    });
  
    document.getElementById('back-btn').addEventListener('click', () => {
      clearInterval(interval);
      showMenu();
    });
  });
  

// Function to show main menu
function showMenu() {
    gameContainer.innerHTML = `
      <div id="game-container" class="menu">
        <h1>Workout Games</h1>
        <p class="subtitle">Choose your challenge</p>
        <div class="buttons">
          <button id="mini-hoop-btn">🏀 Mini Hoop</button>
          <button id="plank-challenge-btn">💪 Plank Challenge</button>
        </div>
      </div>
    `;
  
    // Re-add event listeners for new buttons
    document.getElementById('mini-hoop-btn').addEventListener('click', () => {
      miniHoopBtn.click();
    });
    document.getElementById('plank-challenge-btn').addEventListener('click', () => {
      plankBtn.click();
    });
  }
  
