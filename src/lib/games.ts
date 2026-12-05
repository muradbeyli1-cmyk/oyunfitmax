export type Skill = "dikkat" | "hafiza" | "gorsel" | "sozel" | "mantiq";

export const SKILL_ORDER: Skill[] = ["dikkat", "hafiza", "gorsel", "sozel", "mantiq"];

export const SKILLS: Record<
  Skill,
  { name: string; icon: string; color: string; soft: string; desc: string }
> = {
  dikkat: {
    name: "Diqqət",
    icon: "🎯",
    color: "#f97316",
    soft: "#ffedd5",
    desc: "Fokuslanma, davamlı və bölünmüş diqqət, reaksiya nəzarəti",
  },
  hafiza: {
    name: "Yaddaş",
    icon: "🧠",
    color: "#8b5cf6",
    soft: "#ede9fe",
    desc: "Vizual, eşitmə və qısamüddətli yaddaş gücü",
  },
  gorsel: {
    name: "Vizual Zəka",
    icon: "👁️",
    color: "#0ea5e9",
    soft: "#e0f2fe",
    desc: "Vizuallaşdırma, məkan qavrayışı, fiqurlarla düşünmə",
  },
  sozel: {
    name: "Sözlü Zəka",
    icon: "💬",
    color: "#10b981",
    soft: "#d1fae5",
    desc: "Söz bilgisi, söz axıcılığı, anlayışlaşdırma",
  },
  mantiq: {
    name: "Məntiq / Riyaziyyat",
    icon: "🧩",
    color: "#ec4899",
    soft: "#fce7f3",
    desc: "Məntiqi düşüncə, planlaşdırma, say və əməliyyat bacarığı",
  },
};

export type GameMeta = {
  key: string;
  name: string;
  skill: Skill;
  icon: string;
  abilities: string[];
  desc: string;
  how: string;
  pre: boolean; // məktəbəqədər uşaqlar üçün uyğundur (oxu/hesab tələb etmir)
  seconds: number; // təxmini oyun müddəti
};

function g(
  key: string,
  name: string,
  skill: Skill,
  icon: string,
  abilities: string[],
  desc: string,
  how: string,
  pre = false,
  seconds = 60,
): GameMeta {
  return { key, name, skill, icon, abilities, desc, how, pre, seconds };
}

