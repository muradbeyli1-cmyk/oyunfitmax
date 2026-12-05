export type Item = { e: string; n: string; c: string };

export const ITEMS: Item[] = [
  { e: "🍎", n: "Alma", c: "Meyvə" }, { e: "🍌", n: "Banan", c: "Meyvə" }, { e: "🍇", n: "Üzüm", c: "Meyvə" },
  { e: "🍓", n: "Çiyələk", c: "Meyvə" }, { e: "🍊", n: "Portağal", c: "Meyvə" }, { e: "🍉", n: "Qarpız", c: "Meyvə" },
  { e: "🍐", n: "Armud", c: "Meyvə" }, { e: "🍒", n: "Albalı", c: "Meyvə" }, { e: "🍋", n: "Limon", c: "Meyvə" },
  { e: "🍑", n: "Şaftalı", c: "Meyvə" }, { e: "🍍", n: "Ananas", c: "Meyvə" },
  { e: "🥕", n: "Yerkökü", c: "Tərəvəz" }, { e: "🍅", n: "Pomidor", c: "Tərəvəz" }, { e: "🥒", n: "Xiyar", c: "Tərəvəz" },
  { e: "🌽", n: "Qarğıdalı", c: "Tərəvəz" }, { e: "🥔", n: "Kartof", c: "Tərəvəz" }, { e: "🍆", n: "Badımcan", c: "Tərəvəz" },
  { e: "🐶", n: "İt", c: "Heyvan" }, { e: "🐱", n: "Pişik", c: "Heyvan" }, { e: "🐰", n: "Dovşan", c: "Heyvan" },
  { e: "🦊", n: "Tülkü", c: "Heyvan" }, { e: "🐻", n: "Ayı", c: "Heyvan" }, { e: "🐼", n: "Panda", c: "Heyvan" },
  { e: "🐸", n: "Qurbağa", c: "Heyvan" }, { e: "🐵", n: "Meymun", c: "Heyvan" }, { e: "🦁", n: "Aslan", c: "Heyvan" },
  { e: "🐯", n: "Pələng", c: "Heyvan" }, { e: "🐮", n: "İnək", c: "Heyvan" }, { e: "🐴", n: "At", c: "Heyvan" },
  { e: "🐘", n: "Fil", c: "Heyvan" }, { e: "🦒", n: "Zürafə", c: "Heyvan" }, { e: "🐢", n: "Tısbağa", c: "Heyvan" },
  { e: "🐧", n: "Pinqvin", c: "Heyvan" },
  { e: "🚗", n: "Maşın", c: "Nəqliyyat" }, { e: "🚌", n: "Avtobus", c: "Nəqliyyat" }, { e: "🚲", n: "Velosiped", c: "Nəqliyyat" },
  { e: "✈️", n: "Təyyarə", c: "Nəqliyyat" }, { e: "🚀", n: "Raket", c: "Nəqliyyat" }, { e: "🚁", n: "Helikopter", c: "Nəqliyyat" },
  { e: "🚂", n: "Qatar", c: "Nəqliyyat" }, { e: "⛵", n: "Yelkənli", c: "Nəqliyyat" }, { e: "🚜", n: "Traktor", c: "Nəqliyyat" },
  { e: "⚽", n: "Top", c: "Əşya" }, { e: "📚", n: "Kitab", c: "Əşya" }, { e: "✏️", n: "Qələm", c: "Əşya" },
  { e: "🎒", n: "Çanta", c: "Əşya" }, { e: "⏰", n: "Saat", c: "Əşya" }, { e: "🔑", n: "Açar", c: "Əşya" },
  { e: "💡", n: "Lampa", c: "Əşya" }, { e: "🎈", n: "Şar", c: "Əşya" }, { e: "☂️", n: "Çətir", c: "Əşya" },
  { e: "👓", n: "Eynək", c: "Əşya" }, { e: "🎸", n: "Gitara", c: "Əşya" },
  { e: "👕", n: "Köynək", c: "Geyim" }, { e: "👖", n: "Şalvar", c: "Geyim" }, { e: "👗", n: "Don", c: "Geyim" },
  { e: "🧦", n: "Corab", c: "Geyim" }, { e: "🧢", n: "Kepka", c: "Geyim" }, { e: "👟", n: "Ayaqqabı", c: "Geyim" },
];
export const CATS = ["Meyvə", "Tərəvəz", "Heyvan", "Nəqliyyat", "Əşya", "Geyim"];

