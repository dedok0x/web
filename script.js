const grossInput = document.getElementById('gross')
const unionCheck = document.getElementById('union')
const tax13El = document.getElementById('tax13')
const unionTaxEl = document.getElementById('unionTax')
const netEl = document.getElementById('net')
const resetBtn = document.getElementById('reset')
const saveBtn = document.getElementById('save')
const historyList = document.getElementById('history')

const KEY = 'salaryHistory'

let history = JSON.parse(localStorage.getItem(KEY)) || []
renderHistory()

function format(n) {
	return Number(n).toFixed(2).replace('.', ',')
}

function calculate() {
	let gross = Number(grossInput.value) || 0
	if (gross < 0) gross = 0

	const tax13 = gross * 0.13
	const unionTax = unionCheck.checked ? gross * 0.01 : 0
	const net = gross - tax13 - unionTax

	tax13El.textContent = format(tax13)
	unionTaxEl.textContent = unionCheck.checked ? format(unionTax) : '—'
	netEl.textContent = format(net)
}

function saveCalculation() {
	const gross = Number(grossInput.value) || 0
	if (gross <= 0) return // не сохраняем пустые/нулевые

	const entry = {
		date: new Date().toLocaleString('ru-RU'),
		gross: gross,
		tax13: gross * 0.13,
		union: unionCheck.checked ? gross * 0.01 : null,
		net: gross - gross * 0.13 - (unionCheck.checked ? gross * 0.01 : 0),
	}

	history.unshift(entry) // добавляем в начало
	localStorage.setItem(KEY, JSON.stringify(history))
	renderHistory()
}

function renderHistory() {
	historyList.innerHTML = ''
	history.forEach(item => {
		const li = document.createElement('li')
		li.innerHTML = `
      <time>${item.date}</time><br>
      Грязными: <strong>${format(item.gross)} ₽</strong><br>
      НДФЛ 13%: <strong>${format(item.tax13)} ₽</strong><br>
      Профсоюз: <strong>${
				item.union ? format(item.union) + ' ₽' : '—'
			}</strong><br>
      Чистыми:  <strong>${format(item.net)} ₽</strong>
    `
		historyList.appendChild(li)
	})
}

// ─── События ────────────────────────────────────────
grossInput.addEventListener('input', calculate)
unionCheck.addEventListener('change', calculate)

resetBtn.addEventListener('click', () => {
	grossInput.value = ''
	unionCheck.checked = false
	calculate()
})

saveBtn.addEventListener('click', saveCalculation)

// первый расчёт (если были сохранённые данные)
calculate()
