const classData = {
	'10-A': [
		'A`zamova Suyima',
		'Abdurayimova Zebuzar',
		'Amonov Azizbek',
		'Fayziyeva Muxlisa',
		'Haydarqulova Bahora',
		"Jo'raqulova Marjona",
		'Murtazoev Abdusamad',
		'Muxtorova Pokiza',
		'Normurodov Farrux',
		'Normurodova Basanda',
		'Qodirov Saloxiddin',
		'Qodirova Farzona',
		'Ravshanova Zulxumor',
		'Ro`ziboeva Ruxsora',
		'Umidullaeva Rayhona',
		'Xudoyqulov Shahobididn',
	],
	'10-B': [
		'Abdukarimov Otabek',
		'Abdukarimova Farzona',
		'Amonova Fotima',
		'Amonova Zuxra',
		'Amonqulova Ruxshona',
		'Bo`ronova Mehrangiz',
		'Egamberdiyev Samandar',
		'Fayziyeva Gulnora',
		'Fayzullayev Ibrohim',
		'Jumaqulova Farzona',
		'Ravshanova lola',
		'Tag`oymurodova Nilufar',
		'Xaydarov O`tkirbek',
		'Xursandov Kamol',
		'Xursanov Asliddin',
		'Yodgorov Qurbonmurod',
		'Choriyeva Charos',
	],
}

const questionBank = [
	{
		prompt: 'Elektron jadval nima uchun ishlatiladi?',
		answer: "Elektron jadval ma'lumotlarni hisoblaydi",
	},
	{
		prompt: 'Excelda ustunlar qanday belgilanadi?',
		answer: 'Ustunlar lotin harflari bilan belgilanadi',
	},
	{
		prompt: 'Excelda qatorlar qanday belgilanadi?',
		answer: 'Qatorlar arab raqamlari bilan belgilanadi',
	},
	{
		prompt: 'Elektron jadval xavfsizligi nimani anglatadi?',
		answer: "Jadval ma'lumotlarini himoya qilishni bildiradi",
	},
	{
		prompt: 'Panelni interfeysga mahkamlash nima beradi?',
		answer: 'Ishlash jarayonini ancha qulaylashtiradi',
	},
	{
		prompt: 'Elektron jadvalni formatlash nima qiladi?',
		answer: "Kataklarning tashqi ko'rinishini o'zgartiradi",
	},
	{
		prompt: 'Shartli formatlash nima qiladi?',
		answer: "Shartga qarab katak rangini o'zgartiradi",
	},
	{
		prompt: 'Excel formulasi qaysi belgi bilan boshlanadi?',
		answer: 'Excel formulasi tenglik belgisi bilan boshlanadi',
	},
	{
		prompt: 'Absolyut murojaat qanday yoziladi?',
		answer: 'Absolyut murojaat dollar belgisi bilan yoziladi',
	},
	{
		prompt: 'Nisbiy murojaat nima degani?',
		answer: "Katak manzili formulada o'zgarib turadi",
	},
	{
		prompt: 'Nomlangan diapazon nima beradi?',
		answer: 'Kataklar guruhiga maxsus nom beradi',
	},
	{
		prompt: 'Yaxlitlash funksiyasi nima qiladi?',
		answer: 'Son qiymatini yaqin songa yaxlitlaydi',
	},
	{
		prompt: 'Sana funksiyalari nima qiladi?',
		answer: "Sana bilan bog'liq hisoblashlarni bajaradi",
	},
	{
		prompt: 'Qidirish funksiyalari nima qiladi?',
		answer: "Jadvaldan kerakli ma'lumotni topadi",
	},
	{
		prompt: 'INDEX funksiyasi nima qiladi?',
		answer: "Ko'rsatilgan katak qiymatini qaytaradi",
	},
	{
		prompt: 'MATCH funksiyasi nima qiladi?',
		answer: "Qiymat joylashgan o'rinni aniqlaydi",
	},
	{
		prompt: 'Filtrlash nima uchun kerak?',
		answer: "Kerakli ma'lumotlarni tez ajratadi",
	},
	{
		prompt: 'Diagramma nima uchun ishlatiladi?',
		answer: "Ma'lumotlarni grafik ko'rinishda ko'rsatadi",
	},
]

