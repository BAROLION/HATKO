/* HATKO Sport landing — behaviour */
(function () {
  'use strict';

  /* ---------- config: edit contact numbers here ---------- */
  var CONFIG = {
    phone: '+902128018881',          // tel: link (sales office, İstanbul)
    phoneDisplay: '+90 212 801 88 81',
    email: 'inquiry@hatkosport.com',
    whatsapp: ''                     // e.g. '+998901234567'; leave empty to hide the WhatsApp button
  };

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conn = navigator.connection || {};
  var lite = !!(conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 && window.matchMedia('(pointer: coarse)').matches));
  if (lite) doc.classList.add('lite');
  if (reduceMotion) doc.classList.add('reduce');

  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } }

  /* ---------- i18n ---------- */
  var I18N = {
    en: {
      'meta.title': 'HATKO Sport · Artificial turf and Hybridgrass manufacturer',
      'meta.desc': 'HATKO makes artificial turf and Hybridgrass in its own plant in Türkiye. Four UEFA finals, 2021–2024, were played on HATKO Hybridgrass. FIFA, FIH, ITF and World Athletics licensed.',
      'ct.copied': 'Number copied',
      'ct.copyfail': 'Could not copy. Select the number by hand.',
      'lang.label': 'Language',
      'c.trk': 'Türkiye', 'c.al': 'Albania', 'c.pl': 'Poland', 'c.es': 'Spain', 'c.hu': 'Hungary', 'c.sn': 'Senegal',
      'hero.play': 'Play the photos',
      'mail.subject': 'HATKO: project request',
      'mail.body': 'Hello HATKO,\n\nProject type:\nCity, country:\nApproximate area (m²):\nTimeline:\nName and phone / WhatsApp:\n',
      'v.sen': 'Senegal Stadium'
    },
    tr: {
      'meta.title': 'HATKO Sport · Suni çim ve Hybridgrass üreticisi',
      'meta.desc': "HATKO, suni çimi ve Hybridgrass'ı Türkiye'deki kendi fabrikasında üretir. 2021–2024 arasında dört UEFA finali HATKO Hybridgrass üzerinde oynandı. FIFA, FIH, ITF ve World Athletics lisanslı.",
      'lang.label': 'Dil',
      'skip': 'İçeriğe geç',
      'nav.label': 'Ana menü', 'nav.menu': 'Menü',
      'nav.hybrid': 'Hybridgrass', 'nav.solutions': 'Çözümler', 'nav.factory': 'Fabrika', 'nav.refs': 'Referanslar', 'nav.faq': 'SSS', 'nav.contact': 'İletişim',
      'tk.1': "2009'dan beri FIFA lisanslı", 'tk.2': 'FIH · ITF · World Athletics', 'tk.3': "Osmaniye'de kendi fabrikamız", 'tk.4': 'Yılda 6 milyon m²', 'tk.5': '400 FIFA sertifikalı saha', 'tk.6': '100 ülkeye ihracat', 'tk.7': "2006'dan beri",
      'hero.title': 'Dört UEFA finali <span class="accent">bizim çimimizde oynandı.</span>',
      'hero.lead': "HATKO, suni çimi ve Hybridgrass'ı Türkiye'deki kendi fabrikasında üretiyor: Türkiye ve BDT'deki stadyumlar, okullar, belediyeler ve bahçeler için.",
      'cta.call': 'Satış ofisini arayın', 'cta.refs': 'Referansları görün',
      'finals.title': "UEFA finallerinde HATKO Hybridgrass",
      'cta.write': 'Yazılı talep gönderin', 'cta.writeshort': 'Yaz', 'cta.callshort': 'Ara',
      'hero.pause': 'Fotoğrafları durdur', 'hero.play': 'Fotoğrafları oynat',
      'dr.title': 'Ne inşa ediyorsunuz?', 'dr.1': 'Maç ve antrenman sahaları için Hybridgrass ve FIFA suni çim', 'dr.2': 'Mini sahalar, çok amaçlı ve tenis kortları, koşu pistleri', 'dr.3': 'Bahçeler, oteller, teraslar ve kent yeşili; her ölçekte',
      'fac.certs': "Sertifikaları hatkosport.com'da görün", 'why.src': "Rakamlar: HATKO, hatkohybridgrass.com",
      'mail.subject': 'HATKO: proje talebi',
      'mail.body': 'Merhaba HATKO,\n\nProje türü:\nŞehir, ülke:\nYaklaşık alan (m²):\nZamanlama:\nAd ve telefon / WhatsApp:\n',
      'v.ataturk': 'Atatürk Olimpiyat Stadyumu', 'v.airalb': 'Air Albania Stadyumu', 'v.gdansk': 'Gdańsk Stadyumu', 'v.tott': 'Tottenham Hotspur Stadyumu', 'v.psv': 'Philips Stadyumu, PSV', 'v.metro': 'Metropolitano Stadyumu', 'v.sofi': 'SoFi Stadyumu', 'v.kisv': 'Várkert Stadyumu, Kisvárda', 'v.sen': 'Senegal Stadyumu',
      'v.cotanak': 'Çotanak Stadyumu', 'v.kocaeli': 'Kocaeli Stadyumu', 'v.hatay': 'Hatay Atatürk Stadyumu', 'v.sakarya': 'Sakarya Atatürk Stadyumu', 'v.eryaman': 'Eryaman Stadyumu', 'v.wembley': 'Wembley Stadyumu', 'v.anfield': 'Anfield', 'v.princ': 'Principality Stadyumu',
      'fs.title': 'Üst üste dört final, hepsi HATKO Hybridgrass üzerinde.', 'fs.a21': 'Gdańsk Stadyumu', 'fs.a22': 'Air Albania Stadyumu', 'fs.a23': 'Atatürk Olimpiyat Stadyumu', 'fs.a24': 'Wembley Stadyumu',
      'f.s21': 'AL · Gdańsk', 'f.s22': 'KL · Tiran', 'f.s23': 'ŞL · İstanbul', 'f.s24': 'ŞL · Londra',
      'sol.c.alt': 'HATKO Multi Sport kırmızı, beyaz ve yeşil kort çiminin yakın çekimi', 'sol.c.cap': 'kort çimi, yakın çekim', 'sol.l.alt': 'HATKO Ibiza peyzaj çimi örneği ve liflerinin yakın görüntüsü', 'sol.l.cap': 'peyzaj çimi',
      'sol.illus': 'Temsili fotoğraf', 'ref.photos': 'HATKO sahaları',
      'fac.alt': "HATKO'nun Osmaniye'deki fabrikasının havadan görünümü", 'fac.pname': 'HATKO fabrikası', 'fac.place': 'Osmaniye Organize Sanayi Bölgesi, Türkiye',
      'x.alt': 'Elde tutulan kesilmiş doğal çim örneği: çim, kökleri ve toprak görünüyor', 'x.sample': 'Doğal çim örneği',
      'x.note': "Hybridgrass bunu korur: yüzeyde gerçek çim, onu tutan HATKO lifleri ve %50'den fazla açık bir taban; kökler tabanın içinden büyür.",
      'f.uel': 'UEFA Avrupa Ligi', 'f.uecl': 'UEFA Konferans Ligi', 'f.ucl': 'UEFA Şampiyonlar Ligi',
      'f.v21': 'Gdańsk Stadyumu, Polonya', 'f.v22': 'Air Albania Stadyumu, Tiran', 'f.v23': 'Atatürk Olimpiyat Stadyumu, İstanbul', 'f.v24': 'Wembley Stadyumu, Londra',
      'why.title': 'Doğal çim yıpranır. Hybridgrass oynamaya devam eder.',
      'why.lead': "Tek başına doğal saha tam bir sezonu zor taşır. Hybridgrass yüzeyde gerçek çimi tutar ve onu HATKO'nun sentetik halısıyla sabitler.",
      'why.p1t': 'Yoğun fikstür sahayı çıplak bırakır', 'why.p1': 'Kale önleri ve orta saha, sezon bitmeden çimini kaybeder.',
      'why.p2t': 'Üst düzey futbol gerçek çim ister', 'why.p2': 'En büyük maçlar doğal zeminde oynanır; orada yalnızca suni çim bir seçenek değildir.',
      'why.p3t': 'Her yenileme maç günü kaybettirir', 'why.p3': 'Yıpranmış sahayı yeniden çimlendirmek stadyumu kullanım dışı bırakır.',
      'why.ans': "HATKO'nun cevabı",
      'why.f1': "Doğal çim, patentli tabanı %50'den fazla açık olan sentetik bir halının içinden büyür; kökler tabanın altına tutunur.",
      'why.f2': 'Yılda 1.000 saate kadar oyun.',
      'why.f3': "FIFA'nın doğal oyun zeminleri için Kalite Programı kapsamında.",
      'why.f4': 'Yerinde ekimle 5–7 günde, hazır yetiştirilmiş çimle 2–3 günde kurulur.',
      'x.title': "Hybridgrass kesiti: doğal çim yaprakları ve HATKO sentetik lifleri, %50'den fazla açık bir tabanın üzerinde; kökler tabandan geçerek kum kök bölgesine uzanır.",
      'x.cap': 'Hybridgrass nasıl yapılır',
      'x.1': 'Doğal çim yaprağı', 'x.2': 'HATKO sentetik lifi', 'x.3': "Taban, %50'den fazla açık", 'x.4': 'Tabandan geçen kökler', 'x.5': 'Kum kök bölgesi',
      'sol.title': 'Tek üretici, üç tür proje.',
      'sol.lead': 'Kendinizinkini seçin. Her sistem aynı fabrikadan ve aynı lisanslarla gelir.',
      'sol.t1': 'Stadyumlar ve kulüpler', 'sol.t2': 'Okullar ve belediyeler', 'sol.t3': 'Peyzaj',
      'sol.s.h': 'Maç sahaları ve antrenman tesisleri',
      'sol.s.p': 'Ana saha için Hybridgrass; antrenman ve yardımcı sahalar için FIFA Quality ve Quality Pro suni çim.',
      'sol.s.l': 'FIFA Quality · FIFA Quality Pro · UEFA finalleri 2021–2024',
      'sol.cta': 'Projenizi konuşalım',
      'sol.c.h': 'Mini sahalar, kortlar ve pistler',
      'sol.c.p': 'Okul ve belediye futbol sahaları, çok amaçlı ve tenis kortları, hokey sahaları ve atletizm zeminleri.',
      'sol.c.ni': 'Dolgusuz', 'sol.c.l': 'FIFA · ITF · FIH · World Athletics lisanslı sistemler',
      'sol.l.h': 'Bahçeler, avlular ve kamusal alanlar',
      'sol.l.p': 'Özel bahçeler, oteller, teraslar ve kent peyzajı için dekoratif suni çim; dört mevsim yeşil.',
      'sol.l.l': "HATKO'nun FIFA sahalarıyla aynı Osmaniye fabrikasında üretilir",
      'fac.title': "Kendimiz üretiyoruz, Osmaniye'de.",
      'fac.lead': "HATKO bir üreticidir, aracı değil. İplik, güney Türkiye'deki kendi fabrikamızda çime dönüşür ve 100 ülkedeki sahalara gider.",
      'fac.c1': 'yıllık çim üretim kapasitesi', 'fac.c2': "Osmaniye Organize Sanayi Bölgesi'ndeki fabrika", 'fac.c3': 'dört kıtada FIFA sertifikalı saha',
      'fac.lic': 'Uluslararası federasyonlarca lisanslı',
      'fac.iso': 'Kalite ve güvenlik: ISO 9001, ISO 14001, OHSAS 18001, TS EN 1177.',
      'fac.l1': "2009'dan beri", 'fac.wa': 'World Athletics', 'fac.l2': "2013'ten beri (IAAF)", 'fac.l3': "2014'ten beri",
      'jr.title': 'İlk aramadan ilk maça.',
      'jr.lead': 'HATKO anahtar teslim çalışır: tasarım, üretim, kurulum ve bakım tek firmadan.',
      'jr.1t': 'Arama', 'jr.1': 'Satış ofisine proje türünü, şehri ve yaklaşık alanı söyleyin.',
      'jr.2t': 'Tasarım', 'jr.2': 'HATKO sporunuza, kullanım yoğunluğuna ve sahanıza uygun sistemi seçer.',
      'jr.3t': 'Üretim', 'jr.3': 'Çiminiz Osmaniye fabrikasında üretilir.',
      'jr.4t': 'Kurulum', 'jr.4': 'Hybridgrass ekimle 5–7 günde, hazır çimle 2–3 günde serilir.',
      'jr.5t': 'Bakım', 'jr.5': 'Teslim sonrası bakım, zemini maç seviyesinde tutar.',
      'of.title': 'Anahtar teslim, çimi üreten fabrikadan.',
      'of.p': 'Fiyat listesi yoktur: maliyet sisteme, alana ve sahaya bağlıdır. Satış ofisi projeniz için hesaplar.',
      'ref.title': 'Size yakın sahalarda oynanıyor.',
      'ref.lead': "HATKO 100 ülkeye ihracat yapıyor ve 202 referans listeliyor. Bunlar bölgenizdekiler ve dünyanın tanıdığı stadyumlar.",
      'ref.r1': 'Orta Asya ve BDT', 'ref.r2': 'Türkiye', 'ref.r3': 'Avrupa ve dünya',
      'ref.pakh': 'Pakhtakor Merkez Stadyumu', 'ref.uzfa': 'Özbekistan Futbol Federasyonu Teknik Merkezi', 'ref.ashg': 'Aşkabat Stadyumu', 'ref.dush': 'Dushanbe Arena', 'ref.tjff': 'Futbol Federasyonu Teknik Merkezi', 'ref.dolon': 'Dolon Omurzakov Stadyumu', 'ref.karakol': 'Karakol Merkez Stadyumu', 'ref.tofiq': 'Tofiq Bahramov Cumhuriyet Stadyumu', 'ref.zenit': 'FC Zenit antrenman sahası',
      'c.trk': 'Türkiye', 'c.al': 'Arnavutluk', 'c.pl': 'Polonya', 'c.es': 'İspanya', 'c.hu': 'Macaristan', 'c.sn': 'Senegal',
      'c.uz': 'Özbekistan', 'c.tm': 'Türkmenistan', 'c.tj': 'Tacikistan', 'c.kg': 'Kırgızistan', 'c.az': 'Azerbaycan', 'c.ru': 'Rusya', 'c.en': 'İngiltere', 'c.wa': 'Galler', 'c.nl': 'Hollanda', 'c.us': 'ABD',
      'ref.ucl23': 'ŞL finali 2023', 'ref.ucl24': 'ŞL finali 2024', 'ref.uecl22': 'KL finali 2022', 'ref.uel21': 'AL finali 2021',
      'ref.foot': "Kaynak: hatkosport.com ve hatkohybridgrass.com'daki HATKO referans listeleri.",
      'faq.title': 'Alıcıların sorduğu sorular.', 'faq.lead': 'Başka bir sorunuz mu var? Satış ofisi telefonda yanıtlar.',
      'faq.q1': 'Bir sahanın maliyeti nedir?', 'faq.a1': 'Sabit bir fiyat listesi yoktur. Maliyet sisteme, alana, alt zemine ve konuma bağlıdır. Proje türü, şehir ve yaklaşık alanla satış ofisini arayın, HATKO hesaplasın.',
      'faq.q2': 'Bizim ülkemizde çalışıyor musunuz?', 'faq.a2': "HATKO 100 ülkeye ihracat yapıyor; Özbekistan, Türkmenistan, Tacikistan, Kırgızistan, Azerbaycan, Rusya'da ve Türkiye genelinde sahalar kurdu.",
      'faq.q3': 'Hybridgrass mı, suni çim mi?', 'faq.a3': 'Hybridgrass, sentetik halıyla güçlendirilmiş doğal çimdir; yoğun kullanımda doğal kalması gereken maç sahaları içindir. Suni çim yetiştirme gerektirmez; antrenman sahaları, okullar ve çok amaçlı kortlar için uygundur. Seçimde satış ofisi yardımcı olur.',
      'faq.q4': 'HATKO hangi lisanslara sahip?', 'faq.a4': "FIFA (2009'dan beri), World Athletics / IAAF (2013), FIH ve ITF (2014). Şirketin ISO 9001, ISO 14001, OHSAS 18001 ve TS EN 1177 sertifikaları var; taramaları hatkosport.com'da.",
      'faq.q5': 'Kurulum ne kadar sürer?', 'faq.a5': 'Yerinde ekilen Hybridgrass 5–7 günde kurulur; ilk maç ekimden 8–10 hafta sonra oynanır. Hazır yetiştirilmiş çimle kurulum 2–3 gün sürer ve yaklaşık bir hafta sonra oyun başlayabilir.',
      'faq.q6': 'Düşük karbonlu bir seçenek var mı?', 'faq.a6': 'Evet. HATKO Bio Green doğal dolgu ve yüksek geçirgenlikli, lateks içermeyen bir taban kullanır.',
      'ct.title': 'Sahanızı bize anlatın.', 'ct.lead': 'Proje türü, şehir, yaklaşık alan: ilk görüşme için bu kadarı yeterli.',
      'ct.copy': 'Numarayı kopyala', 'ct.copied': 'Numara kopyalandı', 'ct.copyfail': 'Kopyalanamadı, numarayı elle seçin.',
      'ct.office': 'Satış ofisi', 'ct.mail': 'E-posta', 'ct.plant': 'Fabrika', 'ct.plantaddr': 'Osmaniye Organize Sanayi Bölgesi, Toprakkale, Osmaniye',
      'ft.since': "2006'dan beri"
    },
    ru: {
      'meta.title': 'HATKO Sport · Производитель искусственного газона и Hybridgrass',
      'meta.desc': 'HATKO производит искусственный газон и Hybridgrass на собственном заводе в Турции. Четыре финала УЕФА 2021–2024 годов сыграны на HATKO Hybridgrass. Лицензии FIFA, FIH, ITF и World Athletics.',
      'lang.label': 'Язык',
      'skip': 'Перейти к содержанию',
      'nav.label': 'Главное меню', 'nav.menu': 'Меню',
      'nav.hybrid': 'Hybridgrass', 'nav.solutions': 'Решения', 'nav.factory': 'Завод', 'nav.refs': 'Объекты', 'nav.faq': 'Вопросы', 'nav.contact': 'Контакты',
      'tk.1': 'Лицензия FIFA с 2009 года', 'tk.2': 'FIH · ITF · World Athletics', 'tk.3': 'Собственный завод в Османие, Турция', 'tk.4': '6 млн м² в год', 'tk.5': '400 полей с сертификатом FIFA', 'tk.6': 'Экспорт в 100 стран', 'tk.7': 'С 2006 года',
      'hero.title': 'Четыре финала УЕФА сыграны <span class="accent">на нашем газоне.</span>',
      'hero.lead': 'HATKO производит искусственный газон и Hybridgrass на собственном заводе в Турции: для стадионов, школ, городов и садов в СНГ и Турции.',
      'cta.call': 'Позвонить в отдел продаж', 'cta.refs': 'Смотреть объекты',
      'finals.title': 'HATKO Hybridgrass в финалах УЕФА',
      'cta.write': 'Отправить письменный запрос', 'cta.writeshort': 'Написать', 'cta.callshort': 'Позвонить',
      'hero.pause': 'Остановить фото', 'hero.play': 'Запустить фото',
      'dr.title': 'Что вы строите?', 'dr.1': 'Hybridgrass и газон FIFA для игровых и тренировочных полей', 'dr.2': 'Мини-поля, многофункциональные и теннисные корты, беговые дорожки', 'dr.3': 'Сады, отели, террасы и городское озеленение любого размера',
      'fac.certs': 'Посмотреть сертификаты на hatkosport.com', 'why.src': 'Цифры: HATKO, hatkohybridgrass.com',
      'mail.subject': 'HATKO: запрос по проекту',
      'mail.body': 'Здравствуйте!\n\nТип проекта:\nГород, страна:\nПримерная площадь (м²):\nСроки:\nИмя и телефон / WhatsApp:\n',
      'v.ataturk': 'Олимпийский стадион «Ататюрк»', 'v.airalb': 'Стадион «Эйр Албания»', 'v.gdansk': 'Стадион «Гданьск»', 'v.tott': 'Стадион «Тоттенхэм Хотспур»', 'v.psv': '«Филипс Стадион», ПСВ', 'v.metro': 'Стадион «Метрополитано»', 'v.sofi': '«СоФай Стэдиум»', 'v.kisv': 'Стадион «Варкерт», Кишварда', 'v.sen': 'Стадион в Сенегале',
      'v.cotanak': 'Стадион «Чотанак»', 'v.kocaeli': 'Стадион «Коджаэли»', 'v.hatay': 'Стадион «Хатай Ататюрк»', 'v.sakarya': 'Стадион «Сакарья Ататюрк»', 'v.eryaman': 'Стадион «Эрьяман»', 'v.wembley': 'Стадион «Уэмбли»', 'v.anfield': '«Энфилд»', 'v.princ': 'Стадион «Принсипалити»',
      'fs.title': 'Четыре финала подряд, все на HATKO Hybridgrass.', 'fs.a21': 'Стадион «Гданьск»', 'fs.a22': 'Стадион «Эйр Албания»', 'fs.a23': 'Олимпийский стадион «Ататюрк»', 'fs.a24': 'Стадион «Уэмбли»',
      'f.s21': 'ЛЕ · Гданьск', 'f.s22': 'ЛК · Тирана', 'f.s23': 'ЛЧ · Стамбул', 'f.s24': 'ЛЧ · Лондон',
      'sol.c.alt': 'Крупный план корта HATKO Multi Sport: красный, белый и зелёный ворс', 'sol.c.cap': 'газон для кортов, крупный план', 'sol.l.alt': 'Образец ландшафтного газона HATKO Ibiza с увеличенными волокнами', 'sol.l.cap': 'ландшафтный газон',
      'sol.illus': 'Иллюстративное фото', 'ref.photos': 'Поля HATKO',
      'fac.alt': 'Вид сверху на завод HATKO в Османие, Турция', 'fac.pname': 'Завод HATKO', 'fac.place': 'Организованная промышленная зона Османие, Турция',
      'x.alt': 'Вырезанный образец натурального газона в руке: видны трава, корни и почва', 'x.sample': 'Образец натурального газона',
      'x.note': 'Hybridgrass сохраняет именно это: живую траву на поверхности, которую держат волокна HATKO и основа, открытая более чем на 50%, а корни прорастают сквозь неё.',
      'f.uel': 'Лига Европы УЕФА', 'f.uecl': 'Лига конференций УЕФА', 'f.ucl': 'Лига чемпионов УЕФА',
      'f.v21': 'Стадион «Гданьск», Польша', 'f.v22': 'Стадион «Эйр Албания», Тирана', 'f.v23': 'Олимпийский стадион «Ататюрк», Стамбул', 'f.v24': 'Стадион «Уэмбли», Лондон',
      'why.title': 'Натуральный газон устаёт. Hybridgrass продолжает играть.',
      'why.lead': 'Одно натуральное поле с трудом выдерживает полный сезон. Hybridgrass сохраняет живую траву на поверхности и закрепляет её синтетическим ковром HATKO.',
      'why.p1t': 'Плотный календарь вытаптывает поле', 'why.p1': 'Вратарские площади и центр теряют траву задолго до конца сезона.',
      'why.p2t': 'Большой футбол требует живой травы', 'why.p2': 'Главные матчи играют на натуральном покрытии, и обычный искусственный газон там не подходит.',
      'why.p3t': 'Каждая перекладка стоит игровых дней', 'why.p3': 'Замена изношенного газона выводит стадион из работы.',
      'why.ans': 'Ответ HATKO',
      'why.f1': 'Натуральная трава растёт сквозь синтетический ковёр с запатентованной основой, открытой более чем на 50%, и корни закрепляются под ней.',
      'why.f2': 'До 1000 игровых часов в год.',
      'why.f3': 'Входит в программу качества FIFA для натуральных игровых покрытий.',
      'why.f4': 'Укладка за 5–7 дней при посеве на месте или за 2–3 дня с готовым дёрном.',
      'x.title': 'Разрез Hybridgrass: листья натуральной травы и синтетические волокна HATKO над основой, открытой более чем на 50%; корни прорастают сквозь неё в песчаный корнеобитаемый слой.',
      'x.cap': 'Как устроен Hybridgrass',
      'x.1': 'Лист натуральной травы', 'x.2': 'Синтетическое волокно HATKO', 'x.3': 'Основа, открыта более чем на 50%', 'x.4': 'Корни прорастают сквозь неё', 'x.5': 'Песчаный корнеобитаемый слой',
      'sol.title': 'Один производитель, три типа проектов.',
      'sol.lead': 'Выберите свой. Все системы делаются на одном заводе и с одними лицензиями.',
      'sol.t1': 'Стадионы и клубы', 'sol.t2': 'Школы и города', 'sol.t3': 'Ландшафт',
      'sol.s.h': 'Игровые и тренировочные поля',
      'sol.s.p': 'Hybridgrass для основного поля; искусственный газон FIFA Quality и Quality Pro для тренировочных и запасных полей.',
      'sol.s.l': 'FIFA Quality · FIFA Quality Pro · финалы УЕФА 2021–2024',
      'sol.cta': 'Обсудить проект',
      'sol.c.h': 'Мини-поля, корты и дорожки',
      'sol.c.p': 'Школьные и муниципальные футбольные поля, многофункциональные и теннисные корты, хоккейные поля и легкоатлетические покрытия.',
      'sol.c.ni': 'Без засыпки', 'sol.c.l': 'Системы с лицензиями FIFA · ITF · FIH · World Athletics',
      'sol.l.h': 'Сады, дворы и общественные пространства',
      'sol.l.p': 'Декоративный искусственный газон для частных садов, отелей, террас и городского благоустройства, зелёный круглый год.',
      'sol.l.l': 'Производится на том же заводе в Османие, что и поля FIFA',
      'fac.title': 'Мы производим сами, в Османие.',
      'fac.lead': 'HATKO — производитель, а не перепродавец. Нить превращается в газон на нашем заводе на юге Турции и отправляется на поля в 100 странах.',
      'fac.c1': 'газона в год: производственная мощность завода', 'fac.c2': 'завод в Организованной промышленной зоне Османие', 'fac.c3': 'полей с сертификатом FIFA на четырёх континентах',
      'fac.lic': 'Лицензии международных федераций',
      'fac.iso': 'Качество и безопасность: ISO 9001, ISO 14001, OHSAS 18001, TS EN 1177.',
      'fac.l1': 'с 2009 года', 'fac.wa': 'World Athletics', 'fac.l2': 'с 2013 года (IAAF)', 'fac.l3': 'с 2014 года',
      'jr.title': 'От первого звонка до первого матча.',
      'jr.lead': 'HATKO работает «под ключ»: проектирование, производство, укладка и обслуживание в одной компании.',
      'jr.1t': 'Звонок', 'jr.1': 'Назовите отделу продаж тип проекта, город и примерную площадь.',
      'jr.2t': 'Проект', 'jr.2': 'HATKO подбирает систему под ваш вид спорта, нагрузку и площадку.',
      'jr.3t': 'Производство', 'jr.3': 'Ваш газон производится на заводе в Османие.',
      'jr.4t': 'Укладка', 'jr.4': 'Hybridgrass укладывается за 5–7 дней с посевом или за 2–3 дня с готовым дёрном.',
      'jr.5t': 'Уход', 'jr.5': 'Обслуживание после сдачи держит покрытие на уровне матчей.',
      'of.title': 'Под ключ, от завода, который делает газон.',
      'of.p': 'Прайс-листа нет: стоимость зависит от системы, площади и площадки. Отдел продаж рассчитает её для вашего проекта.',
      'ref.title': 'На нашем газоне играют рядом с вами.',
      'ref.lead': 'HATKO экспортирует в 100 стран, в списке 202 объекта. Вот те, что в вашем регионе, и стадионы, которые знает весь мир.',
      'ref.r1': 'Центральная Азия и СНГ', 'ref.r2': 'Турция', 'ref.r3': 'Европа и мир',
      'ref.pakh': 'Центральный стадион «Пахтакор»', 'ref.uzfa': 'Технический центр Федерации футбола Узбекистана', 'ref.ashg': 'Стадион «Ашхабад»', 'ref.dush': '«Душанбе Арена»', 'ref.tjff': 'Технический центр Федерации футбола', 'ref.dolon': 'Стадион имени Долона Омурзакова', 'ref.karakol': 'Центральный стадион Каракола', 'ref.tofiq': 'Республиканский стадион имени Тофика Бахрамова', 'ref.zenit': 'Тренировочное поле ФК «Зенит»',
      'c.trk': 'Турция', 'c.al': 'Албания', 'c.pl': 'Польша', 'c.es': 'Испания', 'c.hu': 'Венгрия', 'c.sn': 'Сенегал',
      'c.uz': 'Узбекистан', 'c.tm': 'Туркменистан', 'c.tj': 'Таджикистан', 'c.kg': 'Кыргызстан', 'c.az': 'Азербайджан', 'c.ru': 'Россия', 'c.en': 'Англия', 'c.wa': 'Уэльс', 'c.nl': 'Нидерланды', 'c.us': 'США',
      'ref.ucl23': 'Финал ЛЧ 2023', 'ref.ucl24': 'Финал ЛЧ 2024', 'ref.uecl22': 'Финал ЛК 2022', 'ref.uel21': 'Финал ЛЕ 2021',
      'ref.foot': 'Источник: списки объектов HATKO на hatkosport.com и hatkohybridgrass.com.',
      'faq.title': 'Вопросы, которые задают заказчики.', 'faq.lead': 'Остались вопросы? Отдел продаж ответит по телефону.',
      'faq.q1': 'Сколько стоит поле?', 'faq.a1': 'Фиксированного прайс-листа нет. Стоимость зависит от системы, площади, основания и местоположения. Позвоните в отдел продаж, назовите тип проекта, город и примерную площадь, и HATKO сделает расчёт.',
      'faq.q2': 'Вы работаете в нашей стране?', 'faq.a2': 'HATKO экспортирует в 100 стран и построил поля в Узбекистане, Туркменистане, Таджикистане, Кыргызстане, Азербайджане, России и по всей Турции.',
      'faq.q3': 'Hybridgrass или искусственный газон?', 'faq.a3': 'Hybridgrass — натуральная трава, армированная синтетическим ковром, для игровых полей, которые должны оставаться натуральными при высокой нагрузке. Искусственный газон не нужно выращивать; он подходит для тренировочных полей, школ и многофункциональных кортов. Отдел продаж поможет выбрать.',
      'faq.q4': 'Какие лицензии есть у HATKO?', 'faq.a4': 'FIFA (с 2009 года), World Athletics / IAAF (2013), FIH и ITF (2014). У компании есть сертификаты ISO 9001, ISO 14001, OHSAS 18001 и TS EN 1177; сканы есть на hatkosport.com.',
      'faq.q5': 'Сколько длится укладка?', 'faq.a5': 'Hybridgrass с посевом на месте укладывается за 5–7 дней, первый матч проходит через 8–10 недель после посева. С готовым дёрном укладка занимает 2–3 дня, играть можно примерно через неделю.',
      'faq.q6': 'Есть ли низкоуглеродный вариант?', 'faq.a6': 'Да. HATKO Bio Green использует натуральную засыпку и водопроницаемую основу без латекса.',
      'ct.title': 'Расскажите о вашем поле.', 'ct.lead': 'Тип проекта, город, примерная площадь: этого достаточно для первого звонка.',
      'ct.copy': 'Скопировать номер', 'ct.copied': 'Номер скопирован', 'ct.copyfail': 'Не удалось скопировать, выделите номер вручную.',
      'ct.office': 'Отдел продаж', 'ct.mail': 'E-mail', 'ct.plant': 'Завод', 'ct.plantaddr': 'Организованная промышленная зона Османие, Топраккале, Османие',
      'ft.since': 'С 2006 года'
    }
  };

  // English source text lives in the HTML; capture it once.
  var en = I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (!(k in en)) en[k] = el.textContent; });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var k = el.getAttribute('data-i18n-html'); if (!(k in en)) en[k] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) { var p = pair.split(':'); if (!(p[1] in en)) en[p[1]] = el.getAttribute(p[0]) || ''; });
  });

  var LOCALES = { en: 'en-GB', tr: 'tr-TR', ru: 'ru-RU' };
  var current = 'en';
  function t(key) { var d = I18N[current]; return (d && d[key] != null) ? d[key] : (en[key] != null ? en[key] : ''); }

  function applyLang(lang) {
    if (!I18N[lang]) lang = 'en';
    current = lang;
    doc.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) { var p = pair.split(':'); el.setAttribute(p[0], t(p[1])); });
    });
    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.desc'));
    var lg = document.querySelector('.lang'); if (lg) lg.setAttribute('aria-label', t('lang.label'));
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    document.querySelectorAll('[data-count]').forEach(function (el) { if (!el._counting) el.textContent = fmt(+el.dataset.count); });
    var st = document.querySelector('.copy-status'); if (st) st.textContent = '';
    document.querySelectorAll('.js-mail').forEach(function (a) { a.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(t('mail.subject')) + '&body=' + encodeURIComponent(t('mail.body')); });
    store('hatko-lang', lang);
  }
  function fmt(n) { try { return new Intl.NumberFormat(LOCALES[current]).format(n); } catch (e) { return String(n); } }

  function detectLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
    var saved = store('hatko-lang'); if (saved && I18N[saved]) return saved;
    var langs = navigator.languages || [navigator.language || 'en'];
    var cis = ['ru', 'uk', 'be', 'kk', 'ky', 'uz', 'tg', 'tk', 'hy', 'ka'];
    for (var i = 0; i < langs.length; i++) {
      var c = String(langs[i]).toLowerCase().split('-')[0];
      if (c === 'tr' || c === 'az') return 'tr';
      if (cis.indexOf(c) !== -1) return 'ru';
      if (c === 'en') return 'en';
    }
    return 'en';
  }

  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.dataset.lang); }); });
  applyLang(detectLang());

  /* ---------- contact wiring ---------- */
  document.querySelectorAll('.js-tel').forEach(function (a) { a.href = 'tel:' + CONFIG.phone; });
  document.querySelectorAll('.js-phone-label').forEach(function (s) { s.textContent = CONFIG.phoneDisplay; });
  if (CONFIG.whatsapp) {
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, ''); a.hidden = false; a.target = '_blank'; a.rel = 'noopener'; });
  }
  var yr = document.querySelector('.js-year'); if (yr) yr.textContent = new Date().getFullYear();

  var copyBtn = document.querySelector('.js-copy');
  var copyStatus = document.querySelector('.copy-status');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    function ok() { copyStatus.textContent = t('ct.copied'); }
    function fail() { copyStatus.textContent = t('ct.copyfail'); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(CONFIG.phoneDisplay).then(ok, fail); return; }
    try {
      var ta = document.createElement('textarea'); ta.value = CONFIG.phoneDisplay; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); var done = document.execCommand('copy'); document.body.removeChild(ta); done ? ok() : fail();
    } catch (e) { fail(); }
  });

  /* ---------- header ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var menuBtn = document.querySelector('.menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open)); mobileNav.hidden = !open;
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    if (open) header.classList.add('is-solid'); else onScroll();
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  mobileNav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); } });

  // active nav link
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en2) {
        if (!en2.isIntersecting) return;
        var id = '#' + en2.target.id;
        navLinks.forEach(function (a) { if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['hybridgrass', 'solutions', 'factory', 'references', 'faq'].forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
  }

  /* ---------- tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (tb) {
      var on = tb === tab; var panel = document.getElementById(tb.getAttribute('aria-controls'));
      tb.setAttribute('aria-selected', String(on)); tb.tabIndex = on ? 0 : -1;
      if (on) {
        panel.hidden = false; panel.classList.add('is-in');
        if (!reduceMotion) { panel.classList.remove('is-entering'); void panel.offsetWidth; panel.classList.add('is-entering'); }
      } else { panel.hidden = true; }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tb, i) {
    tb.addEventListener('click', function () { selectTab(tb); });
    tb.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') n = tabs[0]; else if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  document.querySelectorAll('.door[data-tab]').forEach(function (d) {
    d.addEventListener('click', function () { var tb = document.getElementById(d.dataset.tab); if (tb) selectTab(tb); });
  });

  /* ---------- reveals, counters ---------- */
  function countUp(el) {
    var target = +el.dataset.count; if (reduceMotion) { el.textContent = fmt(target); return; }
    var start = performance.now(), dur = 1800; el._counting = true;
    (function step(now) {
      var p = Math.min(1, (now - start) / dur); var e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = fmt(Math.round(target * e));
      if (p < 1) requestAnimationFrame(step); else el._counting = false;
    })(start);
  }
  var revealTargets = document.querySelectorAll('.rv, .xsec, .steps');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- mobile call bar ---------- */
  var callbar = document.querySelector('.callbar');
  var hero = document.querySelector('.hero');
  var contact = document.getElementById('contact');
  if (callbar && 'IntersectionObserver' in window) {
    var heroVisible = true, contactVisible = false;
    var cbIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.target === hero) heroVisible = e.isIntersecting; else contactVisible = e.isIntersecting; });
      var on = !heroVisible && !contactVisible;
      callbar.classList.toggle('is-on', on);
      callbar.setAttribute('aria-hidden', String(!on));
      callbar.querySelector('a').tabIndex = on ? 0 : -1;
    }, { threshold: 0 });
    cbIO.observe(hero); cbIO.observe(contact);
  }

  /* ---------- hero photo slider (HATKO reference stadiums) ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slides .slide'));
  var cap = document.querySelector('.slide-cap');
  var slideIdx = 0, slideTimer = 0, slideMs = 6500, heroOnScreen = true;
  function loadSlide(img) { if (img && img.dataset.src && !img.getAttribute('src')) { img.src = img.dataset.src; } }
  function setCaption() {
    var s = slides[slideIdx]; if (!s || !cap) return;
    cap.querySelector('.slide-name').textContent = (s.dataset.nameKey && t(s.dataset.nameKey)) || s.dataset.name;
    cap.querySelector('.slide-country').textContent = t(s.dataset.c);
  }
  function restartBar() { if (!cap) return; cap.classList.remove('is-playing'); void cap.offsetWidth; cap.classList.add('is-playing'); }
  function nextSlide() {
    var next = slides[(slideIdx + 1) % slides.length];
    function swap() {
      slides[slideIdx].classList.remove('is-active');
      slideIdx = (slideIdx + 1) % slides.length;
      next.classList.add('is-active');
      cap.classList.add('is-swapping');
      setTimeout(function () { setCaption(); cap.classList.remove('is-swapping'); }, 350);
      loadSlide(slides[(slideIdx + 1) % slides.length]);
      restartBar(); schedule();
    }
    if (next.complete && next.naturalWidth) swap();
    else { loadSlide(next); next.addEventListener('load', swap, { once: true }); next.addEventListener('error', function () { slides.splice(slides.indexOf(next), 1); schedule(); }, { once: true }); }
  }
  var slidesPaused = false;
  var pauseBtn = document.querySelector('.slide-pause');
  if (pauseBtn) pauseBtn.addEventListener('click', function () {
    slidesPaused = !slidesPaused;
    pauseBtn.setAttribute('aria-pressed', String(slidesPaused));
    pauseBtn.setAttribute('aria-label', t(slidesPaused ? 'hero.play' : 'hero.pause'));
    cap.classList.toggle('is-paused', slidesPaused);
    if (slidesPaused) clearTimeout(slideTimer); else { restartBar(); schedule(); }
  });
  function schedule() { clearTimeout(slideTimer); if (!slidesPaused && !reduceMotion && heroOnScreen && !document.hidden && slides.length > 1) slideTimer = setTimeout(nextSlide, slideMs); }
  if (slides.length && cap) {
    cap.style.setProperty('--slide-ms', slideMs + 'ms');
    setCaption();
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', setCaption); });
    if (!reduceMotion) {
      window.addEventListener('load', function () { loadSlide(slides[1]); });
      restartBar(); schedule();
      document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(slideTimer); else { restartBar(); schedule(); } });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { heroOnScreen = es[0].isIntersecting; if (heroOnScreen) { restartBar(); schedule(); } else clearTimeout(slideTimer); }).observe(hero);
    }
  }

  /* ---------- hero entrance ---------- */
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-ready'); }); });

  /* ---------- motion: Lenis + GSAP (ScrollTrigger, SplitText) ---------- */
  var lenis = null, finalsST = null;
  var headerOffset = function () { return -(header.offsetHeight + 12); };
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    if (window.Lenis && !reduceMotion) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      // Hero headline: lines rise out of their own masks once the display face has loaded.
      var h1 = document.getElementById('hero-title');
      if (window.SplitText && h1) {
        h1.classList.remove('enter');
        gsap.set(h1, { autoAlpha: 0 });
        (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
          gsap.set(h1, { autoAlpha: 1 });
          var split = SplitText.create(h1, { type: 'lines', mask: 'lines' });
          gsap.from(split.lines, { yPercent: 108, duration: 1.25, ease: 'expo.out', stagger: 0.09, onComplete: function () { split.revert(); } });
        });
      }

      // Finals scene: the stage pins and each final wipes up over the last.
      var scene = document.querySelector('.fscene');
      if (!scene) return;
      var items = gsap.utils.toArray('.fs-item', scene);
      var ticks = gsap.utils.toArray('.fs-tick', scene);
      scene.classList.add('is-pinned');
      items.forEach(function (li) { li.querySelector('img').loading = 'eager'; });
      gsap.set(items.slice(1).map(function (li) { return li.querySelector('.fs-copy'); }), { autoAlpha: 0, y: 60 });
      var tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scene, start: 'top top', end: function () { return '+=' + Math.round(window.innerHeight * 3); },
          pin: scene.querySelector('.fs-stage'), scrub: 0.7, anticipatePin: 1,
          snap: {
            snapTo: function (v) {
              var d = tl.duration(), best = 0, gap = 2;
              Object.keys(tl.labels).forEach(function (k) { var p = tl.labels[k] / d; if (Math.abs(p - v) < gap) { gap = Math.abs(p - v); best = p; } });
              return best;
            },
            inertia: false, duration: { min: 0.25, max: 0.7 }, ease: 'power2.inOut', delay: 0.08
          },
          onUpdate: function (self) {
            var i = Math.min(3, Math.round(self.progress * 3));
            ticks.forEach(function (tk, n) { tk.classList.toggle('is-on', n <= i); });
          }
        }
      });
      tl.addLabel('f0', 0);
      tl.fromTo(items[0].querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1 }, 0);
      for (var i = 1; i < items.length; i++) {
        var at = i - 1 + 0.2;
        tl.to(items[i], { clipPath: 'inset(0% 0 0 0)', duration: 0.8, ease: 'power2.inOut' }, at)
          .fromTo(items[i].querySelector('img'), { scale: 1.25 }, { scale: 1, duration: 0.8 }, at)
          .to(items[i - 1].querySelector('.fs-copy'), { autoAlpha: 0, y: -50, duration: 0.35 }, at)
          .to(items[i].querySelector('.fs-copy'), { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' }, at + 0.45)
          .addLabel('f' + i, i);
      }
      tl.fromTo(scene.querySelector('.fs-fill'), { scaleX: 0.04 }, { scaleX: 1, duration: 3 }, 0);
      finalsST = tl.scrollTrigger;
      return function () { scene.classList.remove('is-pinned'); finalsST = null; };
    });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  // In-page links: glide with Lenis, and land on the right final inside the pinned scene.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    var step = a.dataset.step;
    if (step != null && finalsST) {
      e.preventDefault();
      var y = finalsST.start + (finalsST.end - finalsST.start) * (+step / 3) + 2;
      if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: headerOffset(), duration: 1.2 }); history.replaceState(null, '', id); }
  });
})();
