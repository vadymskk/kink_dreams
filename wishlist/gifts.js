// ───────── СВЯТО ─────────
// на день народження міняємо тільки цей блок
const SVIATO = {
  snih: true,                        // легкий сніг на сторінці: true або false
  foto: "img/vika-noir.webp",
  fotoMala: "img/vika-noir-900.webp",   // те саме фото, 900 px, для телефонів
  stage: ["img/vika-stage.webp", "Віка на сцені", "Victoria on stage"],
  mirror: ["img/vika-mirror.webp", "Віка перед дзеркалом", "Victoria in the mirror"],
  ua: {
    pidpys: "Новий рік 2027",
    tekst: "Я досі люблю зазирати під ялинку. Просто з роками мій список бажань став трохи цікавішим 🤭",
    podarovani: "Уже під ялинкою",
  },
  en: {
    pidpys: "New Year 2027",
    tekst: "I still love peeking under the tree. My wishlist has just got a little more interesting over the years 🤭",
    podarovani: "Already under the tree",
  },
};

// ───────── БАНКИ ─────────
// link - звичайне посилання, id - longJarId з віджета
const BANKY = {
  topMini:    { link: "https://send.monobank.ua/jar/28ANUVcVnE", id: "3dubodhHpk3N5RbvTPYjHQ5CHT7D4TSx" },
  imani:      { link: "https://send.monobank.ua/jar/8QVtun8okj", id: "5YV7G4mQX4w68AY1VNjL9Mz544bcRhd6" },
  spidnytsia: { link: "https://send.monobank.ua/jar/9wEi59MmCm", id: "68XFHC7qEzKvPCkurazrH3k78AUhYwcN" },
  abonement:  { link: "https://send.monobank.ua/jar/8HFX9LWTeq", id: "4Y9f6exiS3PUwtCwSXk4vNonYUm7k8Qs" },
  dribnytsi:  { link: "https://send.monobank.ua/jar/9uZ3fdeu1J", id: "3Uzegop36L4K8ADzApzuXuhkTEJxiLv6" },
};

const TELEGRAM = "victoria_dorokh";

// ───────── ПОДАРУНКИ ─────────
const MRII = [
  { id: "topMini", ua: "Топ і юбка мрії", en: "Dream top and skirt", tsina: 28434, foto: "top-mini",
    de: [["юбка", "https://cultnaked.com/en-ua/products/love-mini-mini-skort-in-red-patent", "skirt"],
         ["топ", "https://cultnaked.com/en-ua/products/love-killa-bandeau-in-red-patent?variant=56923986461054", "top"]] },
  { id: "imani", ua: "Сет Imani", en: "Imani lingerie set", tsina: 15925, foto: "imani",
    de: [["бра", "https://anoeses.ua/products/bra-imani-black", "bra"], ["трусики", "https://anoeses.ua/products/panties-imani-black", "panties"],
         ["пояс", "https://anoeses.ua/products/garter-belt-imani-black", "garter belt"], ["панчохи", "https://anoeses.ua/products/stockings-imani-black", "stockings"]] },
  { id: "spidnytsia", ua: "Латексна спідниця з вирізом", en: "Cut-out latex skirt", tsina: 12800, foto: "spidnytsia",
    de: [["dvntlingerie.com", "https://dvntlingerie.com/uk-ua/products/dvnt_dress-latex-black-6"]] },
  { id: "abonement", ua: "Абонемент у зал", en: "Gym membership", tsina: 16244, foto: "abonement", tilkyHroshi: true,
    de: [["sportlife.ua", "https://sportlife.ua/uk/discounts/new-year/"]] },
];