const state = {
	selectedClass: null,
	studentQueue: [],
	currentPair: [],
	pairIndex: 0,
	totalPairs: 0,
	results: [],
	usedQuestionIndexes: [],
	activePlayerIndex: null,
	runningTimer: null,
	startedAt: 0,
	currentQuestionIndexes: [null, null],
	currentWordOrders: [[], []],
	draggingWord: null,
}

const elements = {
	classGrid: document.getElementById('class-grid'),
	landingScreen: document.getElementById('landing-screen'),
	appScreen: document.getElementById('app-screen'),
	classPageTitle: document.getElementById('class-page-title'),
	selectedClassLabel: document.getElementById('selected-class-label'),
	pairCounter: document.getElementById('pair-counter'),
	remainingCount: document.getElementById('remaining-count'),
	finishedCount: document.getElementById('finished-count'),
	bestTime: document.getElementById('best-time'),
	statusText: document.getElementById('status-text'),
	scoreboardPanel: document.getElementById('scoreboard-panel'),
	scoreboardBody: document.getElementById('scoreboard-body'),
	nextPairBtn: document.getElementById('next-pair-btn'),
	restartBtn: document.getElementById('restart-btn'),
	backBtn: document.getElementById('back-btn'),
}

const playerElements = [0, 1].map(index => ({
	card: document.querySelector(`[data-player-slot="${index}"]`),
	name: document.getElementById(`player-${index}-name`),
	question: document.getElementById(`player-${index}-question`),
	scramble: document.getElementById(`player-${index}-scramble`),
	answer: document.getElementById(`player-${index}-answer`),
	timer: document.getElementById(`player-${index}-timer`),
	startButton: document.getElementById(`player-${index}-start`),
	result: document.getElementById(`player-${index}-result`),
}))

function shuffleArray(items) {
	const copy = [...items]
	for (let index = copy.length - 1; index > 0; index -= 1) {
		const swapIndex = Math.floor(Math.random() * (index + 1))
		;[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]]
	}
	return copy
}