export const DESCS: { e: string; d: string }[] = [
  { e: "🍌", d: "Sarıdır, əyridir və qabığını soyub yeyirik." },
  { e: "🍎", d: "Yuvarlaq meyvədir, qırmızı və ya yaşıl ola bilər." },
  { e: "🚀", d: "Kosmosa uçur." },
  { e: "⏰", d: "Vaxtı göstərir və səhər səni oyadır." },
  { e: "☂️", d: "Yağış yağanda onu açırıq." },
  { e: "🐘", d: "Uzun xortumu olan nəhəng heyvandır." },
  { e: "🦒", d: "Boynu çox uzun olan heyvandır." },
  { e: "🐧", d: "Quşdur, amma uça bilmir və buzlu yerlərdə yaşayır." },
  { e: "🔑", d: "Qapını açmaq üçün lazımdır." },
  { e: "👓", d: "Yaxşı görmək üçün gözümüzə taxırıq." },
  { e: "🎈", d: "Hava ilə dolur və göyə uçur." },
  { e: "🍉", d: "Yaşıl qabığı, qırmızı içi və qara toxumları var." },
  { e: "🚲", d: "İki təkərlidir və pedalla hərəkət edir." },
  { e: "🥕", d: "Narıncı rəngli tərəvəzdir, dovşanlar çox sevir." },
  { e: "🐢", d: "Kürəyində qabıq daşıyır və çox yavaş yeriyir." },
  { e: "📚", d: "Səhifələri var, onu oxuyuruq." },
  { e: "🎸", d: "Simləri var, onu çalırıq." },
  { e: "🚂", d: "Relslərlə gedən uzun nəqliyyat vasitəsidir." },
  { e: "🍋", d: "Sarı və turşdur, çaya əlavə edirik." },
  { e: "🦁", d: "Heyvanların padşahı adlanır, yalı var." },
];

export const SYN: [string, string][] = [
  ["gözəl", "qəşəng"], ["böyük", "iri"], ["kiçik", "xırda"], ["sürətli", "tez"], ["cəsur", "igid"],
  ["ağıllı", "zəkalı"], ["sevinc", "şadlıq"], ["dost", "yoldaş"], ["yol", "cığır"], ["xəstə", "naxoş"],
  ["çalışqan", "zəhmətkeş"], ["tənbəl", "ərinçək"], ["bahalı", "qiymətli"], ["qorxaq", "ürkək"],
  ["mehriban", "xeyirxah"], ["qəzəb", "hirs"], ["ev", "mənzil"], ["söz", "kəlmə"], ["səhv", "xəta"],
  ["şagird", "məktəbli"], ["cavab", "yanıt"], ["çətin", "ağır"],
];
export const ANT: [string, string][] = [
  ["böyük", "kiçik"], ["uzun", "qısa"], ["isti", "soyuq"], ["gec", "tez"], ["ağ", "qara"], ["yaxşı", "pis"],
  ["güclü", "zəif"], ["sevinc", "kədər"], ["qalın", "nazik"], ["dərin", "dayaz"], ["ağır", "yüngül"],
  ["açıq", "qapalı"], ["gündüz", "gecə"], ["yuxarı", "aşağı"], ["şirin", "acı"], ["təmiz", "çirkli"],
  ["gənc", "qoca"], ["sürətli", "yavaş"], ["dolu", "boş"], ["işıq", "qaranlıq"], ["doğru", "yanlış"],
  ["gəlmək", "getmək"], ["almaq", "satmaq"], ["yaxın", "uzaq"], ["bahalı", "ucuz"], ["geniş", "dar"],
  ["çalışqan", "tənbəl"], ["cəsur", "qorxaq"], ["gözəl", "çirkin"],
];

export const WORDS = [
  "kitab", "məktəb", "qələm", "alma", "stol", "pəncərə", "çiçək", "günəş", "dəniz", "balıq", "ağac", "uşaq",
  "çörək", "ailə", "kompüter", "televizor", "meşə", "bulud", "külək", "nənə", "baba", "bacı", "qardaş",
  "mətbəx", "təyyarə", "velosiped", "dəftər", "müəllim", "şagird", "dostluq", "bahar", "payız", "yağış",
  "ulduz", "planet", "çay", "göl", "dağ", "bağça", "oyuncaq", "telefon", "güzgü", "pişik", "dovşan",
  "çanta", "xalça", "qapı", "hava", "torpaq", "qar", "yol", "ev",
];
export const AZ_LETTERS = "abcçdeəfgğhxıijkqlmnoöprsştuüvyz".split("");