const DRIBNYTSI = [
  { id: "kofta", ua: "Бордова кроп-кофта", en: "Burgundy crop top", tsina: 1080, foto: "kofta",
    de: [["exolook.com", "https://exolook.com/product/krop-kofta-twist-z-vidkrytoyu-liniyeyu-plechej-bordo/"]] },
  { id: "losyny", ua: "Бордові лосини", en: "Burgundy leggings", tsina: 1341, foto: "losyny",
    de: [["exolook.com", "https://exolook.com/product/losyny-exo-z-vysokoyu-posadkoyu-ta-dekoratyvnym-ozdoblennyam-bordo/"]] },
  { id: "dezodorant", ua: "Бальзам-дезодорант", en: "Natural deodorant balm", tsina: 700, foto: "dezodorant",
    de: [["ptashkinsad.com", "https://ptashkinsad.com/the-deodorant-balm-litseia-palmaroza/"]] },
  { id: "knyhy", ua: "Набір книг «Суть усього»", en: "“Just Love” book set", tsina: 765, foto: "knyhy",
    de: [["bhaktimarga.org.ua", "https://bhaktimarga.org.ua/nabir-zapytannya-ta-vidpovidi-kopyrovat"]] },
  // kolory: одна річ у кількох кольорах, людина вибирає на картці
  { id: "mayka", ua: "Сет: майка + міні-юбка", en: "Tank top + mini skirt set", tsina: 2080, foto: "set-bilyi",
    kolory: [
      { ua: "білий", en: "white", foto: "set-bilyi",
        de: [["майка", "https://www.wavevast.store/uk/catalog/cross-back-tank-top-white", "tank top"], ["юбка", "https://www.wavevast.store/uk/catalog/mini-skirt-white", "skirt"]] },
      { ua: "коричневий", en: "brown", foto: "set-korychnevyi",
        de: [["майка", "https://www.wavevast.store/uk/catalog/cross-back-tank-top-chocolate", "tank top"], ["юбка", "https://www.wavevast.store/uk/catalog/mini-skirt-chocolate", "skirt"]] },
    ] },
  { id: "sport", ua: "Спортивний сет: шорти + майка", en: "Sporty set: shorts + tank top", tsina: 2200, foto: "sport",
    de: [["майка", "https://www.wavevast.store/uk/catalog/top-white-red", "tank top"], ["шорти", "https://www.wavevast.store/uk/catalog/shorts-white-red", "shorts"]] },
  { id: "kolie", ua: "Комплект: кольє та сережки", en: "Necklace and earrings set", tsina: 2940, foto: "kolie",
    de: [["lamari.jewelry", "https://lamari.jewelry/products/komplekt:-kolie-ta-serezhki-u-chornomu-kolori"]] },
  { id: "suknia", ua: "Бордова сукня Ochi", en: "Ochi burgundy dress", tsina: 5185, foto: "suknia",
    de: [["ochiest2022.com", "https://www.ochiest2022.com/product/dress-mesh-bordo/"]] },
  { id: "versal", ua: "Намисто «Версаль»", en: "Versailles necklace", tsina: 559, foto: "versal",
    de: [["jes.com.ua", "https://jes.com.ua/products/namsitoversal"]] },
  { id: "breasts", ua: "Еротична фотокнига з цицечками", en: "The Little Big Book of Breasts", tsina: 870, foto: "breasts",
    de: [["bookseller.in.ua", "https://bookseller.in.ua/catalog/non-fikshn/erotika/the-little-big-book-of-breasts-taschen"]] },
  { id: "redCrystal", ua: "Кольє Red Crystal", en: "Red Crystal necklace", tsina: 1150, foto: "red-crystal",
    de: [["mooneli.com", "https://mooneli.com/product/%D0%BA%D0%BE%D0%BB%D1%8C%D1%94-red-crystal/"]] },
  { id: "nudes", ua: "Еротична фотокнига 1000 Nudes", en: "1000 Nudes photo book", tsina: 1160, foto: "nudes",
    de: [["bookseller.in.ua", "https://bookseller.in.ua/catalog/non-fikshn/erotika/bibliotheca-universalis--1000-nudes--a-history-of-erotic-photography-from-1839-1939-taschen"]] },
  { id: "piala", ua: "Чайна піала", en: "Tea bowl", tsina: 1299, foto: "piala",
    de: [["clubpuer.com.ua", "https://clubpuer.com.ua/kolektsiina-piala-zi-znamenytoi-tszianchzhanskoi-keramiky-pozolochena-24-karatnym-zolotom-zolota-pamoroz-130ml/"]] },
  { id: "main", ua: "Парфуми Main", en: "Main perfume", tsina: 1800, foto: "main",
    de: [["anoeses.ua", "https://anoeses.ua/products/perfume"]] },
  { id: "hra", ua: "Карткова гра «Пізнай мене глибше»", en: "Get to Know Me Deeper card game", tsina: 2275, foto: "hra",
    de: [["anoeses.ua", "https://anoeses.ua/products/card-game-get-to-know-me-deeper"]] },
  { id: "shiatsu", ua: "Парфуми з феромонами Shiatsu", en: "Shiatsu pheromone perfume", tsina: 2499, foto: "shiatsu",
    de: [["aaaa.in.ua", "https://aaaa.in.ua/uk/preparaty-zdorovie-gigiena/dukhi-s-feromonami1/duhi-dlya-zhenshin/duhi-s-feromonami-zhenskie-shiatsu-pheromone-fragrance-women-red-50-ml"]] },
  { id: "maistry", ua: "Книга «Життя та вчення Майстрів Далекого Сходу»", en: "Life and Teaching of the Masters of the Far East", tsina: 3000, foto: "maistry",
    de: [["prom.ua", "https://prom.ua/ua/p3313478094-kniga-zhizn-uchenie.html"]] },
  { id: "passion", ua: "Парфуми Story of Passion", en: "Story of Passion perfume", tsina: 3490, foto: "passion",
    de: [["bibliotheque-de-parfum.ua", "https://bibliotheque-de-parfum.ua/products/story-of-passion-100-ml"]] },
  { id: "bilyzna", ua: "Латексна білизна", en: "Latex lingerie", tsina: 4570, foto: "bilyzna",
    de: [["elinharness.com.ua", "https://elinharness.com.ua/lateksnyi-komplekt-tina01-chervoni/"]] },
];