function formatTime(milliseconds) {
	const minutes = Math.floor(milliseconds / 60000)
	const seconds = Math.floor((milliseconds % 60000) / 1000)
	const ms = milliseconds % 1000
	return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(3, '0')}`
}

function scrambleAnswer(answer) {
	const words = answer.split(' ')
	if (words.length < 2) {
		return words
	}

	let scrambled = shuffleArray(words)
	let attempts = 0

	while (scrambled.join(' ') === answer && attempts < 8) {
		scrambled = shuffleArray(words)
		attempts += 1
	}

	return scrambled
}

function getNextQuestionIndex() {
	if (state.usedQuestionIndexes.length === questionBank.length) {
		state.usedQuestionIndexes = []
	}

	const availableIndexes = questionBank
		.map((_, index) => index)
		.filter(index => !state.usedQuestionIndexes.includes(index))
	const nextIndex =
		availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
	state.usedQuestionIndexes.push(nextIndex)
	return nextIndex
}

function renderClassOptions() {
	elements.classGrid.innerHTML = ''

	Object.entries(classData).forEach(([className, students]) => {
		const button = document.createElement('button')
		button.type = 'button'
		button.className = 'class-option'
		button.innerHTML = `
      <strong>${className}</strong>
      <span>${students.length} ta o'quvchi</span>
    `
		button.addEventListener('click', () => startClass(className))
		elements.classGrid.appendChild(button)
	})
}

function resetPlayerCard(index, options = {}) {
	const player = playerElements[index]
	player.name.textContent = options.name || 'Kutilyapti'
	player.question.textContent =
		options.question ||
		(index === 0
			? "Sinf tanlangandan keyin savol shu yerda ko'rinadi."
			: "1-o'quvchi tugatgach savol chiqadi.")
	player.scramble.innerHTML = ''
	player.answer.innerHTML = ''
	player.timer.textContent = '00:00.000'
	player.result.textContent = options.result || 'Natija kutilmoqda.'
	player.startButton.disabled = options.startDisabled ?? true
	player.card.classList.remove('active')
	state.currentWordOrders[index] = []
}

function resetBoardState() {
	stopTimer()
	state.currentPair = []
	state.activePlayerIndex = null
	state.currentQuestionIndexes = [null, null]
	resetPlayerCard(0)
	resetPlayerCard(1)
	elements.nextPairBtn.disabled = true
}

async function startClass(className) {
	state.selectedClass = className
	state.studentQueue = shuffleArray(classData[className])
	state.totalPairs = Math.ceil(state.studentQueue.length / 2)
	state.pairIndex = 0
	state.results = []
	state.usedQuestionIndexes = []
	elements.restartBtn.disabled = false
	elements.scoreboardPanel.classList.add('hidden')
	elements.landingScreen.classList.add('hidden')
	elements.appScreen.classList.remove('hidden')
	document.body.classList.add('app-active')
	elements.classPageTitle.textContent = `${className} sinfi bellashuvi`
	await enterFullscreen()
	updateClassSelectionUI()
	resetBoardState()
	assignNextPair()
	renderScoreboard()
	updateStatus()
}

function updateClassSelectionUI() {
	elements.selectedClassLabel.textContent = state.selectedClass || 'Tanlanmagan'
	Array.from(elements.classGrid.children).forEach(button => {
		const isActive =
			button.querySelector('strong')?.textContent === state.selectedClass
		button.classList.toggle('active', isActive)
	})
}

function assignNextPair() {
	stopTimer()
	elements.nextPairBtn.disabled = true

	if (!state.studentQueue.length) {
		state.currentPair = []
		state.pairCounter.textContent = `${state.pairIndex} / ${state.totalPairs}`
		resetPlayerCard(0, {
			question: 'Barcha juftliklar yakunlandi.',
			result: 'Scoreboard tayyor.',
		})
		resetPlayerCard(1, {
			question: 'Barcha juftliklar yakunlandi.',
			result: 'Scoreboard tayyor.',
		})
		elements.statusText.textContent =
			'Bellashuv tugadi. Natijalar scoreboardda saralandi.'
		updateStatus()
		return
	}

	const firstStudent = state.studentQueue.shift()
	const secondStudent = state.studentQueue.shift() || null
	state.currentPair = [firstStudent, secondStudent].filter(Boolean)
	state.pairIndex += 1
	state.currentQuestionIndexes = [null, null]

	resetPlayerCard(0, {
		name: firstStudent,
		question: 'Boshlash tugmasini bosing.',
		result: 'Tayyor. Boshlash tugmasini bosing.',
	})

	if (secondStudent) {
		resetPlayerCard(1, {
			name: secondStudent,
			question: "1-o'quvchi tugagach savol chiqadi.",
			result: 'Navbat kutilyapti.',
		})
	} else {
		resetPlayerCard(1, {
			name: 'Yakuniy holat',
			question: "Bu bosqichda faqat bitta o'quvchi qatnashadi.",
			result: "Ikkinchi o'quvchi mavjud emas.",
		})
	}

	playerElements[0].startButton.disabled = false
	playerElements[1].startButton.disabled = true
	elements.pairCounter.textContent = `${state.pairIndex} / ${state.totalPairs}`
	elements.statusText.textContent = `${firstStudent} va ${secondStudent || "juftsiz o'quvchi"} uchun juftlik tayyor.`
	updateStatus()
}

function startPlayerTurn(index) {
	if (!state.currentPair[index]) {
		return
	}

	stopTimer()
	state.activePlayerIndex = index
	const questionIndex = getNextQuestionIndex()
	state.currentQuestionIndexes[index] = questionIndex
	const currentQuestion = questionBank[questionIndex]
	const player = playerElements[index]

	player.question.textContent = currentQuestion.prompt
	state.currentWordOrders[index] = scrambleAnswer(currentQuestion.answer)
	renderWordBanks(index)
	player.result.textContent = 'Vaqt ishlayapti...'
	player.startButton.disabled = true
	player.card.classList.add('active')
	state.startedAt = performance.now()
	state.runningTimer = window.setInterval(() => {
		const elapsed = Math.floor(performance.now() - state.startedAt)
		player.timer.textContent = formatTime(elapsed)
	}, 16)

	elements.statusText.textContent = `${state.currentPair[index]} javobni yig'moqda.`
}

