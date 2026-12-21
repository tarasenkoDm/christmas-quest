import { User } from './models/user.model';
import { Task } from './models/task.model';

/** Seed users: admin, alice, bob. IDs are fixed so task assignments remain stable. */
export const SEED_USERS: Omit<User, 'id'>[] = [
  { username: 'admin', password: 'admin', role: 'admin' },
  { username: 'alice', password: '1234', role: 'user' },
  { username: 'bob', password: '1234', role: 'user' },
  { username: 'Agent Frost', password: 'Frost12345', role: 'user' },
];

/**
 * Christmas-themed seed tasks.
 *
 * User IDs match the seed users above:
 *   admin = 1, alice = 2, bob = 3
 *
 * Tasks are assigned to alice (2), bob (3), and admin (1), plus one draft.
 */
export const SEED_TASKS: Omit<Task, 'id'>[] = [
  // --- Alice's tasks ---
  {
    title: 'The Jingle Bells Riddle',
    description: 'What do you call a snowman with a six-pack?',
    answers: ['snowdad', 'snow dad', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'Think about a playful twist on a common word for a father.', timerMinutes: 0.2 },
      { text: 'It starts with "Snow" and ends with a word for dad.', timerMinutes: 0.25 },
    ],
    assignedUserId: 2,
    order: 1,
  },
  {
    title: 'Christmas Movie Trivia',
    description: 'In "Home Alone", what is the name of the youngest McCallister sibling?',
    answers: ['molly', 'molly mccallister', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'She is often seen in a stroller or crib throughout the movie.', timerMinutes: 0.2 },
      { text: 'Her name is a common nickname for Mary.', timerMinutes: 0.15 },
    ],
    assignedUserId: 2,
    order: 2,
  },
  {
    title: 'The Gift Puzzle',
    description: 'I have branches, but no fruit, trunk, or leaves. What am I?',
    answers: ['bank', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'You might keep your money here.', timerMinutes: 0.15 },
      { text: 'It has branches in many cities.', timerMinutes: 0.25 },
    ],
    assignedUserId: 2,
    order: 3,
  },
  // --- Bob's tasks ---
  {
    title: "Santa's Workshop",
    description: "What is Santa's wife's name?",
    answers: ['mary', 'm'],
    timerMinutes: 0.18,
    hints: [
      { text: 'It is a very common first name.', timerMinutes: 0.15 },
      { text: 'It has four letters and starts with M.', timerMinutes: 0.25 },
    ],
    assignedUserId: 3,
    order: 1,
  },
  {
    title: 'Christmas Carol',
    description: 'Name a Christmas carol that mentions a "partridge".',
    answers: ['the twelve days of christmas', 'twelve days of christmas', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'The title counts something.', timerMinutes: 0.15 },
      { text: 'It mentions twelve of something.', timerMinutes: 0.25 },
    ],
    assignedUserId: 3,
    order: 2,
  },
  {
    title: 'Reindeer Riddle',
    description: 'Which reindeer has the red nose?',
    answers: ['rudolph', 'rudolph the red nosed reindeer', 'm'],
    timerMinutes: 0.5,
    hints: [
      { text: 'He leads the sleigh on cloudy nights.', timerMinutes: 0.25 },
      { text: 'His name starts with R.', timerMinutes: 0.1 },
    ],
    assignedUserId: 3,
    order: 3,
  },
  // --- Admin's tasks ---
  {
    title: 'Winter Wonderland',
    description: "How many reindeer pull Santa's sleigh in total (including Rudolph)?",
    answers: ['9', 'nine', 'm'],
    timerMinutes: 0.1,
    hints: [
      { text: 'There are eight traditional reindeer plus one more.', timerMinutes: 0.15 },
      {
        text: 'Count Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen, and Rudolph.',
        timerMinutes: 0.25,
      },
    ],
    assignedUserId: 1,
    order: 1,
  },
  {
    title: 'Christmas Math',
    description:
      'If there were twelve drummers drumming, eleven pipers piping, and ten lords a-leaping, how many people is that in total?',
    answers: ['33', 'm'],
    timerMinutes: 0.15,
    hints: [
      { text: 'Add the three numbers together.', timerMinutes: 0.15 },
      { text: '12 + 11 + 10 = ?', timerMinutes: 0.25 },
    ],
    assignedUserId: 1,
    order: 2,
  },
  // --- Draft task (unassigned) ---
  {
    title: 'The Mistletoe Mystery',
    description: 'Under what plant is it customary to kiss at Christmas?',
    answers: ['mistletoe', 'm'],
    timerMinutes: 0.18,
    hints: [
      { text: 'It is a small evergreen plant often hung from doorways.', timerMinutes: 0.5 },
      { text: 'Its name starts with M.', timerMinutes: 0.25 },
    ],
    assignedUserId: null,
    order: 1,
  },

  {
    title: 'Задание 1. Холодный секрет',
    // ПОДГОТОВКА: положите в морозилку листок со словом ЗИМА (в пакетике или под пачкой пельменей)
    description:
      'Агенты, добро пожаловать в операцию «Белый снегопад»! Новогодний приз похищен, и у вас есть 90 минут. Первая явка находится на кухне. Я всегда хожу в «шубе», но никогда не бываю на улице. Все рады мне, когда голодны, но если держать мою дверь открытой слишком долго, я начинаю недовольно гудеть. Мой главный секрет спрятан там, где круглый год зима. Введите слово с записки.',
    answers: ['зима'],
    timerMinutes: 2,
    hints: [
      {
        text: 'Ищите на кухне. Это крупный предмет, который работает от розетки круглосуточно.',
        timerMinutes: 1.5,
      },
      {
        text: 'Он хранит еду, чтобы она не испортилась. Секрет лежит в самом холодном отделении.',
        timerMinutes: 1.5,
      },
      {
        text: 'Откройте морозильную камеру. Записка лежит под пачкой пельменей или рядом с лотком для льда.',
        timerMinutes: 1.5,
      },
    ],
    assignedUserId: 4,
    order: 1,
  },
  {
    title: 'Задание 2. Шифровка под тарелкой',
    // ПОДГОТОВКА: под одну из тарелок на столе положите карточку с цифрами: 6 13 12 1
    description:
      'Следующая шифровка спрятана там, где вы обычно едите, но не на виду. Агент-шифровальщик оставил цифры. Расшифруйте их и введите получившееся слово.',
    answers: ['елка', 'ёлка'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Ищите на обеденном столе. Агенты любят прятать документы под посудой.',
        timerMinutes: 2,
      },
      {
        text: 'Под одной из тарелок лежит карточка с цифрами. Каждая цифра соответствует номеру буквы в алфавите.',
        timerMinutes: 2,
      },
      {
        text: 'Алфавит из 33 букв (Ё седьмая): А=1, Б=2, В=3, Г=4, Д=5, Е=6, Ё=7, Ж=8, З=9, И=10, Й=11, К=12, Л=13. Шесть это Е, тринадцать это Л.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 2,
  },
  {
    title: 'Задание 3. Жучок на ёлке',
    // ПОДГОТОВКА: на ёлку, с обратной стороны ветки, повесьте бирку с примером: 9 × 7 − 12  (ответ 51)
    description:
      'Слово из прошлой шифровки подсказывает, где искать. На нём спрятан «жучок», подозрительная бирка, не похожая на остальные украшения. Решите пример с бирки и введите число.',
    answers: ['51', 'пятьдесят один'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Идите в гостиную. Жучок прячется среди новогодних игрушек и гирлянд.',
        timerMinutes: 2,
      },
      {
        text: 'Бирка висит с обратной стороны ветки, не лицом к комнате. Осмотрите ёлку со всех сторон.',
        timerMinutes: 2,
      },
      { text: 'На бирке написан пример: 9 × 7 − 12. Посчитайте.', timerMinutes: 2 },
    ],
    assignedUserId: 4,
    order: 3,
  },
  {
    title: 'Задание 4. Белая и коварная',
    // ПОДГОТОВКА: приклейте под солонку (или на дно солонки) бумажку со словом ЩЕПОТКА
    description:
      'Белая, как снег, но не тает. Рассыпешь меня, и по примете жди ссоры. Без меня оливье это просто горка продуктов. Найдите меня на кухне и прочтите кодовое слово.',
    answers: ['щепотка'],
    timerMinutes: 3,
    hints: [
      { text: 'Это не сахар. Она нужна и в салатах, и в пельменях, и в рассоле.', timerMinutes: 2 },
      {
        text: 'Её хранят в маленькой ёмкости с дырочками рядом с плитой или на столе.',
        timerMinutes: 2,
      },
      { text: 'Это соль. Загляните под солонку или переверните её: записка там.', timerMinutes: 2 },
    ],
    assignedUserId: 4,
    order: 4,
  },
  {
    title: 'Задание 5. Зеркальное послание',
    // ПОДГОТОВКА: под диванную подушку положите лист, на котором слово МАТРЁШКА написано зеркально
    description:
      'Под одной из диванных подушек лежит лист с каракулями. Обычные люди видят в них бред, но вы шпионы, и у вас есть зеркало. Прочитайте слово и введите его.',
    answers: ['матрешка', 'матрёшка'],
    timerMinutes: 3,
    hints: [
      { text: 'Осмотрите диван в гостиной. Шпионские документы любят подушки.', timerMinutes: 2 },
      {
        text: 'Текст написан зеркально. Нужно отражение: зеркало или фронтальная камера смартфона в режиме селфи.',
        timerMinutes: 2,
      },
      {
        text: 'Поднесите лист к зеркалу. Слово про куклу, внутри которой сидит ещё кукла, а в ней ещё одна.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 5,
  },
  {
    title: 'Задание 6. Анаграмма с горячим характером',
    // ПОДГОТОВКА: на подставку или дно чайника приклейте записку с временем 23:59
    description:
      'Центр прислал анаграмму: ЙНЧАИК. Переставьте буквы, найдите на кухне нужный предмет и введите время, которое записано на нём. Это час икс.',
    answers: ['2359', '23:59', '23.59', '23 59'],
    timerMinutes: 3,
    hints: [
      {
        text: 'В слове шесть букв. Это бытовой прибор, и в Новый год он работает больше всех, кроме вас.',
        timerMinutes: 2,
      },
      { text: 'Он кипятит воду для чая или кофе.', timerMinutes: 2 },
      {
        text: 'Это ЧАЙНИК. Осмотрите его подставку и дно: там приклеена записка со временем.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 6,
  },
  {
    title: 'Задание 7. Три чашки лжецов',
    // ПОДГОТОВКА: на столе три перевернутые чашки с бумажками на каждой.
    // Чашка А: «Приз под этой чашкой»
    // Чашка Б: «Приз не под этой чашкой»
    // Чашка В: «Приз под чашкой А»
    // Под чашкой В положите бумажку со словом ЗОЛОТО (под А и Б пусто)
    description:
      'На столе три перевернутые чашки, на каждой записка. Под одной из них лежит приз с кодовым словом. Известно: из трёх записок правдива ровно одна. Поднять можно только одну чашку, не жульничайте, Центр всё видит. Какое слово под правильной?',
    answers: ['золото'],
    timerMinutes: 4,
    hints: [
      {
        text: 'Перебирайте варианты: допустите, что приз под чашкой А, и посмотрите, сколько записок станет правдой.',
        timerMinutes: 2,
      },
      {
        text: 'Если приз под А, правдивы все три записки. Если под Б, ни одна. Остаётся третий вариант.',
        timerMinutes: 2,
      },
      {
        text: 'Поднимайте чашку В. Приз под ней, а правдива только записка на чашке Б.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 7,
  },
  {
    title: 'Задание 8. Улики для тоста',
    // ПОДГОТОВКА: на журнальный столик положите 4 предмета с наклейками-цифрами:
    // 1 — тапок, 2 — очки, 3 — свеча, 4 — тарелка
    description:
      'На журнальном столике или рядом лежат четыре улики с наклейками-цифрами. Расставьте их по порядку цифр, возьмите первую букву названия каждой и составьте слово. Подсказка от Центра: в новогоднюю ночь без него не обойтись.',
    answers: ['тост'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Найдите четыре предмета с цифрами от 1 до 4. Порядок цифр это порядок букв.',
        timerMinutes: 2,
      },
      {
        text: 'Предметы: тапок, очки, свеча, тарелка. Соотнесите каждый с его цифрой.',
        timerMinutes: 2,
      },
      { text: 'Т, О, С, Т. Слово произносят перед тем, как поднять бокалы.', timerMinutes: 2 },
    ],
    assignedUserId: 4,
    order: 8,
  },
  {
    title: 'Задание 9. Цезарь с мандаринами',
    // ПОДГОТОВКА: в вазу с фруктами или сладостями положите записку: ВПЛБМ
    description:
      'Мандарины вечные свидетели новогодних тайн. В вазе с фруктами или сладостями лежит шифровка: ВПЛБМ. Её составил Цезарь, самый старый шпион в истории. Расшифруйте и введите слово.',
    answers: ['бокал'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Ищите вазу или миску с фруктами и сладостями на кухне или в столовой.',
        timerMinutes: 2,
      },
      {
        text: 'Шифр Цезаря: каждая буква сдвинута на одну позицию вперёд по алфавиту.',
        timerMinutes: 2,
      },
      { text: 'Сдвиньте каждую букву на одну назад: В → Б, П → О, Л → К...', timerMinutes: 2 },
    ],
    assignedUserId: 4,
    order: 9,
  },
  {
    title: 'Задание 10. Финальный код',
    description:
      'Последний рубеж. Код отключения тревоги складывается так: ответ задания 3 + количество букв в ответе задания 8 + количество букв в ответе задания 9. Введите итоговое число, и приз ваш.',
    answers: ['60', 'шестьдесят'],
    timerMinutes: 3,
    hints: [
      { text: 'Ответ задания 3 был числом. Вспомните, какое именно.', timerMinutes: 2 },
      {
        text: 'Ответы заданий 8 и 9: ТОСТ и БОКАЛ. Посчитайте, сколько в них букв.',
        timerMinutes: 2,
      },
      { text: '51 + 4 + 5 = ?', timerMinutes: 1 },
    ],
    assignedUserId: 4,
    order: 10,
  },
];