// Подарунки, які Віка хоче найбільше: тут пишемо id, і на картинці з'явиться поцілунок
const FAVORITES = [];
// Підписи Віки: [українською, англійською]
const NOTES = {
  kofta: ["І для залу, і просто так ходити. Відкриті плечі додаються.", "For the gym or just for going out. Bare shoulders included."],
  losyny: ["Щоб до кофти був повний комплект. Хоча я їй і без лосин застосування знайду 👀", "To complete the set with the crop top. Though I’d find a use for it without them too 👀"],
  dezodorant: ["Натуральний. Я затестила пробники, і цей мені дуже зайшов. Тепер хочу великий.", "All natural. I tried the samples and really fell for this one. Now I want the full size."],
  knyhy: ["Для духовного розвитку, бо не тілом єдиним. Здається, там я знайду відповіді, які шукаю.", "For the soul, because it’s not all about the body. I feel the answers I’m looking for are in there."],
  mayka: ["Білий чи коричневий? Я вибрати не можу, тож вирішуй ти.", "White or brown? I can’t choose, so it’s up to you."],
  sport: ["До абонемента в зал якраз бракує гарної форми.", "A gym membership deserves a cute outfit to go with it."],
  kolie: ["Чорні сердечка на шиї й у вушках. Червоне кольє в мене вже є, тепер хочу чорне.", "Little black hearts for my neck and ears. I already have a red necklace, now I want a black one."],
  suknia: ["Бордова, з вирізами й прозорими рукавами. Уже уявляю, як вона на мені сидить.", "Burgundy, with cut-outs and sheer sleeves. I can already picture it on me."],
  topMini: ["Дивлюсь на цей комплект уже два роки. Готова носити його всюди.", "I’ve been looking at this set for two years. I’d wear it absolutely everywhere."],
  imani: ["Він просто топ, особливо пірсинг на трусиках. Тому, хто подарує, подякую особисто.", "It’s just perfect, especially the piercing on the panties. Whoever gifts it gets a personal thank-you."],
  spidnytsia: ["Колись побачила таку в одному відео, і все. Відтоді мрію про свою.", "I once saw a skirt like this in a video, and that was it. I’ve been dreaming of my own ever since."],
  abonement: ["Щоб у мене було здорове й гарне тіло, яким я потім радуватиму вас.", "For a healthy, beautiful body that I can keep making you happy with."],
  versal: ["Хочу порадувати внутрішню дівчинку. Прикраси мені подобаються рідко, а це намисто дуже.", "A little treat for my inner girl. I rarely fall for jewellery, but I love this one."],
  breasts: ["Збираю колекцію еротичних фотокниг. Цієї в ній ще немає.", "I’m building a collection of erotic photo books. This one is still missing."],
  redCrystal: ["У мене немає жодного червоного кольє. Тому так, хочу.", "I don’t own a single red necklace. So yes, I want it."],
  nudes: ["Мрію про свою бібліотеку, де буде цілий розділ еротичних книг.", "I dream of my own library with a whole section of erotic books."],
  main: ["Цей аромат на мені всі помічали. Це просто парфум сексу.", "The scent everyone noticed on me. It’s basically sex in a bottle."],
  hra: ["Хочемо її дослідити, а потім випустити для вас ще кращу.", "We want to explore it, then make an even better one for you."],
  shiatsu: ["Здається, це перше, що я купила в секс-шопі. Ностальгія, та й аромат мені дуже подобається.", "I think it was the very first thing I bought in a sex shop. Pure nostalgia, and I love the scent."],
  maistry: ["Її порадив мені психіатр, а мій психіатр просто топ. Дуже хочу прочитати.", "Recommended by my psychiatrist, who is simply the best. I really want to read it."],
  passion: ["Соковитий, солодкий, зі шлейфом. Щоб я була солоденькою.", "Juicy, sweet, with a long trail. So I can be sweet too."],
  bilyzna: ["Червоної латексної білизни в мене ще немає. Тому дуже хочу.", "I don’t have any red latex lingerie yet. So I really want this."],
  piala: ["Це буде чисто моя піала. Елітна, з позолотою. Та ти шо!", "A tea bowl that’s all mine. Fancy, with gold on it. Oh yes!"],
};
// Коли подарунок уже подарували: коротка назва для галереї, заголовок подяки, сама подяка.
// Подяку видно, поки подарований один подарунок. Від двох і більше показуємо галерею.
const PODIAKY = {
  kofta: { ua: ["Бордова кофта", "Дякую за кофту!", "Думала берегти її для залу. Не вийшло, ходжу в ній усюди."],
    en: ["Burgundy crop top", "Thank you for the crop top!", "I meant to save it for the gym. That didn’t work, I wear it everywhere."] },
  losyny: { ua: ["Бордові лосини", "Дякую за лосини!", "Сіли ідеально. Тепер чекаю на тренування, а не вигадую, як його пропустити."],
    en: ["Burgundy leggings", "Thank you for the leggings!", "A perfect fit. Now I look forward to training instead of finding ways to skip it."] },
  dezodorant: { ua: ["Бальзам-дезодорант", "Дякую за дезодорант!", "Пробники скінчились дуже вчасно. Тепер у мене великий, і пахну я так, як хотіла."],
    en: ["Deodorant balm", "Thank you for the deodorant!", "My samples ran out just in time. Now I have the big one and smell exactly how I wanted."] },
  knyhy: { ua: ["Книги «Суть усього»", "Дякую за книги!", "Чай, тиша й три томи попереду. Іду шукати свої відповіді."],
    en: ["“Just Love” books", "Thank you for the books!", "Tea, silence and three volumes ahead of me. Off to find my answers."] },
  suknia: { ua: ["Бордова сукня", "Дякую за сукню!", "Вона така гарна, що тепер потрібен привід вийти з дому. Або й без приводу."],
    en: ["Burgundy dress", "Thank you for the dress!", "It’s so beautiful that I need a reason to go out. Or no reason at all."] },
  mayka: { ua: ["Майка + міні-юбка", "Дякую за сет!", "Уже надягла й кручусь перед дзеркалом. Сидить так, ніби на мене шили."],
    en: ["Top + mini skirt", "Thank you for the set!", "I’m already wearing it and spinning in front of the mirror. It fits like it was made for me."] },
  sport: { ua: ["Спортивний сет", "Дякую за спортивний сет!", "Тепер є в чому йти до залу. Відмовки офіційно скінчились."],
    en: ["Sporty set", "Thank you for the sporty set!", "Now I have something to wear to the gym. Officially out of excuses."] },
  kolie: { ua: ["Кольє та сережки", "Дякую за прикраси!", "Чорні сердечка вже на мені. Знімати не планую."],
    en: ["Necklace and earrings", "Thank you for the jewellery!", "The little black hearts are already on me. I’m not planning to take them off."] },
  topMini: { ua: ["Топ і юбка", "Дякую за комплект мрії!", "Два роки я на нього дивилась, а тепер він мій. Готуюсь носити його всюди."],
    en: ["Top and skirt", "Thank you for my dream set!", "Two years of staring at it, and now it’s mine. I’m going to wear it everywhere."] },
  imani: { ua: ["Сет Imani", "Дякую за Imani!", "Стою перед дзеркалом і усміхаюсь. Він ще кращий, ніж я уявляла."],
    en: ["Imani set", "Thank you for Imani!", "I’m standing in front of the mirror, smiling. It’s even better than I imagined."] },
  spidnytsia: { ua: ["Латексна спідниця", "Дякую за спідницю!", "Я так довго про неї мріяла, що досі не вірю. Піду ще раз гляну в дзеркало."],
    en: ["Latex skirt", "Thank you for the skirt!", "I dreamt about it for so long that I still can’t believe it. Off to check the mirror again."] },
  abonement: { ua: ["Абонемент у зал", "Дякую за абонемент!", "Відмовок більше немає. Форма зібрана, плейлист готовий, я побігла качатись."],
    en: ["Gym membership", "Thank you for the gym!", "No more excuses. My bag is packed, the playlist is ready, and I’m off to train."] },
  versal: { ua: ["Намисто «Версаль»", "Дякую за намисто!", "Моя внутрішня дівчинка танцює. Вдягну його просто так, без приводу."],
    en: ["Versailles necklace", "Thank you for the necklace!", "My inner girl is dancing. I’ll wear it just because, no occasion needed."] },
  breasts: { ua: ["Фотокнига з цицечками", "Дякую за фотокнигу!", "Моя колекція щойно стала більшою. Сідаю гортати, і нехай увесь світ зачекає."],
    en: ["Book of Breasts", "Thank you for the photo book!", "My collection has just grown. I’m sitting down to leaf through it, and the world can wait."] },
  redCrystal: { ua: ["Кольє Red Crystal", "Дякую за кольє!", "Моє перше червоне. До нього тепер потрібен тільки гарний вечір."],
    en: ["Red Crystal necklace", "Thank you for the necklace!", "My very first red one. Now all it needs is a beautiful evening."] },
  nudes: { ua: ["1000 Nudes", "Дякую за 1000 Nudes!", "Мрія про власну бібліотеку стала ближчою одразу на тисячу фото."],
    en: ["1000 Nudes", "Thank you for 1000 Nudes!", "My dream library just got a thousand photos closer."] },
  piala: { ua: ["Чайна піала", "Дякую за піалу!", "Вже знаю, як проведу вечір. Наллю в неї гарячого чаю й вимкну всі сповіщення."],
    en: ["Tea bowl", "Thank you for the tea bowl!", "I already know how I’ll spend the evening. Hot tea in it, and every notification off."] },
  main: { ua: ["Парфуми Main", "Дякую за парфуми!", "Кілька крапель на шию, і настрій уже інший. Знову пахну так, як люблю."],
    en: ["Main perfume", "Thank you for the perfume!", "A few drops on my neck and the mood is different already. I smell like myself again."] },
  hra: { ua: ["Гра «Пізнай мене»", "Дякую за гру!", "Чай заварений, картки розкладені. Цікаво, хто сьогодні засоромиться першим."],
    en: ["Card game", "Thank you for the game!", "The tea is ready, the cards are on the table. I wonder who’ll blush first tonight."] },
  shiatsu: { ua: ["Парфуми Shiatsu", "Дякую за Shiatsu!", "Один вдих, і я згадала, як усе починалось. Дуже теплий подарунок."],
    en: ["Shiatsu perfume", "Thank you for Shiatsu!", "One breath, and I remember how it all began. Such a warm present."] },
  maistry: { ua: ["Книга Майстрів", "Дякую за книгу!", "Телефон відкладаю, беру плед і читаю. Саме цього мені й хотілось."],
    en: ["Masters book", "Thank you for the book!", "Phone away, blanket on, and I’m reading. This is exactly what I wanted."] },
  passion: { ua: ["Story of Passion", "Дякую за Story of Passion!", "За вікном зима, а я пахну персиком і малиною. Тепер я точно солоденька."],
    en: ["Story of Passion", "Thank you for Story of Passion!", "It’s winter outside, and I smell of peach and raspberry. Now I’m officially sweet."] },
  bilyzna: { ua: ["Латексна білизна", "Дякую за білизну!", "Моя перша червона латексна. Тепер підморгую власному відображенню."],
    en: ["Latex lingerie", "Thank you for the lingerie!", "My first red latex set. Now I keep winking at my own reflection."] },
};
const ORIGINALS = ["nudes","breasts","maistry","hra"];
