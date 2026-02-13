'use strict'

// questions data
const questions = [
  // EASY

  {
    question: 'Which keyword declares a block-scoped variable?',
    options: ['var', 'let', 'const', 'static'],
    answer: 2,
    difficulty: 'easy',
  },
  {
    question: 'Which method selects a single DOM element?',
    options: [
      'getElementsByClassName()',
      'querySelector()',
      'querySelectorAll()',
      'getElementsByTagName()',
    ],
    answer: 1,
    difficulty: 'easy',
  },
  {
    question: 'Which operator compares value and type?',
    options: ['==', '=', '===', '!='],
    answer: 2,
    difficulty: 'easy',
  },
  {
    question: 'Which array method adds an item at the end?',
    options: ['push()', 'pop()', 'shift()', 'unshift()'],
    answer: 0,
    difficulty: 'easy',
  },
  {
    question: 'Which event fires when a button is clicked?',
    options: ['onhover', 'onclick', 'onpress', 'onfocus'],
    answer: 1,
    difficulty: 'easy',
  },
  {
    question: 'Which value represents absence of value?',
    options: ['0', 'false', 'NaN', 'undefined'],
    answer: 3,
    difficulty: 'easy',
  },
  {
    question: 'Which method converts JSON string to object?',
    options: ['JSON.stringify()', 'JSON.parse()', 'parseJSON()', 'toObject()'],
    answer: 1,
    difficulty: 'easy',
  },
  {
    question: 'Which function runs code repeatedly at intervals?',
    options: ['setTimeout()', 'setInterval()', 'delay()', 'wait()'],
    answer: 1,
    difficulty: 'easy',
  },
  {
    question: 'Which CSS property changes text color?',
    options: ['font-color', 'text-color', 'color', 'background'],
    answer: 2,
    difficulty: 'easy',
  },
  {
    question: 'Which CSS property controls inner spacing?',
    options: ['margin', 'padding', 'gap', 'border'],
    answer: 1,
    difficulty: 'easy',
  },
  {
    question: 'Which unit is relative to viewport width?',
    options: ['px', 'em', 'vw', '%'],
    answer: 2,
    difficulty: 'easy',
  },
  {
    question: 'Which display value removes element from layout?',
    options: [
      'visibility: hidden',
      'opacity: 0',
      'display: none',
      'z-index: -1',
    ],
    answer: 2,
    difficulty: 'easy',
  },
  {
    question: 'Which position value is relative to viewport?',
    options: ['relative', 'absolute', 'fixed', 'static'],
    answer: 2,
    difficulty: 'easy',
  },
  {
    question: 'Which tag creates a hyperlink?',
    options: ['<link>', '<a>', '<href>', '<url>'],
    answer: 1,
    difficulty: 'easy',
  },
  {
    question: 'Which keyword stops a loop?',
    options: ['stop', 'exit', 'break', 'continue'],
    answer: 2,
    difficulty: 'easy',
  },

  // HARD

  {
    question: 'What is the output?\nconsole.log([] + []);',
    options: ['0', '[]', 'undefined', '""'],
    answer: 3,
    difficulty: 'hard',
  },
  {
    question: "What is the output?\nconsole.log('5' - 2);",
    options: ['3', '52', 'NaN', 'error'],
    answer: 0,
    difficulty: 'hard',
  },
  {
    question: 'What is the output?\nconsole.log(typeof null);',
    options: ['null', 'object', 'undefined', 'number'],
    answer: 1,
    difficulty: 'hard',
  },
  {
    question: 'What is the output?\nconsole.log(0.1 + 0.2 === 0.3);',
    options: ['true', 'NaN', 'false', 'error'],
    answer: 2,
    difficulty: 'hard',
  },
  {
    question: 'What is the output?\nconsole.log(NaN === NaN);',
    options: ['true', 'false', 'undefined', 'error'],
    answer: 1,
    difficulty: 'hard',
  },
  {
    question:
      'What is the output?\nlet a = [1,2];\nlet b = a;\nb.push(3);\nconsole.log(a.length);',
    options: ['2', 'undefined', 'error', '3'],
    answer: 3,
    difficulty: 'hard',
  },
  {
    question: 'What is the output?\nconsole.log([] == false);',
    options: ['true', 'false', 'TypeError', 'undefined'],
    answer: 0,
    difficulty: 'hard',
  },
  {
    question: 'What is the output?\nconsole.log(typeof NaN);',
    options: ['NaN', 'undefined', 'object', 'number'],
    answer: 3,
    difficulty: 'hard',
  },
  {
    question: "What is the output?\nconsole.log(!!'0');",
    options: ['false', 'true', '0', 'error'],
    answer: 1,
    difficulty: 'hard',
  },
  {
    question: "What is the output?\nconsole.log([1] == '1');",
    options: ['true', 'false', 'TypeError', 'undefined'],
    answer: 0,
    difficulty: 'hard',
  },
].sort(() => Math.random() - 0.5)

