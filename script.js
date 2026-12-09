// ===== НАСТРОЙКА =====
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
  { q: 'Какой твой любимый цвет?', a: [
    'Черный / темные оттенки',
    'Белый / светлые оттенки',
    'Синий / голубой',
    'Зеленый / хаки',
    'Красный / бордовый',
    'Мне без разницы'
  ]},
  { q: 'Если брать одежду, какой у тебя размер?', a: [
    'S (46-48)',
    'M (48-50)',
    'L (50-52)',
    'XL (52-54)',
    'Лучше не дарить одежду, не угадаем'
  ]},
  { q: 'А размер обуви знаешь? (если вдруг кроссовки)', a: [
    '39-40',
    '41-42',
    '43-44',
    '45 и больше',
    'Мне не нужна обувь'
  ]},
  { q: 'Есть ли что-то, что ты ТОЧНО не носишь?', a: [
    'Не ношу рубашки/классику',
    'Не ношу головные уборы',
    'Не ношу аксессуары (кольца, браслеты)',
    'Не ношу спортивный стиль',
    'Ношу абсолютно всё'
  ]},
  { q: 'Есть ли у тебя вещь, которую ты давно хочешь, но все руки не доходят купить?', a: [
    'Да, что-то из техники (напиши в чате)',
    'Да, что-то из одежды (напиши в чате)',
    'Да, что-то для хобби/дома',
    'Нет, доверяю твоему выбору'
  ]},
  { q: 'Как ты относишься к сюрпризам?', a: [
    'Обожаю — чем неожиданнее, тем лучше',
    'Лучше подскажу, что хочу — так надёжнее',
    'Люблю, но чтобы подарок был по делу'
  ]},
  { q: 'Что бы ты точно НЕ хотел получить?', a: [
    'Бесполезные сувениры и декор',
    'Сладости или еду',
    'Парфюм (у меня есть свой)',
    'Всё оценю, если от души'
  ]},
  { q: 'Какой подарок тебе сделать, чтобы ты удивился?', a: [
    'Связанный с моим хобби',
    'Что-то для уюта в комнате',
    'Впечатление/эмоции',
    'Что-то очень неожиданное'
  ]}
];

const catImages = ['cats2.jpeg', 'cats3.jpeg', 'cats4.jpeg', 'cats5.jpeg', 'cats6.jpeg', 'cats1.jpeg'];

let current = 0;
const answers = new Array(questions.length).fill(null);

const welcomeScreen = document.getElementById('welcome');
const quizScreen = document.getElementById('quiz');
const resultScreen = document.getElementById('result');
const thankyouScreen = document.getElementById('thankyou'); // новый экран
const questionBox = document.getElementById('questionBox');
const progress = document.getElementById('progress');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const startBtn = document.getElementById('startBtn');
const surveyForm = document.getElementById('surveyForm');

// --- ПРОВЕРКА: ЕСЛИ ВЕРНУЛИСЬ ПОСЛЕ ОТПРАВКИ ---
if (window.location.search.includes('success=true')) {
  welcomeScreen.classList.remove('active');
  quizScreen.classList.remove('active');
  resultScreen.classList.remove('active');
  thankyouScreen.classList.add('active');
} else {
  startSurvey();
}

function startSurvey() {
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

    const hiddenContainer = document.getElementById('hiddenInputs');
    hiddenContainer.innerHTML = ''; 
    
    const subjectInput = document.createElement('input');
    subjectInput.type = 'hidden';
    subjectInput.name = '_subject';
    subjectInput.value = 'Ответы на опрос "Что подарить"';
    hiddenContainer.appendChild(subjectInput);

    questions.forEach((q, i) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = `Вопрос ${i + 1}: ${q.q}`;
      input.value = answers[i] !== null ? q.a[answers[i]] : '—';
      hiddenContainer.appendChild(input);
    });
  }

  surveyForm.addEventListener('submit', () => {
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.textContent = 'Отправляю...';
    sendBtn.disabled = true;
  });
}