export const ANALOGIES: [string, string, string, string][] = [
  ["Quş", "uçmaq", "Balıq", "üzmək"], ["Göz", "görmək", "Qulaq", "eşitmək"], ["Həkim", "xəstəxana", "Müəllim", "məktəb"],
  ["Əl", "əlcək", "Ayaq", "corab"], ["Kitab", "oxumaq", "Qələm", "yazmaq"], ["İnək", "buzov", "Qoyun", "quzu"],
  ["Alma", "meyvə", "Yerkökü", "tərəvəz"], ["Yay", "isti", "Qış", "soyuq"], ["Aşpaz", "yemək", "Dərzi", "paltar"],
  ["Diş", "fırça", "Saç", "daraq"], ["Böyük", "kiçik", "Uzun", "qısa"], ["Ağac", "meşə", "Gül", "bağ"],
  ["Su", "içmək", "Çörək", "yemək"], ["Papaq", "baş", "Ayaqqabı", "ayaq"], ["Pilot", "təyyarə", "Sürücü", "maşın"],
  ["Gəmi", "dəniz", "Təyyarə", "səma"], ["Mavi", "səma", "Yaşıl", "ot"], ["Gün", "həftə", "Ay", "il"],
  ["Qələm", "yazmaq", "Qayçı", "kəsmək"], ["Pişik", "miyovlamaq", "İt", "hürmək"], ["Saat", "vaxt", "Termometr", "temperatur"],
];

export const FACES = [
  { e: "👦", n: "Əli" }, { e: "👧", n: "Aysel" }, { e: "👨", n: "Murad" }, { e: "👩", n: "Leyla" },
  { e: "👴", n: "Rəşid" }, { e: "👵", n: "Sevil" }, { e: "🧔", n: "Kamran" }, { e: "👱‍♀️", n: "Nərmin" },
  { e: "🧒", n: "Elvin" }, { e: "👩‍🦰", n: "Günel" }, { e: "👨‍🦱", n: "Tural" }, { e: "👩‍🦳", n: "Zərifə" },
];

export const PLACES = ["🏠", "🏫", "🏥", "🌳", "⛪", "🏪", "🏰", "🎡"];

export const BIRDS: { e: string; n: string; p: [number, number, number][] }[] = [
  { e: "🐦", n: "Sərçə", p: [[2400, 0, 0.08], [2800, 0.12, 0.08], [2400, 0.24, 0.08], [3000, 0.36, 0.1]] },
  { e: "🦉", n: "Bayquş", p: [[300, 0, 0.4], [250, 0.5, 0.5]] },
  { e: "🐔", n: "Xoruz", p: [[600, 0, 0.15], [800, 0.2, 0.15], [1000, 0.4, 0.2], [700, 0.7, 0.3]] },
  { e: "🦆", n: "Ördək", p: [[500, 0, 0.2], [450, 0.28, 0.2]] },
  { e: "🕊️", n: "Göyərçin", p: [[400, 0, 0.3], [350, 0.35, 0.15], [400, 0.55, 0.3]] },
  { e: "🦜", n: "Tutuquşu", p: [[1500, 0, 0.1], [2000, 0.12, 0.1], [1200, 0.25, 0.15], [2200, 0.45, 0.1]] },
];

export const INSTR: { e: string; n: string; f: number; t: OscillatorType }[] = [
  { e: "🎹", n: "Piano", f: 262, t: "sine" },
  { e: "🎸", n: "Gitara", f: 330, t: "triangle" },
  { e: "🥁", n: "Nağara", f: 110, t: "square" },
  { e: "🎺", n: "Truba", f: 440, t: "sawtooth" },
  { e: "🎻", n: "Skripka", f: 523, t: "triangle" },
  { e: "🎷", n: "Saksofon", f: 349, t: "sawtooth" },
];

export const LAMPS = [
  { c: "#ef4444", f: 261 }, { c: "#3b82f6", f: 330 }, { c: "#22c55e", f: 392 },
  { c: "#eab308", f: 523 }, { c: "#a855f7", f: 440 }, { c: "#f97316", f: 349 },
];

export const SIMILAR: [string, string][] = [
  ["🙂", "🙃"], ["🍎", "🍅"], ["🐶", "🐺"], ["😀", "😃"], ["⭐", "🌟"], ["🌕", "🌝"],
  ["🍊", "🏀"], ["🐱", "🐯"], ["🔵", "🟦"], ["🕐", "🕑"],
];

export const ROOM = ["🛏️", "🛋️", "🪑", "🖼️", "🧸", "📚", "🪴", "💡", "🧦", "⏰", "🎒", "🎨", "🧩", "🚲", "🎸", "📺"];

export const COLOR_WORDS = [
  { n: "QIRMIZI", c: "#ef4444" }, { n: "MAVİ", c: "#3b82f6" }, { n: "YAŞIL", c: "#16a34a" },
  { n: "SARI", c: "#eab308" }, { n: "BƏNÖVŞƏYİ", c: "#a855f7" }, { n: "NARINCI", c: "#f97316" },
];