// quotes
const quotes = [
  '"You need more hard work to reach your full potential."',
  '"Keep learning, you have a good score!"',
  '"Awesome! You are doing great, keep pushing forward!"',
]

// state
let SoundEnable = false
let currentIndex = 0
let totalTime = 0
let timeLeft = 0
let timerInterval = null
let answered = false
let userScore = 0

// selectors

const startSection = document.querySelector('.start')
const startBtn = startSection.querySelector('.start-btn')
const highScoreText = startSection.querySelector('.high-score-text')
const highScoreNumber = startSection.querySelector('.high-score-number')

const quizSection = document.querySelector('.quiz')
const musicIcon = quizSection.querySelector('.music-off-icon')
const bgMusic = quizSection.querySelector('.bg-music')
const correctSound = quizSection.querySelector('.correct-sound')
const wrongSound = quizSection.querySelector('.wrong-sound')

const questionBox = quizSection.querySelector('.question-box')
const questionNumber = questionBox.querySelector('.question-number')
const questionText = questionBox.querySelector('.question-text')
const optionContainer = quizSection.querySelector('.options-container')

const options = quizSection.querySelectorAll('.option')
const optionsText = quizSection.querySelectorAll('.option-text')
const optionsLabels = quizSection.querySelectorAll('.you-chose-label')
const nextBtnEl = quizSection.querySelector('.quiz-footer')
const nextBtn = quizSection.querySelector('.quiz-footer button')

const timerEl = questionBox.querySelector('.timer')
const timerText = questionBox.querySelector('.timer-text')

const resultSection = document.querySelector('.result')
const value = resultSection.querySelector('.value')
const score = resultSection.querySelector('.score p')
const quote = resultSection.querySelector('.retry p')
const retryBtn = resultSection.querySelector('.retry-btn')

// Page load

const savedState = JSON.parse(localStorage.getItem('quizState'))

if (savedState) {
  currentIndex = savedState.currentIndex
  userScore = savedState.userScore
  questions.length = 0
  questions.push(...savedState.questions)
}

const storedHigh = Number(localStorage.getItem('highScore')) || 0

if (storedHigh > 0) {
  highScoreNumber.textContent = storedHigh
  highScoreText.classList.remove('hidden')
}

// functions

function playSound(sound) {
  if (!SoundEnable) return
  sound.currentTime = 0
  sound.play()
}

function isWarningUpdateUI() {
  quizSection.classList.add('is-warning')
  timerEl.classList.add('is-warning')
  nextBtnEl.classList.add('is-warning')
}

function isDangerUpdateUI() {
  quizSection.classList.add('is-danger')
  timerEl.classList.add('is-danger')
  nextBtnEl.classList.add('is-danger')
}

function resetUI() {
  quizSection.classList.remove('is-warning')
  timerEl.classList.remove('is-warning')
  nextBtnEl.classList.remove('is-warning')
  quizSection.classList.remove('is-danger')
  timerEl.classList.remove('is-danger')
  nextBtnEl.classList.remove('is-danger')

  answered = false
  options.forEach((opt) => {
    opt.classList.remove('is-correct', 'is-wrong')
  })

  optionsLabels.forEach((lab) => {
    lab.classList.add('hidden')
  })
}

function updateQuote(percentage) {
  if (percentage < 50) {
    quote.textContent = quotes[0]
  } else if (percentage < 75) {
    quote.textContent = quotes[1]
  } else {
    quote.textContent = quotes[2]
  }
}

function resultSectionUpdateUI() {
  const percentage = (userScore / questions.length) * 100
  score.textContent = `${userScore}/${questions.length}`
  updateQuote(percentage)
  // Update width in next frame to trigger animation
  requestAnimationFrame(() => {
    value.style.width = percentage + '%'
  })
}

function loadQuestion() {
  resetUI()
  // update question number
  questionNumber.textContent =
    String(currentIndex + 1).padStart(2, '0') + '/' + questions.length
  // update question
  questionText.textContent = questions[currentIndex].question
  // update options
  optionsText.forEach((optionText, index) => {
    optionText.textContent = questions[currentIndex].options[index]
  })
  // disable next button
  nextBtn.disabled = true
}