export const GAMES: GameMeta[] = [
  // ───────── DİQQƏT ─────────
  g("deve-cuce", "Dəvə-Cücə", "dikkat", "🐫", ["Reaksiya nəzarəti", "Fokuslanma", "Bölünmüş diqqət"], "Dəvə çıxanda ayağa qalx, cücə çıxanda çömel. Amma fonun rənginə fikir ver!", "Fon YAŞIL olanda: Dəvə → ayağa qalx, Cücə → çömel. Fon QIRMIZI olanda qayda TƏRSİNƏDİR!", true, 45),
  g("renk-karmasasi", "Rəng Qarışıqlığı", "dikkat", "🎨", ["Bölünmüş diqqət", "Reaksiya nəzarəti", "Davamlı diqqət"], "Sözün yazıldığı rəngi tap – sözün özünə aldanma!", "Ekranda çıxan sözün MƏNASINA yox, YAZILDIĞI RƏNGƏ uyğun düyməni seç.", false, 45),
  g("kacan-top", "Qaçan Top", "dikkat", "⚽", ["Vizual diqqət", "Davamlı diqqət", "Fokuslanma"], "Hərəkət edən toplar arasında qırmızı işarələnmiş topları gözündən qaçırma.", "Əvvəlcə qırmızı toplara bax. Sonra hamısı eyni rəng olacaq. Topların hərəkəti dayananda qırmızı olanları tap.", true, 70),
  g("pes-pese", "Ardıcıl", "dikkat", "🔁", ["Davamlı diqqət", "Vizual tanıma", "Qısamüddətli yaddaş"], "Ardıcıl çıxan fiqurların əvvəlkilərlə eyni olub-olmadığını xatırla.", "Fiqur əvvəlki (aşağı səviyyələrdə 1 əvvəlki, yuxarı səviyyələrdə 2 əvvəlki) ilə eynidirsə «Eyni» düyməsinə bas.", true, 60),
  g("gozumden-kacmaz", "Gözümdən Yayınmaz", "dikkat", "🔍", ["Vizual diqqət", "Vizual skan etmə", "Müqayisə"], "Bir-birinə bənzəyən şəkillərin içində fərqli olanı tap.", "Cədvəldəki bütün şəkillər eynidir, yalnız biri fərqlidir. Onu tez tap və toxun.", true, 60),
  g("seker-kapmaca", "Konfet Qapmaca", "dikkat", "🍬", ["Vizual diqqət", "Say bacarığı"], "Ekrandakı konfetləri say, düzgün sayı seç.", "Yalnız soruşulan konfet növündən neçə dənə olduğunu say və cavabı seç.", true, 60),
  g("daginik-oda", "Dağınıq Otaq", "dikkat", "🛋️", ["Vizual diqqət", "Vizual izləmə", "Müqayisə"], "İki otağı müqayisə et və dəyişən əşyaları tap.", "Sağdakı otaqda soldakı otaqdan fərqli olan əşyaların hamısına toxun.", true, 70),
  g("esini-bul", "Cütünü Tap", "dikkat", "👯", ["Vizual diqqət", "Vizual skan etmə", "Müqayisə"], "Cədvəldəki eyni iki şəkli tap.", "Bütün şəkillər fərqlidir, yalnız ikisi eynidir. Hər ikisinə toxun.", true, 60),
  g("gorsel-dikkat", "Vizual Diqqət Təlimi", "dikkat", "👀", ["Vizual diqqət", "Vizual skan etmə", "Müqayisə"], "Bənzər hərflər arasında hədəf hərfi say.", "Cədvəldə hədəf hərfdən neçə dənə olduğunu say və düzgün rəqəmi seç.", false, 60),
  g("kosullu-ifadeler", "Şərti İfadələr", "dikkat", "🚦", ["Məntiqi düşüncə", "Planlaşdırma", "Davamlı diqqət"], "Şərtləri yadda saxla: «Əgər belə olsa, bu istiqamətə get».", "Yuxarıdakı qaydaya baxaraq çıxan işarəyə uyğun istiqamət oxunu seç.", false, 60),

  // ───────── YADDAŞ ─────────
  g("hafiza-kartlari", "Yaddaş Kartları", "hafiza", "📇", ["Vizual skan etmə", "Planlaşdırma", "Məkan yaddaşı"], "Kartları çevir və eyni cütləri tap.", "İki kart aç. Eyni olsalar açıq qalır. Bütün cütləri ən az səhvlə tap.", true, 90),
  g("ucan-kartlar", "Uçan Kartlar", "hafiza", "🪁", ["Qısamüddətli yaddaş", "Vizual diqqət", "Söz adlandırma"], "Ekrandan uçub keçən kartları yadda saxla.", "Uçan kartlara diqqətlə bax. Sonra göstərilmiş kartları bütün kartlar arasından seç.", false, 80),
  g("yuz-tanima", "Üz Tanıma", "hafiza", "🧑‍🤝‍🧑", ["Vizual yaddaş", "Sözlü yaddaş", "Vizual diqqət"], "İnsanların üzünü və adını yadda saxla.", "Üzlərə və adlara bax. Sonra göstərilən üzün adını seç.", false, 80),
  g("enstrumanlarim", "Alətlərim", "hafiza", "🎷", ["Vizual yaddaş", "Eşitmə yaddaşı", "Qərar vermə"], "Musiqi alətlərinin səsini və sıralamasını yadda saxla.", "Alətlərin çalma sırasını izlə və dinlə. Sonra eyni sıra ilə alətlərə toxun.", true, 80),
  g("gordum-gormedim", "Gördüm Görmədim", "hafiza", "🙈", ["Qısamüddətli yaddaş", "Davamlı diqqət", "Vizual yaddaş"], "Əvvəl göstərilən şəkilləri xatırla.", "Şəkillərə diqqətlə bax. Sonra çıxan şəkil əvvəl göstərilibsə «Gördüm», yoxsa «Görmədim» seç.", true, 80),
  g("sesli-rakamlar", "Səsli Rəqəmlər", "hafiza", "🔊", ["Qısamüddətli yaddaş", "Davamlı diqqət", "Eşitmə yaddaşı"], "Eşitdiyin rəqəmləri sırası ilə xatırla.", "Səslənən rəqəmləri diqqətlə dinlə, sonra eyni sırada (yuxarı səviyyələrdə TƏRSİNƏ) düymələrə bas.", false, 80),
  g("harita-animsama", "Xəritə Yadda Saxlama", "hafiza", "🗺️", ["Vizual yaddaş", "Məkan yaddaşı", "Uzunmüddətli yaddaş"], "Xəritədə yerlərin harada olduğunu xatırla.", "Binaların xəritədəki yerlərini yadda saxla. Sonra soruşulan binanın olduğu xananı göstər.", true, 80),
  g("desen-animsama", "Naxış Yadda Saxlama", "hafiza", "🔷", ["Məkan yaddaşı", "Qısamüddətli yaddaş"], "İşıqlanan xanaların sırasını yadda saxla.", "Xanaların hansı ardıcıllıqla yandığını izlə və eyni ardıcıllıqla toxun.", true, 70),
  g("renkli-lambalar", "Rəngli Lampalar", "hafiza", "💡", ["Qısamüddətli yaddaş", "Davamlı diqqət", "Eşitmə yaddaşı"], "Rəngli lampaların yanma ardıcıllığını təkrarla.", "Lampaların yanma sırasını izlə, səsləri dinlə, sonra eyni sırada lampalara toxun.", true, 70),
  g("kelime-hafizasi", "Söz Yaddaşı", "hafiza", "📝", ["Qısamüddətli yaddaş", "Sözlü yaddaş", "Davamlı diqqət"], "Göstərilən sözləri yadda saxla.", "Sözləri oxu və yadda saxla. Sonra siyahıdan göstərilmiş sözləri seç.", false, 80),
  g("kus-sesleri", "Quş Səsləri", "hafiza", "🐦", ["Vizual yaddaş", "Eşitmə yaddaşı", "Qərar vermə"], "Quşların səsini yadda saxla və səsi hansı quşun çıxardığını tap.", "Hər quşun səsini dinlə. Sonra eşitdiyin səsin hansı quşa aid olduğunu seç.", true, 80),
  g("ciz-bakalim", "Çək Görək", "hafiza", "✏️", ["Qısamüddətli yaddaş", "Vizuallaşdırma", "Vizual diqqət"], "Göstərilən yolu yadda saxla və təkrar çək.", "Nöqtələr arasındakı yola bax. Yoxa çıxandan sonra eyni yolu başlanğıcdan sonadək toxunaraq təkrarla.", true, 80),

  // ───────── VİZUAL ZƏKA ─────────
  g("aynalama", "Güzgüləmə", "gorsel", "🪞", ["Vizuallaşdırma", "Vizual diqqət", "Müqayisə"], "Fiqurun güzgüdəki əksini tap.", "Soldakı fiqurun güzgüdə (sağa doğru) necə göründüyünü seç.", true, 70),
  g("dondur-bul", "Fırlat Tap", "gorsel", "🔄", ["Vizuallaşdırma", "Vizual reaksiya", "Məntiqi düşüncə"], "Fiquru zehnində fırlat və nəticəni tap.", "Fiqur göstərilən bucaq qədər saat əqrəbi istiqamətində fırlansa necə görünər?", true, 70),
  g("sag-el-sol-el", "Sağ Əl Sol Əl", "gorsel", "🖐️", ["Vizuallaşdırma", "Vizual diqqət", "Əqli yürütmə"], "Topun adamın hansı əlində olduğunu tap.", "Adamın üzü sənə, ya da arxası sənə dönə bilər. Top onun SAĞ, yoxsa SOL əlindədir?", false, 50),
  g("eksik-parcayi-bul", "Əskik Parçanı Tap", "gorsel", "🧱", ["Vizuallaşdırma", "Vizual diqqət", "Əqli yürütmə"], "Cədvəldəki qanunauyğunluğu tap və əskik parçanı seç.", "Hər sətir və sütunda fiqurlar müəyyən qanunla düzülüb. Sualın yerinə nə gələr?", true, 80),
  g("karmasik-sekiller", "Mürəkkəb Fiqurlar", "gorsel", "🔺", ["Vizuallaşdırma", "Vizual diqqət", "Əqli yürütmə"], "Üst-üstə düşmüş fiqurların içində gizlənənləri tap.", "Mürəkkəb şəkildə hansı fiqur YOXDUR? Onu seç.", true, 80),
  g("kuleler", "Qüllələr", "gorsel", "🏙️", ["Vizuallaşdırma", "Vizual diqqət", "Məkan qavrayışı"], "Qüllələrə yandan baxanda nə görünəcəyini təsəvvür et.", "Yuxarıdan baxış cədvəlində rəqəm qüllənin hündürlüyünü göstərir. Qarşıdan baxanda hansı siluet görünər?", true, 80),
  g("kup-sayisi", "Kub Sayı", "gorsel", "🧊", ["Əqli yürütmə", "Məkan qavrayışı", "Say bacarığı"], "Şəkildəki kubların sayını tap.", "Kublar üst-üstə və yan-yana yığılıb. Görünməyən kubları da nəzərə alaraq ümumi sayı seç.", true, 80),
  g("tangram", "Tanqram", "gorsel", "🧩", ["Vizuallaşdırma", "Planlaşdırma", "Qərar vermə"], "Parçaları birləşdirib fiquru tamamla.", "Parçanı seç, lazım olsa fırlat və lövhədə boş xanalara yerləşdir. Bütün lövhə dolmalıdır.", true, 150),

  // ───────── SÖZLÜ ZƏKA ─────────
  g("gorsel-tanimlama", "Vizual Təsvir", "sozel", "📖", ["Anlayışlaşdırma", "Vizual diqqət", "Davamlı diqqət"], "Təsviri oxu və haqqında danışılan şəkli tap.", "Mətndə təsvir olunan əşyanı şəkillər arasından seç.", false, 70),
  g("bul-bakalim", "Tap Görək", "sozel", "🌫️", ["Vizual tanıma", "Anlayışlaşdırma", "Vizual diqqət"], "Bulanıq şəkli tanı və adını tap.", "Bulanıq şəkilin nə olduğunu təxmin et və düzgün adı seç.", true, 70),
  g("es-anlam-zit-anlam", "Sinonim Antonim", "sozel", "🔤", ["Söz axıcılığı", "Söz bilgisi"], "Sözün mənaca yaxın və ya əks olanını tap.", "Verilən sözün sinonimini (mənaca yaxını) ya da antonimini (əksini) seç.", false, 70),
  g("kelimeyi-tamamla", "Sözü Tamamla", "sozel", "✍️", ["Söz bilgisi", "Söz axıcılığı", "Əqli yürütmə"], "Əskik hərfləri tapıb sözü tamamla.", "Sözdəki boş yerə düşən hərf(lər)i seç.", false, 70),
  g("kelimeyi-bul", "Sözü Tap", "sozel", "🔠", ["Söz bilgisi", "Vizual skan etmə", "Anlayışlaşdırma"], "Qarışıq hərflərdən məna daşıyan sözü tap.", "Hərflər qarışdırılıb. Onlardan düzələn sözü seç.", false, 70),
  g("adlandirma", "Adlandırma", "sozel", "🏷️", ["Söz bilgisi", "Söz axıcılığı", "Əqli yürütmə"], "Şəkildəki əşyanın adını tap.", "Göstərilən şəkilin düzgün adını seç.", true, 60),
  g("siniflandirma", "Təsnifat", "sozel", "🗂️", ["Söz bilgisi", "Anlayışlaşdırma", "Bölünmüş diqqət"], "Fərqli qrupa aid olanı tap.", "Şəkillərdən üçü eyni qrupdandır (məsələn, meyvə). Hansı artıqdır?", true, 60),
  g("iliskiyi-bul", "Əlaqəni Tap", "sozel", "🔗", ["Anlayışlaşdırma", "Müqayisə", "Bölünmüş diqqət"], "Sözlər arasındakı əlaqəni tapıb analogiyanı tamamla.", "«A : B = C : ?» Birinci cütdəki əlaqə ikinci cütdə də eynidir. Sualın yerinə nə gəlir?", false, 70),

  // ───────── MƏNTİQ / RİYAZİYYAT ─────────
  g("uzay-yolculugu", "Kosmos Səyahəti", "mantiq", "🚀", ["Riyaziyyat bacarığı", "Qərar vermə", "İşləmə sürəti"], "Hesabla və raketi planetə çatdır.", "Hər məsələni tez həll et: düzgün cavab raketi irəli aparır.", false, 60),
  g("onu-bul", "10-u Tap", "mantiq", "🔟", ["Riyaziyyat bacarığı", "Planlaşdırma", "Vizual diqqət"], "Cəmi 10 edən rəqəmləri tap.", "Cədvəldən toplamı düz 10 edən xanalar qrupunu seç.", false, 80),
  g("sayilari-sirala", "Ədədləri Sırala", "mantiq", "🔢", ["Vizual skan etmə", "Müqayisə", "Planlaşdırma"], "Ədədləri kiçikdən böyüyə doğru toxun.", "Ən kiçik ədəddən başlayaraq böyüyə doğru bütün ədədlərə sırası ilə toxun.", false, 70),
  g("islemi-dogrula", "Əməliyyatı Yoxla", "mantiq", "✅", ["Riyaziyyat bacarığı", "Qərar vermə", "İşləmə sürəti"], "Verilən əməliyyatın doğru olub-olmadığını yoxla.", "Ekrandakı bərabərlik doğrudursa «Doğru», yanlışdırsa «Yanlış» seç.", false, 45),
  g("iliskisel-operatorler", "Müqayisə Operatorları", "mantiq", "⚖️", ["Məntiqi düşüncə", "Riyaziyyat bacarığı", "Müqayisə"], "İki ifadəni müqayisə et: <, = və ya >.", "Soldakı və sağdakı ifadələrin nəticəsini hesabla, düzgün müqayisə işarəsini seç.", false, 60),
  g("islemi-bul", "Əməliyyatı Tap", "mantiq", "➕", ["Riyaziyyat bacarığı", "Məntiqi düşüncə", "Qərar vermə"], "Əskik əməliyyat işarəsini tap.", "Bərabərliyin doğru olması üçün boşluğa hansı əməliyyat işarəsi gəlməlidir?", false, 60),
  g("tek-mi-cift-mi", "Tək yoxsa Cüt", "mantiq", "🎲", ["Vizual skan etmə", "Planlaşdırma", "Müqayisə"], "Ədədin və ya əməliyyat nəticəsinin tək-cüt olduğunu tez müəyyən et.", "Ekrandakı ədəd (və ya ifadənin nəticəsi) tək, yoxsa cütdür?", false, 45),
  g("mantik-toplari", "Məntiq Topları", "mantiq", "🔮", ["Əqli yürütmə", "Planlaşdırma", "Vizuallaşdırma"], "Topları rənglərinə görə probirkalara ayır.", "Topu seç, sonra yerləşdirmək istədiyin probirkaya toxun. Yalnız boş yerə və ya eyni rəngli topun üstünə qoymaq olar.", true, 150),
];

export const GAME_MAP: Record<string, GameMeta> = Object.fromEntries(GAMES.map((x) => [x.key, x]));

/** Zəka (səviyyə təyini) testi: hər bacarıq sahəsindən bir oyun. Oxuma bilməyən uşaqlar üçün şəkilli oyunlar seçilir. */
export function testGames(age: number): string[] {
  return age < 6
    ? ["gozumden-kacmaz", "hafiza-kartlari", "eksik-parcayi-bul", "siniflandirma", "mantik-toplari"]
    : ["renk-karmasasi", "hafiza-kartlari", "eksik-parcayi-bul", "es-anlam-zit-anlam", "uzay-yolculugu"];
}

export const AVATARS = ["🦊", "🐼", "🦁", "🐯", "🐵", "🐸", "🐧", "🦄", "🐶", "🐱", "🐰", "🐻", "🐨", "🦉", "🐙", "🚀"];