function renderWordBanks(index) {
	const player = playerElements[index]
	const words = state.currentWordOrders[index]
	player.scramble.innerHTML = ''
	player.answer.innerHTML = ''

	words.forEach((word, wordIndex) => {
		const chip = document.createElement('button')
		chip.type = 'button'
		chip.className = 'word-chip'
		chip.textContent = word
		chip.draggable = state.activePlayerIndex === index
		chip.dataset.playerIndex = String(index)
		chip.dataset.wordIndex = String(wordIndex)
		attachWordDragEvents(chip)
		player.answer.appendChild(chip)
	})

	if (!words.length) {
		player.answer.innerHTML =
			'<span class="player-result">So\'zlar shu yerda chiqadi.</span>'
	}

	attachBankDragEvents(player.answer, index)
	checkForSolvedAnswer(index)
}

function attachWordDragEvents(chip) {
	chip.addEventListener('dragstart', event => {
		const playerIndex = Number(chip.dataset.playerIndex)
		if (state.activePlayerIndex !== playerIndex) {
			event.preventDefault()
			return
		}

		state.draggingWord = {
			playerIndex,
			wordIndex: Number(chip.dataset.wordIndex),
		}
		chip.classList.add('dragging')
		event.dataTransfer.effectAllowed = 'move'
		event.dataTransfer.setData('text/plain', chip.textContent || '')
	})

	chip.addEventListener('dragend', () => {
		chip.classList.remove('dragging')
		state.draggingWord = null
	})
}

function attachBankDragEvents(container, playerIndex) {
	container.ondragover = event => {
		if (state.activePlayerIndex !== playerIndex) {
			return
		}
		event.preventDefault()
	}

	container.ondrop = event => {
		if (!state.draggingWord || state.draggingWord.playerIndex !== playerIndex) {
			return
		}

		event.preventDefault()
		const dragIndex = state.draggingWord.wordIndex
		const targetChip = event.target.closest('.word-chip')
		const currentOrder = [...state.currentWordOrders[playerIndex]]
		const [movedWord] = currentOrder.splice(dragIndex, 1)

		if (!targetChip) {
			currentOrder.push(movedWord)
		} else {
			const rawTargetIndex = Number(targetChip.dataset.wordIndex)
			const targetIndex =
				dragIndex < rawTargetIndex ? rawTargetIndex - 1 : rawTargetIndex
			currentOrder.splice(targetIndex, 0, movedWord)
		}

		state.currentWordOrders[playerIndex] = currentOrder
		renderWordBanks(playerIndex)
	}
}

function checkForSolvedAnswer(index) {
	if (state.activePlayerIndex !== index) {
		return
	}

	const questionIndex = state.currentQuestionIndexes[index]
	if (questionIndex === null) {
		return
	}

	const expected = questionBank[questionIndex].answer
	const current = state.currentWordOrders[index].join(' ').trim()
	if (current === expected) {
		Array.from(playerElements[index].answer.children).forEach(chip => {
			chip.classList.add('locked')
			chip.draggable = false
		})
		completePlayerTurn(index)
	}
}

function stopTimer() {
	if (state.runningTimer) {
		window.clearInterval(state.runningTimer)
		state.runningTimer = null
	}
}