function getTime(difficulty) {
  return difficulty === 'hard' ? 60 : 30
}

function handleTimeUp() {
  resetUI()

  currentIndex++
  saveState()

  if (currentIndex < questions.length) {
    loadQuestion()
    startTimer()
  } else {
    const storedHigh = Number(localStorage.getItem('highScore')) || 0

    if (userScore > storedHigh) {
      localStorage.setItem('highScore', userScore)
    }

    highScoreNumber.textContent = Number(localStorage.getItem('highScore'))

    highScoreText.classList.remove('hidden')

    localStorage.removeItem('quizState')

    quizSection.classList.add('hidden')
    resultSection.classList.remove('hidden')
    bgMusic.pause()
    resultSectionUpdateUI()
  }
}

function startTimer() {
  // clear previous timer
  clearInterval(timerInterval)
  // find time for the question
  totalTime = getTime(questions[currentIndex].difficulty)
  timeLeft = totalTime
  timerText.textContent = `00:${String(timeLeft).padStart(2, '0')}`

  // set timeinterval
  timerInterval = setInterval(() => {
    // update time left continuously
    timeLeft--
    if (timeLeft <= totalTime / 6) {
      isDangerUpdateUI()
    } else if (timeLeft <= totalTime / 2) {
      isWarningUpdateUI()
    }

    timerText.textContent = `00:${String(timeLeft).padStart(2, '0')}`

    // time left is 0
    if (timeLeft === 0) {
      clearInterval(timerInterval)
      handleTimeUp()
    }
  }, 1000)
}

function saveState() {
  const quizState = {
    currentIndex,
    userScore,
    questions,
  }
  localStorage.setItem('quizState', JSON.stringify(quizState))
}

// events

startBtn.addEventListener('click', () => {
  startSection.classList.add('hidden')
  quizSection.classList.remove('hidden')

  const saved = JSON.parse(localStorage.getItem('quizState'))

  if (!saved) {
    currentIndex = 0
    questions.sort(() => Math.random() - 0.5)
  }

  loadQuestion()
  startTimer()
})

nextBtn.addEventListener('click', () => {
  clearInterval(timerInterval)

  currentIndex++
  saveState()

  if (currentIndex < questions.length) {
    loadQuestion()
    startTimer()
  } else {
    const storedHigh = Number(localStorage.getItem('highScore')) || 0

    if (userScore > storedHigh) {
      localStorage.setItem('highScore', userScore)
    }

    // Update start section UI here
    highScoreNumber.textContent = Number(localStorage.getItem('highScore'))

    highScoreText.classList.remove('hidden')

    localStorage.removeItem('quizState')
    quizSection.classList.add('hidden')
    resultSection.classList.remove('hidden')
    bgMusic.pause()
    resultSectionUpdateUI()
  }
})

musicIcon.addEventListener('click', () => {
  SoundEnable = !SoundEnable
  if (SoundEnable) {
    musicIcon.src = 'assets/images/music-on-icon.svg'
    bgMusic.currentTime = 0
    bgMusic.volume = 0.1
    bgMusic.play()
  } else {
    musicIcon.src = 'assets/images/music-off-icon.svg'
    bgMusic.pause()
  }
})

optionContainer.addEventListener('click', (e) => {
  // if user already answered and clicks on options
  if (answered) return

  // Get the nearest parent element (or itself) that has the class "option"
  const clickedOption = e.target.closest('.option')
  if (!clickedOption) return // If user click on gap between the options

  answered = true // Valid click
  nextBtn.disabled = false
  clearInterval(timerInterval)

  const selectedIndex = [...options].indexOf(clickedOption)
  const correctIndex = questions[currentIndex].answer

  if (selectedIndex === correctIndex) {
    userScore++
    saveState()
    clickedOption.classList.add('is-correct')
    playSound(correctSound)
  } else {
    saveState()
    clickedOption.classList.add('is-wrong')
    const label = clickedOption.querySelector('.you-chose-label')
    label.classList.remove('hidden')
    const correctOption = options[correctIndex]
    correctOption.classList.add('is-correct')
    playSound(wrongSound)
  }
})

retryBtn.addEventListener('click', () => {
  userScore = 0
  currentIndex = 0

  questions.sort(() => Math.random() - 0.5)

  resultSection.classList.add('hidden')
  quizSection.classList.remove('hidden')

  loadQuestion()
  startTimer()
})
