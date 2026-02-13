updateView();
function updateView() {
	document.getElementById("app").innerHTML = /*HTML*/ `
	<img class="cat" src="${getCatImage()}">

	<p>Hunger: ${catLife}</p>
	<p>Fun: ${fun}</p>
	<p>Cleanliness: ${cleanliness}</p>
	<br>

	<div class="catState">
	<button onclick="feed()">Feed</button>
	<button onclick="play()">Play</button>
	<button onclick="clean()">Clean</button>
	</div>

	<br>
	<p id="gameInfo">${gameInfo}</p>
	<button onclick="startGame()">Welcome! Start Game 🐈‍⬛</button>
	`;
}

function startGame() {
	catLifeInterval = setInterval(() => {
		catLife -= 3;
		fun -= 1;
		cleanliness -= 2;

		if (catLife <= 0) {
			gameOver();
		} else {
			updateView();
		}
	}, 5000);
}

function feed() {
	catLife += 10;
	gameInfo = "Meow! I’m hungry 😿";
	updateView();

	if (catLife < 0) {
		catLife = 0;
	}

	if (catLife > 100) {
		catLife = 100;
	}

	updateView();
}

function play() {
	fun += 10;
	catLife -= 5;
	cleanliness -= 5;
	gameInfo = "That was fun! 😻";
	updateView();

	if (fun < 0) {
		fun = 0;
	}

	if (fun > 100) {
		fun = 100;
	}
	updateView();
}

function clean() {
	cleanliness += 10;
	gameInfo = "Damn, I look gorgeous! 😻";
	updateView();

	if (cleanliness < 0) {
		cleanliness = 0;
	}

	if (cleanliness > 100) {
		cleanliness = 100;
	}
	updateView();
}

function getCatImage() {
	if (catLife < 50 || fun < 50 || cleanliness < 50) {
		return "./assets/cat/meow.gif";
	} else if (catLife < 0 || fun < 0 || cleanliness < 0) {
		return "./assets/cat/gone.gif";
	} else return "./assets/cat/idle.gif";
}

function restart() {
	gameInfo = "Game Over! 😿";
	updateView();
	return "./assets/cat/gone.gif";
}

function gameOver(restart) {
	gameInfo = "Game Over! 😿";
	clearInterval(catLifeInterval);
	document.getElementById("app").innerHTML = /*HTML*/ `
			<img class="cat" src="${getCatImage()}">
			<p id="gameInfo">${gameInfo}</p>
		`;
	return "./assets/cat/gone.gif";
}
updateView();