function completePlayerTurn(index) {
	const player = playerElements[index]
	const questionIndex = state.currentQuestionIndexes[index]
	const question = questionBank[questionIndex]
	const elapsed = Math.floor(performance.now() - state.startedAt)
	stopTimer()

	player.timer.textContent = formatTime(elapsed)
	player.card.classList.remove('active')
	player.result.textContent = `Yakunlandi: ${formatTime(elapsed)}`

	state.results.push({
		student: state.currentPair[index],
		className: state.selectedClass,
		time: elapsed,
		question: question.prompt,
	})

	state.activePlayerIndex = null
	renderScoreboard()
	updateStatus()

	if (index === 0 && state.currentPair[1]) {
		playerElements[1].startButton.disabled = false
		playerElements[1].question.textContent = 'Boshlash tugmasini bosing.'
		playerElements[1].result.textContent = 'Navbat sizda.'
		elements.statusText.textContent = `${state.currentPair[0]} yakunladi. Endi ${state.currentPair[1]} navbatda.`
		return
	}

	elements.nextPairBtn.disabled = state.studentQueue.length === 0

	if (state.studentQueue.length === 0) {
		elements.scoreboardPanel.classList.remove('hidden')
		elements.statusText.textContent =
			'Oxirgi juftlik ham yakunlandi. Scoreboard tayyor.'
		return
	}

	elements.statusText.textContent =
		'Juftlik yakunlandi. Keyingi juftlikni boshlashingiz mumkin.'
	elements.nextPairBtn.disabled = false
}

function renderScoreboard() {
	const sortedResults = [...state.results].sort(
		(left, right) => left.time - right.time,
	)
	if (!sortedResults.length) {
		elements.scoreboardBody.innerHTML =
			'<tr><td colspan="5" class="empty-row">Natijalar hozircha yo\'q.</td></tr>'
		elements.bestTime.textContent = '--'
		return
	}

	elements.bestTime.textContent = formatTime(sortedResults[0].time)
	elements.scoreboardBody.innerHTML = sortedResults
		.map(
			(entry, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${entry.student}</td>
        <td>${entry.className}</td>
        <td>${formatTime(entry.time)}</td>
        <td>${entry.question}</td>
      </tr>
    `,
		)
		.join('')
}

function updateStatus() {
	elements.remainingCount.textContent = String(state.studentQueue.length)
	elements.finishedCount.textContent = String(state.results.length)
}

function returnToLanding() {
	stopTimer()
	state.selectedClass = null
	state.studentQueue = []
	state.currentPair = []
	state.pairIndex = 0
	state.totalPairs = 0
	state.results = []
	state.usedQuestionIndexes = []
	state.activePlayerIndex = null
	state.currentQuestionIndexes = [null, null]
	state.currentWordOrders = [[], []]
	elements.appScreen.classList.add('hidden')
	elements.landingScreen.classList.remove('hidden')
	elements.scoreboardPanel.classList.add('hidden')
	document.body.classList.remove('app-active')
	updateClassSelectionUI()
	resetBoardState()
	renderScoreboard()
	updateStatus()
	elements.statusText.textContent = 'Boshlash uchun sinf tanlang.'
	if (document.fullscreenElement) {
		document.exitFullscreen().catch(() => {})
	}
}

async function enterFullscreen() {
	const target = elements.appScreen
	if (!target.requestFullscreen || document.fullscreenElement) {
		return
	}
	try {
		await target.requestFullscreen()
	} catch (error) {
		// Ba'zi brauzerlar fullscreenni bloklashi mumkin.
	}
}

playerElements.forEach((player, index) => {
	player.startButton.addEventListener('click', () => startPlayerTurn(index))
})

elements.nextPairBtn.addEventListener('click', assignNextPair)
elements.restartBtn.addEventListener('click', () => {
	if (!state.selectedClass) {
		return
	}
	startClass(state.selectedClass)
})
elements.backBtn.addEventListener('click', returnToLanding)

renderClassOptions()
updateClassSelectionUI()
renderScoreboard()
updateStatus()
