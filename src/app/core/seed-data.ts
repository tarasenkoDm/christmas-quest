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
    title: 'Х…й секрет',
    // ПОДГОТОВКА: листок со словом ЗИМА в zip-пакете, спрятать в морозилке (под пачкой пельменей или рядом с лотком для льда)
    description:
      'Агенты, добро пожаловать в операцию «Белый снегопад»! Разведка «Дед Мороз и-Ко-та проклятая», простите! Разведка дала шифровку в центр.\n\nОписание от информатора:\n«Его любят все, но если кто-то долго думает или выбирает при манипуляции с ним, он вроде как злится и недовольно гудит или паникует. Главный секрет я прячу там, где круглый год кхкхкх… Пора валить».\n\nНайдите записку и введите слово с неё.',
    answers: ['зима'],
    timerMinutes: 5,
    hints: [
      {
        text: 'Это бытовая техника, которую в доме не выключают никогда. Она работает от розетки круглые сутки и пищит, если оставить дверцу открытой.',
        timerMinutes: 2,
      },
      {
        text: 'В ней хранят еду, чтобы не испортилась. Секрет лежит в самом холодном отделении.',
        timerMinutes: 4,
      },
      { text: 'Откройте морозильную камеру. Записка в пакетике.', timerMinutes: 2 },
    ],
    assignedUserId: 4,
    order: 1,
  },
  {
    title: 'Липкое дело',
    // ПОДГОТОВКА: карточка «2×3 | 26÷2 | 3×4 | 10−9» приклеена к большому макету конфеты в комнате с картиной про павлинов. Ответы: 6, 13, 12, 1 (Е, Л, К, А)
    description:
      'Центр на связи. Шифровальщик успел передать только это:\n\n«Идите в курятник немых птиц. Ищите самое липкое место, там по ходу что-то прилипло. Только пш…пш… руками не хватайтесь, а то и сами прилипнете».\n\nСвязь оборвалась. Найдите карточку, расшифруйте и введите слово.',
    answers: ['елка', 'ёлка'],
    timerMinutes: 4,
    hints: [
      {
        text: 'В реальности эти птицы очень плохо поют, возможно, поэтому они тут немые.',
        timerMinutes: 2,
      },
      {
        text: 'Ищите что-то сладкое и большое. Карточка приклеена к нему. На карточке четыре примера. Решите их: каждый ответ это номер буквы в пш…пш…ите.',
        timerMinutes: 2.5,
      },
      {
        text: 'Числа это номера букв в алфавите. Алфавит считается вместе с буквой Ё: А=1, Б=2, В=3, Г=4, Д=5, Е=6, Ё=7. Первый пример 2×3 равен 6, значит первая буква Е.',
        timerMinutes: 2.5,
      },
    ],
    assignedUserId: 4,
    order: 2,
  },
  {
    title: 'Двойной агент',
    // ПОДГОТОВКА: шарик из фольги на ёлке (или в её ветках), внутри бумажка с примером 9 × 7 − 12 (ответ 51)
    description:
      'Мы получили шифровку, согласно которой наш агент был раскрыт, но успел спрятать сообщение! Вам надо найти место, где люди зачем-то оставили упоминание о том, как нужно погонять лошадей (опять же, если я ничего не путаю). Где-то рядом надо найти то, что нравится котам… это не еда… Найдите сообщение нашего информатора и отправьте его в центр!',
    answers: ['51', 'пятьдесят один'],
    timerMinutes: 4,
    hints: [
      {
        text: 'Это если смотреть сверху: зелёное на красном. Но найти надо то, что обычно нравится котам!!',
        timerMinutes: 3,
      },
      { text: 'Ищите блестящий шарик, с которым любят играть кошки.', timerMinutes: 2 },
      {
        text: 'Разверните шарик из фольги, внутри записка. На ней написан пример: 9 × 7 − 12. Посчитайте.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 3,
  },
  {
    title: 'Агент 007 литров',
    // ПОДГОТОВКА: записка со словом ПЕНА прикреплена к бирке огнетушителя (чеку и рычаг не трогать)
    description:
      'Центр на связи. Информатор оставил послание на посту, который молчит годами. Или самое красное место в доме!\n\n«Он стоит на страже, хотя никто его не благодарит. Он вечно в готовности, а вы пш…пш…».\n\nПомехи. Найдите послание и введите кодовое слово.',
    answers: ['пена'],
    timerMinutes: 4,
    hints: [
      {
        text: 'Он есть почти в каждом доме и нужен на случай, когда что-то идёт очень плохо. Но все молятся, чтобы он не понадобился.',
        timerMinutes: 2,
      },
      {
        text: 'Он борется с огнём. Ищите на стене или в углу, часто в коридоре, рядом с входом или на кухне.',
        timerMinutes: 2,
      },
      {
        text: 'Это огнетушитель. Осмотрите бирку, которая на нём висит: записка там. Рычаг и чеку не трогать!',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 4,
  },
  {
    title: 'Алиса в стране шпионов',
    // ПОДГОТОВКА: лист со словом МАТРЁШКА, написанным зеркально, лежит под мягким (подушка дивана или кресла) в комнате с караоке
    description:
      'Центр на связи. Информатор любит комфорт.\n\n«Послание лежит там, где вы каждый вечер пш…пш… а-а-а. Но читать его придётся, как в стране чудес: всё через …пш…ало… Помехи».\n\nНайдите послание и введите слово.',
    answers: ['матрешка', 'матрёшка'],
    timerMinutes: 3,
    hints: [
      { text: 'Караоке-зал, придётся поискать))) Подумайте, на чём вы поёте))))', timerMinutes: 2 },
      {
        text: 'Слова на листе написаны зеркально. Поможет зеркало или фронтальная камера телефона в режиме селфи.',
        timerMinutes: 2,
      },
      {
        text: 'Слово про куклу, внутри которой сидит ещё кукла, а в ней ещё одна.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 5,
  },
  {
    title: 'Агент, проснись',
    // ПОДГОТОВКА: приклеить записку с временем 23:59 на основание или бок кофеварки (не на нагревающиеся части)
    description:
      'Центр на связи. Прислали анаграмму, больше ничего.\n\n«ФЕКАРОКАВ. Ищите его там, где он булькает и шипит, когда работает. Время на нём это час икс. Введите четыре цифры без двоеточия. Помехи».',
    answers: ['2359', '23:59', '23.59', '23 59'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Это анаграмма: в слове ФЕКАРОКАВ те же буквы, но в другом порядке. Всего девять букв.',
        timerMinutes: 2,
      },
      { text: 'Предмет по утрам спасает от сонливости.', timerMinutes: 2 },
      {
        text: 'Это КОФЕВАРКА. Осмотрите её со всех сторон: там записка со временем.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 6,
  },
  {
    title: 'Два веселых гуся',
    // ПОДГОТОВКА: игроки выходят на улицу (предупредить, чтобы оделись). Белая KYH3359, чёрная CYXX221
    description:
      'Центр на связи. Информатор напел это шёпотом:\n\n«Жили у бабуси два веселых, но не гуся. Один белый, другой чёрный, оба же «олени». Оба на заднице носят пароль, хотя чёрный и на носу тоже. Зато белый иностранец, которым управляет тоже иностранец, хотя по паспорту они из одной страны. Помехи».\n\nНайдите пароли! Вводите сначала белого, потом чёрного, через пробел.',
    answers: ['KYH3359 CYXX221'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Один олень южный, другой северный, хотя уже не первый раз встречаются! По цвету вообще-то должны быть наоборот))) Но… пш пш пш… у одного сердце стандартное, просто усиленное, у второго нестандартное: он использует силушку одного серба. Помехи.',
        timerMinutes: 2,
      },
      {
        text: '«Олени» то, чем вы управляете. Оденьтесь потеплее и найдите белого и чёрного в стойле.',
        timerMinutes: 2,
      },
      {
        text: 'Вводите номер белой машины, пробел, номер чёрной. Буквы латинские, как на номере, без пробелов внутри.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 7,
  },
  {
    title: 'Резидент любит песни',
    // ПОДГОТОВКА: организатор заранее готовит караоке. После исполнения новогодней песни всей командой называет слово ВЕСЕЛИМСЯ
    description:
      'Центр на связи. Агенты, вы на финишной прямой.\n\n«Последний пароль хранит резидент, тот, кто затеял всю эту операцию. Просто так он его не отдаст: сначала докажите, что вы команда, а не случайные прохожие. Найдите его и исполните новогоднюю песню в караоке, всем составом. Если растрогаете, он шепнёт слово. Помехи».\n\nВведите слово, которое услышите.',
    answers: ['веселимся'],
    timerMinutes: 25,
    hints: [],
    assignedUserId: 4,
    order: 8,
  },
  {
    title: 'Ave, агент!',
    // ПОДГОТОВКА: записка ДСНГО лежит в корзине тайника на колёсах. Шифр Цезаря, сдвиг +3, ответ БОКАЛ. Ключ 3 спрятан в первой букве ответа задания 1 (З похожа на 3)
    description:
      'Центр на связи. Последняя шифровка пришла из древнего Рима.\n\n«Цезарь не любил, когда его читали без спросу. Поэтому с…пш…л всё на т…пш ш…пш…а. Шифровка в этот раз в крайне нестабильном месте. Простите, но даже я сейчас не знаю, где оно находится! Импровизируйте. Тайник не статичен. И в нём есть корзина. Помехи».\n\nНайдите шифровку, расшифруйте и введите слово.',
    answers: ['бокал'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Тайник на колёсах, и у него есть корзина))) Место положения ищите сами.',
        timerMinutes: 2,
      },
      {
        text: 'Это шифр Цезаря: каждая буква сдвинута на несколько позиций по алфавиту. Чтобы расшифровать, сдвигайте каждую назад на столько позиций, сколько найдёте в самом первом ответе (найдите цифру).',
        timerMinutes: 2.5,
      },
      {
        text: 'Д → Б, С → О, Н → К, Г → А, О → Л. Читайте слово: его поднимают на Новый год.',
        timerMinutes: 2,
      },
    ],
    assignedUserId: 4,
    order: 9,
  },
  {
    title: 'Код отбоя',
    // ПОДГОТОВКА: спрятать приз (под ёлкой). Код: 51 (задание 3) + 9 букв (ВЕСЕЛИМСЯ) + 5 букв (БОКАЛ) = 65
    description:
      'Центр на связи. Последний рубеж, агенты.\n\n«Тревога отключается кодом из трёх частей. Первая: число из шарика на ёлке. Вторая: сколько букв в слове, которое вам шепнул резидент. Третья: сколько букв в том, что поднимают на Новый год. Сложите всё. Помехи».\n\nВведите итоговое число, и приз ваш.',
    answers: ['65', 'шестьдесят пять'],
    timerMinutes: 3,
    hints: [
      {
        text: 'Три части: ответ задания 3 (число), ответ задания 8 (слово) и ответ задания 9 (слово). Для слов считайте буквы.',
        timerMinutes: 2,
      },
      {
        text: 'Задание 3: 51. Задание 8: ВЕСЕЛИМСЯ. Задание 9: БОКАЛ. Посчитайте буквы в двух словах.',
        timerMinutes: 2,
      },
      { text: '51 + 9 + 5 = ?', timerMinutes: 1 },
    ],
    assignedUserId: 4,
    order: 10,
  },
];
