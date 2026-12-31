// The page's words in 18 languages. The device language decides; the menu at the top can change it.
// Order: title 1, line 1, title 2, line 2, title 3, line 3, free line, Support, Privacy, Ladakh, Pangong Lake, "Language"
// {km} {lake} {top} become numbers written the way that language writes them. ~ is a space that never breaks.
(() => {
  const T = {
    en: ['English', 'Ride the real Ladakh', '{km} of true mountain road, on your phone.', 'Beside Pangong Lake', 'Blue water at {lake}, and bare mountains all around.', 'Up to Umling~La', '{top}, on one of the highest roads in the world.', 'Free to download. Your first bike is free.', 'Support', 'Privacy', 'Ladakh', 'Pangong Lake', 'Language'],
    es: ['Español', 'Recorre el Ladakh real', '{km} de carretera de montaña auténtica, en tu móvil.', 'Junto al lago Pangong', 'Agua azul a {lake} y montañas desnudas alrededor.', 'Hasta Umling~La', '{top}, en una de las carreteras más altas del mundo.', 'Descarga gratis. Tu primera moto es gratis.', 'Ayuda', 'Privacidad', 'Ladakh', 'Lago Pangong', 'Idioma'],
    pt: ['Português', 'Pilote no Ladakh de verdade', '{km} de estrada de montanha real, no seu celular.', 'À beira do lago Pangong', 'Água azul a {lake} e montanhas áridas por todos os lados.', 'Até Umling~La', '{top}, em uma das estradas mais altas do mundo.', 'Download grátis. Sua primeira moto é grátis.', 'Suporte', 'Privacidade', 'Ladakh', 'Lago Pangong', 'Idioma'],
    fr: ['Français', 'Roulez dans le vrai Ladakh', '{km} de vraies routes de montagne, sur votre téléphone.', 'Au bord du lac Pangong', 'Une eau bleue à {lake}, entourée de montagnes nues.', 'Jusqu’à Umling~La', '{top}, sur l’une des plus hautes routes du monde.', 'Téléchargement gratuit. Votre première moto est offerte.', 'Aide', 'Confidentialité', 'Ladakh', 'Lac Pangong', 'Langue'],
    de: ['Deutsch', 'Fahr durchs echte Ladakh', '{km} echte Bergstraße, auf deinem Handy.', 'Am Pangong-See entlang', 'Blaues Wasser auf {lake} und ringsum kahle Berge.', 'Hinauf zum Umling~La', '{top}, auf einer der höchsten Straßen der Welt.', 'Kostenloser Download. Dein erstes Motorrad ist gratis.', 'Hilfe', 'Datenschutz', 'Ladakh', 'Pangong-See', 'Sprache'],
    it: ['Italiano', 'Guida nel vero Ladakh', '{km} di vera strada di montagna, sul tuo telefono.', 'Lungo il lago Pangong', 'Acqua blu a {lake} e montagne spoglie tutt’intorno.', 'Fino a Umling~La', '{top}, su una delle strade più alte del mondo.', 'Download gratis. La prima moto è gratis.', 'Assistenza', 'Privacy', 'Ladakh', 'Lago Pangong', 'Lingua'],
    nl: ['Nederlands', 'Rij door het echte Ladakh', '{km} echte bergweg, op je telefoon.', 'Langs het Pangongmeer', 'Blauw water op {lake}, met kale bergen rondom.', 'Omhoog naar Umling~La', '{top}, op een van de hoogste wegen ter wereld.', 'Gratis te downloaden. Je eerste motor is gratis.', 'Hulp', 'Privacy', 'Ladakh', 'Pangongmeer', 'Taal'],
    pl: ['Polski', 'Przejedź prawdziwy Ladakh', '{km} prawdziwej górskiej drogi w twoim telefonie.', 'Nad jeziorem Pangong', 'Błękitna woda na {lake}, a wokół nagie góry.', 'Aż na Umling~La', '{top}, na jednej z najwyższych dróg świata.', 'Pobierz za darmo. Pierwszy motocykl gratis.', 'Pomoc', 'Prywatność', 'Ladakh', 'Jezioro Pangong', 'Język'],
    tr: ['Türkçe', 'Gerçek Ladakh’ta sür', 'Telefonunda {km} gerçek dağ yolu.', 'Pangong Gölü kıyısında', '{lake} yükseklikte mavi su, dört bir yanda çıplak dağlar.', 'Umling~La’ya kadar', '{top}, dünyanın en yüksek yollarından birinde.', 'İndirmesi ücretsiz. İlk motosikletin ücretsiz.', 'Destek', 'Gizlilik', 'Ladakh', 'Pangong Gölü', 'Dil'],
    ru: ['Русский', 'Прокатись по настоящему Ладакху', '{km} настоящих горных дорог в твоём телефоне.', 'Вдоль озера Пангонг', 'Синяя вода на высоте {lake} и голые горы вокруг.', 'Вверх, на Umling~La', '{top}, одна из самых высоких дорог в мире.', 'Скачать можно бесплатно. Первый мотоцикл тоже бесплатный.', 'Поддержка', 'Конфиденциальность', 'Ладакх', 'Озеро Пангонг', 'Язык'],
    ar: ['العربية', 'انطلق في لاداخ الحقيقية', '{km} من الطرق الجبلية الحقيقية على هاتفك.', 'بجانب بحيرة بانغونغ', 'مياه زرقاء على ارتفاع {lake}، وجبال جرداء من كل جانب.', 'صعودًا إلى Umling~La', '{top}، على أحد أعلى الطرق في العالم.', 'التحميل مجاني، وأول دراجة مجانية.', 'الدعم', 'الخصوصية', 'لاداخ', 'بحيرة بانغونغ', 'اللغة'],
    id: ['Indonesia', 'Jelajahi Ladakh yang asli', '{km} jalan pegunungan nyata, di ponselmu.', 'Di tepi Danau Pangong', 'Air biru di ketinggian {lake}, dikelilingi gunung gersang.', 'Naik ke Umling~La', '{top}, di salah satu jalan tertinggi di dunia.', 'Gratis diunduh. Motor pertamamu gratis.', 'Bantuan', 'Privasi', 'Ladakh', 'Danau Pangong', 'Bahasa'],
    vi: ['Tiếng Việt', 'Chạy xe giữa Ladakh thật', '{km} đường núi có thật, ngay trên điện thoại.', 'Bên hồ Pangong', 'Nước xanh ở độ cao {lake}, núi trọc bao quanh.', 'Lên tới Umling~La', '{top}, trên một trong những con đường cao nhất thế giới.', 'Tải miễn phí. Chiếc xe đầu tiên cũng miễn phí.', 'Hỗ trợ', 'Quyền riêng tư', 'Ladakh', 'Hồ Pangong', 'Ngôn ngữ'],
    th: ['ไทย', 'ขี่ไปใน<br>ลาดักห์ของจริง', 'ถนนภูเขาจริง {km} บนมือถือของคุณ', 'เลียบทะเลสาบ<br>ปันกอง', 'ผืนน้ำสีฟ้าที่ความสูง {lake} ล้อมรอบด้วยภูเขาโล่ง', 'ขึ้นสู่ Umling~La', '{top} บนหนึ่งในถนนที่สูงที่สุดในโลก', 'ดาวน์โหลดฟรี มอเตอร์ไซค์คันแรกก็ฟรี', 'ช่วยเหลือ', 'ความเป็นส่วนตัว', 'ลาดักห์', 'ทะเลสาบปันกอง', 'ภาษา'],
    ja: ['日本語', '本物の<wbr>ラダックを<wbr>走ろう', '{km}の実在する山道を、スマホで。', 'パンゴン湖の<wbr>ほとりへ', '標高{lake}の青い湖と、まわりを囲む岩山。', 'Umling~Laの<wbr>頂へ', '標高{top}。世界でもっとも高い道路のひとつ。', 'ダウンロード無料。最初のバイクも無料。', 'サポート', 'プライバシー', 'ラダック', 'パンゴン湖', '言語'],
    ko: ['한국어', '진짜 라다크를 달리다', '실제 산악 도로 {km}를 스마트폰에서.', '판공 호수를 따라', '해발 {lake}의 푸른 호수와 사방의 민둥산.', 'Umling~La 정상까지', '해발 {top}, 세계에서 가장 높은 도로 중 하나.', '다운로드 무료. 첫 바이크도 무료.', '지원', '개인정보 보호', '라다크', '판공 호수', '언어'],
    'zh-Hans': ['简体中文', '骑行<wbr>真实的拉达克', '{km}真实山路，尽在手机。', '沿着<wbr>班公湖骑行', '海拔{lake}的蓝色湖水，四周是光秃的群山。', '登上<wbr>Umling~La', '海拔{top}，世界上最高的公路之一。', '免费下载，第一辆摩托车也免费。', '支持', '隐私', '拉达克', '班公湖', '语言'],
    'zh-Hant': ['繁體中文', '騎進<wbr>真實的拉達克', '{km}真實山路，盡在手機。', '沿著<wbr>班公湖騎行', '海拔{lake}的藍色湖水，四周是光禿的群山。', '登上<wbr>Umling~La', '海拔{top}，世界上最高的公路之一。', '免費下載，第一輛摩托車也免費。', '支援', '隱私權', '拉達克', '班公湖', '語言'],
  };
  const SHAPE = { fr: 126.5 / 40, tr: 151.3 / 40, ja: 108.85 / 40, ko: 129.7 / 40, 'zh-Hans': 108.85 / 40, 'zh-Hant': 108.85 / 40 }; // Apple's badge, width to height
  const find = tag => { const t = String(tag).toLowerCase(); if (/^zh/.test(t)) return /hant|tw|hk|mo/.test(t) ? 'zh-Hant' : 'zh-Hans'; const l = t.split(/[-_]/)[0]; return l === 'in' ? 'id' : T[l] ? l : null; };
  const kept = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
  const asked = new URLSearchParams(location.search).get('lang');
  const first = [asked, kept(), ...(navigator.languages || [navigator.language])].filter(Boolean).map(find).find(Boolean) || 'en';
  const $$ = q => [...document.querySelectorAll(q)], root = document.documentElement;

  const show = l => {
    const w = T[l], num = (n, unit) => { try { return new Intl.NumberFormat(l, { style: 'unit', unit, unitDisplay: 'short', numberingSystem: 'latn' }).format(n).replace(/ /g, '\u00a0'); } catch { return n + (unit === 'meter' ? '\u00a0m' : '\u00a0km'); } };
    const say = s => s.replace('{km}', num(970, 'kilometer')).replace('{lake}', num(4225, 'meter')).replace('{top}', num(5798, 'meter')).replace(/~/g, '\u00a0');
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('.copy h1,.copy h2').forEach((e, i) => { e.innerHTML = say(w[1 + i * 2]); }); $$('.copy p').forEach((e, i) => { e.textContent = say(w[2 + i * 2]); });
    document.querySelector('.stores p').textContent = w[7]; $$('footer a').forEach((e, i) => { e.textContent = w[8 + i]; });
    $$('nav a').forEach((e, i) => { const b = document.createElement('b'); b.textContent = num([3500, 4225, 5798][i], 'meter'); const s = e.firstElementChild; s.textContent = [w[10], w[11], 'Umling La'][i] + ' '; s.append(b); });
    // Apple has no Arabic badge; its rule then is the English one
    const [a, g] = $$('.stores img'); a.src = l === 'en' || l === 'ar' ? 'apple.svg' : `badges/apple-${l}.svg`; g.src = l === 'en' ? 'google.png' : `badges/google-${l}.png`;
    const r = SHAPE[l] || 119.66 / 40; a.width = Math.round(r * 60); a.parentNode.style.setProperty('--r', r); g.parentNode.style.setProperty('--r', 3.36);
    pick.value = l; pick.setAttribute('aria-label', w[12]);
  };
  const pick = document.querySelector('#lang'); for (const l in T) { const o = new Option(T[l][0], l); o.lang = l; pick.add(o); }
  pick.addEventListener('change', () => { try { localStorage.setItem('lang', pick.value); } catch { } show(pick.value); });
  show(first);
})();
