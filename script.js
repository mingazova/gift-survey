// ===== НАСТРОЙКА =====
// Твой endpoint Formspree
const FORMSPREE_URL = 'https://formspree.io/f/mgayovon';
// =====================

const questions = [
  { q: 'Чем ты занимаешься в свободный вечер?', a: [
    'Играю в игры на ПК или консоли',
    'Тренируюсь в зале или на улице',
    'Смотрю фильмы или сериалы дома',
    'Встречаюсь с друзьями вне дома',
    'Занимаюсь хобби (музыка, рисование, код)'
  ]},
  { q: 'Какой подарок тебе приятнее получить?', a: [
    'Что-то нужное для дома или работы',
    'Впечатление — поездка, концерт, квест',
    'Красивую вещь — одежду или аксессуар',
    'Технику или гаджет',
    'Что-то для хобби или увлечения'
  ]},
  { q: 'Какой у тебя стиль в одежде?', a: [
    'Спортивный — кроссовки, худи, джоггеры',
    'Кэжуал — джинсы, футболки, рубашки',
    'Строгий — костюмы, классика',
    'Уличный — оверсайз, кеды, аксессуары',
    'Не заморачиваюсь — что удобно, то и ношу'
  ]},
  { q: 'Что из техники тебе было бы интересно?', a: [
    'Наушники или колонка',
    'Умные часы или фитнес-браслет',
    'Аксессуары для компа — мышь, клавиатура, коврик',
    'Пауэрбанк или зарядка',
    'Мне не нужна техника'
  ]},
  { q: 'Чем ты увлекаешься больше всего?', a: [
    'Игры — ПК, консоль, мобильные',
    'Музыка — слушаю, играю, пишу',
    'Спорт — зал, бег, единоборства',
    'Технологии — код, гаджеты, сборка ПК',
    'Кино, сериалы, аниме, книги',
    'Готовка, кофе, что-то для дома'
  ]},
  { q: 'Как ты относишься к сюрпризам?', a: [
    'Обожаю — чем неожиданнее, тем лучше',
    'Лучше подскажу, что хочу — так надёжнее',
    'Люблю, но чтобы подарок был по делу'
  ]},
  { q: 'Что бы ты точно НЕ хотел получить?', a: [
    'Одежду — боюсь не угадать с размером',
    'Бесполезные сувениры и декор',
    'Сладости или еду',
    'Всё оценю, если от души'
  ]},
  { q: 'Насколько для тебя важен бренд в подарке?', a: [
    'Важно — люблю известные бренды',
    'Не важно — главное качество',
    'Вообще не важно — главное внимание',
    'Затрудняюсь ответить'
  ]}
];

const catImages = ['cat1.jpg', 'cat2.jpg', 'cat3.jpg', 'cat4.jpg', 'cat5.jpg', 'cat6.jpg'];

let current = 0;
const answers = new Array(questions.length).fill(null);

const welcomeScreen = document.getElementById('welcome');
const quizScreen = document.getElementById('quiz');
const resultScreen = document.getElementById('result');
const questionBox = document.getElementById('questionBox');
const progress = document.getElementById('progress');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const startBtn = document.getElementById('startBtn');
const sendBtn = document.getElementById('sendBtn');
const sendStatus = document.getElementById('sendStatus');

function renderQuestion() {
  const q = questions[current];
  const total = questions.length;
  const cat = catImages[current % catImages.length];

  let html = `
    <div class="counter">Вопрос ${current + 1} из ${total}</div>
    <div class="cat-row">
      <img src="images/${cat}" alt="cat">
      <h2>${q.q}</h2>
    </div>
    <div class="options">
  `;
  q.a.forEach((text, i) => {
    const selected = answers[current] === i ? ' selected' : '';
    html += `<div class="option${selected}" data-index="${i}">${text}</div>`;
  });
  html += `</div>`;
  questionBox.innerHTML = html;

  questionBox.querySelectorAll('.option').forEach(opt => {
    opt.addEventListener('click', () => {
      questionBox.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      answers[current] = parseInt(opt.dataset.index, 10);
      nextBtn.disabled = false;
    });
  });

  progress.style.width = (current / total) * 100 + '%';
  backBtn.style.display = current === 0 ? 'none' : 'block';
  nextBtn.textContent = current === total - 1 ? 'Готово' : 'Далее';
  nextBtn.disabled = answers[current] === null;
}

nextBtn.addEventListener('click', () => {
  if (answers[current] === null) return;
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
});

backBtn.addEventListener('click', () => {
  if (current > 0) { current--; renderQuestion(); }
});

startBtn.addEventListener('click', () => {
  welcomeScreen.classList.remove('active');
  quizScreen.classList.add('active');
  renderQuestion();
});

function showResult() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  progress.style.width = '100%';

  const summary = questions.map((q, i) => {
    const ans = answers[i] !== null ? q.a[answers[i]] : '—';
    return `<div class="row"><div class="q">${q.q}</div><div class="a">${ans}</div></div>`;
  }).join('');
  document.getElementById('summary').innerHTML = summary;
}

// ===== ОТПРАВКА НА ПОЧТУ ЧЕРЕЗ FORMSPREE =====
sendBtn.addEventListener('click', async () => {
  sendBtn.disabled = true;
  sendStatus.textContent = 'Отправляю...';
  sendStatus.className = 'send-status';

  // Собираем данные в читаемый вид
  const payload = {
    _subject: 'Ответы на опрос "Что подарить"',
    date: new Date().toLocaleString('ru-RU')
  };
  questions.forEach((q, i) => {
    payload[`Вопрос ${i + 1}: ${q.q}`] = answers[i] !== null ? q.a[answers[i]] : '—';
  });

  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      sendStatus.textContent = 'Отправлено! Спасибо, я всё получила.';
      sendStatus.className = 'send-status ok';
      sendBtn.textContent = 'Отправлено';
    } else {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Ошибка отправки');
    }
  } catch (err) {
    sendStatus.textContent = 'Не получилось отправить: ' + err.message;
    sendStatus.className = 'send-status err';
    sendBtn.disabled = false;
  }
});