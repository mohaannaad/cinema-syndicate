/* ===== Demo data — نقابة المهن السينمائية ===== */
const IMG = 'https://cinemaegypt.com/wp-content/uploads/';
const LOGO = 'assets/img/logo.png';

const I = {
  reel:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="32" r="28"/><circle cx="32" cy="32" r="5"/><circle cx="32" cy="15" r="6"/><circle cx="32" cy="49" r="6"/><circle cx="17.3" cy="23.5" r="6"/><circle cx="46.7" cy="23.5" r="6"/><circle cx="17.3" cy="40.5" r="6"/><circle cx="46.7" cy="40.5" r="6"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7L7 17M7 8v9h9"/></svg>',
  left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
  right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4.5M14 13.5h3"/></svg>',
  userplus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7M19 8v6M16 11h6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.5 5.5 0 00-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 00-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 000-7.8z"/><path d="M9 12h2l1-2 2 4 1-2h1.5"/></svg>',
  plane:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/></svg>',
  clap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9z"/><path d="M3 10l1.6-5.3a2 2 0 012.4-1.3l12.6 3.3L21 10"/><path d="M8 4.5l2 5M13 5.8l2 4.2"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 006 0L5 7zM19 7l-3 7a3.5 3.5 0 006 0l-3-7"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h6a4 4 0 014 4v13a3 3 0 00-3-3H2zM22 4h-6a4 4 0 00-4 4v13a3 3 0 013-3h7z"/></svg>',
  cert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M7 8h10M7 11h6"/><circle cx="16.5" cy="17.5" r="2.5"/><path d="M15 19.5V23l1.5-1 1.5 1v-3.5"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 10-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M22 7l-10 6L2 7"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 010 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7"/></svg>',
  upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10.5" width="16" height="11" rx="2.5"/><path d="M8 10.5V7a4 4 0 018 0v3.5"/></svg>',
  print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  // divisions
  d_prod:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="14" width="26" height="20" rx="3"/><path d="M32 21l10-6v18l-10-6"/><circle cx="13" cy="9" r="4"/><circle cx="24" cy="9" r="4"/></svg>',
  d_dir:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 40l6-18h16l6 18M16 22l-2-8h20l-2 8M24 6v8"/></svg>',
  d_cam:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="14" width="30" height="22" rx="4"/><circle cx="20" cy="25" r="6"/><path d="M35 21l8-4v16l-8-4"/></svg>',
  d_script:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 6h18l8 8v28H12z"/><path d="M30 6v8h8M18 22h14M18 28h14M18 34h9"/></svg>',
  d_lab:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6h12M20 6v12L9 38a3 3 0 002.6 4h24.8a3 3 0 002.6-4L28 18V6"/><path d="M14 30h20"/></svg>',
  d_makeup:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V8l6-3 6 3v12"/><rect x="15" y="20" width="18" height="22" rx="3"/></svg>',
  d_edit:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="34" r="6"/><circle cx="34" cy="34" r="6"/><path d="M18 30L36 6M30 30L12 6"/></svg>',
  d_decor:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 42h36M10 42V18l14-10 14 10v24"/><rect x="19" y="28" width="10" height="14"/></svg>',
  d_sound:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="18" y="5" width="12" height="22" rx="6"/><path d="M11 22a13 13 0 0026 0M24 35v8M17 43h14"/></svg>',
};

const SERVICES = [
  {id:'renewal', title:'تجديد الاشتراك والكارنيه', desc:'جدّد اشتراكك السنوي واطبع كارنيه العضوية في دقائق، أونلاين بالكامل.', icon:'card', href:'renewal.html', access:'member', cat:'العضوية'},
  {id:'register', title:'طلب قيد عضوية جديدة', desc:'قدّم طلب الانضمام للنقابة وارفع مستنداتك وتابع حالة الطلب.', icon:'userplus', href:'register.html', access:'all', cat:'العضوية'},
  {id:'permit', title:'تصريح عمل مؤقت', desc:'استخراج تصريح عمل لغير الأعضاء للمشاركة في عمل فني محدد.', icon:'clap', href:'permit.html', access:'all', cat:'التصاريح'},
  {id:'medical', title:'الدليل الطبي', desc:'ابحث في شبكة المستشفيات والمعامل والصيدليات المتعاقدة مع النقابة.', icon:'heart', href:'medical.html', access:'all', cat:'الرعاية'},
  {id:'trips', title:'حجز الرحلات', desc:'رحلات المصايف والرحلات الثقافية بأسعار مخفضة لأعضاء النقابة وأسرهم.', icon:'plane', href:'trips.html', access:'member', cat:'الرعاية'},
  {id:'certificate', title:'إفادة / شهادة قيد', desc:'اطلب إفادة رسمية بالعضوية لجهة عملك أو للسفر واطبعها فورًا.', icon:'cert', href:'#certificate', access:'member', cat:'العضوية'},
  {id:'verify', title:'التحقق من عضوية', desc:'تأكّد من سريان عضوية أي سينمائي قبل التعاقد معه.', icon:'shield', href:'#verify', access:'all', cat:'التصاريح'},
  {id:'complaint', title:'شكوى أو مقترح', desc:'صوتك مسموع — أرسل شكوتك أو مقترحك وتابع الرد برقم الطلب.', icon:'chat', href:'complaint.html', access:'all', cat:'التواصل'},
];

const DIVISIONS = [
  {k:'d_prod', name:'الإنتاج', desc:'مديرو الإنتاج والمنتجون المنفذون ومساعدوهم.'},
  {k:'d_dir', name:'الإخراج', desc:'المخرجون ومساعدو الإخراج والمخرجون المنفذون.'},
  {k:'d_cam', name:'التصوير', desc:'مديرو التصوير والمصورون ومساعدو الكاميرا.'},
  {k:'d_script', name:'السيناريو', desc:'كتّاب السيناريو والحوار والمعالجات الدرامية.'},
  {k:'d_lab', name:'المعامل', desc:'العاملون في معامل التحميض والطبع والمعالجة الرقمية.'},
  {k:'d_makeup', name:'المكياج', desc:'فنانو المكياج والمؤثرات الخاصة والشعر.'},
  {k:'d_edit', name:'المونتاج', desc:'المونتيرون ومساعدوهم وفنيو ما بعد الإنتاج.'},
  {k:'d_decor', name:'الديكور', desc:'مهندسو الديكور ومنفذوه ومصممو المناظر.'},
  {k:'d_sound', name:'الصوت', desc:'مهندسو الصوت والمكساج والمؤثرات الصوتية.'},
];

const SHOWS = [
  {t:'الكلام على إيه', img:IMG+'2026/06/%D8%A7%D9%84%D9%83%D9%84%D8%A7%D9%85-%D8%B9%D9%84%D9%89-%D8%A7%D9%8A%D9%87.jpg', g:'دراما · 2026'},
  {t:'أسد', img:IMG+'2026/06/%D8%A7%D8%B3%D8%AF.jpg', g:'أكشن · 2026'},
  {t:'إذما', img:IMG+'2026/06/%D8%A7%D8%B0%D9%85%D8%A7.jpg', g:'دراما · 2026'},
  {t:'7 Dogs', img:IMG+'2026/06/7-%D8%AF%D9%88%D8%AC%D8%B3.jpg', g:'أكشن · 2026'},
];

const NEWS = [
  {t:'«Date GPT» يحصد جائزة أفضل سيناريو أصلي بمهرجان Black Cat Award الدولي في بوليفيا', img:IMG+'2026/11/921101191_1488044736595736_5165621945136949961_n-1.jpg', d:'22 نوفمبر 2026', c:'جوائز'},
  {t:'«ولا عزاء للسيدات» يحصد الجائزة الكبرى «أحمد أولوتشاي».. الجائزة السابعة في مسيرة الفيلم', img:IMG+'2026/11/907407784_1511233307517969_6911316520203499822_n.jpg', d:'20 نوفمبر 2026', c:'جوائز'},
  {t:'«نضال البحر» للمخرجة نيفين شلبي ينال جائزة الاتحاد العربي للثقافة في دورته الثامنة', img:IMG+'2026/11/916443135_1160559846425164_207490753261797997_n.jpg', d:'18 نوفمبر 2026', c:'جوائز'},
  {t:'«بنت يامنة» ينافس على جائزة أفضل فيلم من شمال أفريقيا في إحدى أبرز المسابقات السينمائية بأوغندا', img:IMG+'2026/11/915733421_122204291768919564_1169953676233964400_n.jpg', d:'15 نوفمبر 2026', c:'مهرجانات'},
  {t:'«بين يوم وليلى» للمخرجة ميرنا عماد يمثل مصر في مهرجان بانوراما الدولي للأفلام القصيرة', img:IMG+'2026/11/914307046_2340667383356080_4298412035832134247_n.jpg', d:'12 نوفمبر 2026', c:'مهرجانات'},
  {t:'«في ظلال القاهرة».. إنتاج مشترك بين مصر وفرنسا وتونس يستعد لعرضه العالمي الأول بمهرجان مراكش', img:IMG+'2026/11/910722584_122188771010805451_3021540589416239259_n.jpg', d:'10 نوفمبر 2026', c:'إنتاج'},
  {t:'مهرجان الفيوم السينمائي يعلن خريطة مشاركاته الدولية في دورته الثالثة', img:IMG+'2026/11/920954983_1624600359441055_789063353897986162_n.jpg', d:'8 نوفمبر 2026', c:'مهرجانات'},
  {t:'«أربع ستات في يوم الخميس» للمخرج طارق الزرقاني ينال جائزتين في بوليفيا ونيويورك', img:IMG+'2026/11/467847412_996869659144298_106937970221961549_n-724x1024-1.jpg', d:'5 نوفمبر 2026', c:'جوائز'},
];

const PIONEERS = [
  {n:'كمال الشيخ', r:'مخرج', img:IMG+'2017/03/Kamal-Elshekh-2-2.jpg'},
  {n:'آسيا داغر', r:'منتجة وممثلة', img:IMG+'2017/03/Asya_2-2.jpg'},
  {n:'توفيق صالح', r:'مخرج', img:IMG+'2017/04/Tawfeek-Saleh_2-2.jpg'},
  {n:'محمد كريم', r:'مخرج', img:IMG+'2017/03/Mohamed-Kareem-2-2.jpg'},
  {n:'أحمد سالم', r:'مخرج ومنتج', img:IMG+'2017/04/ahmad-salem2-2.jpg'},
  {n:'هاشم النحاس', r:'مخرج وناقد', img:IMG+'2017/04/Hashem-Elnahas-1-1.jpg'},
];

/* بيانات تجريبية للعرض فقط */
const MEDICAL = [
  {n:'مستشفى النخبة التخصصي', c:'مستشفيات', g:'القاهرة', a:'مدينة نصر — شارع عباس العقاد', p:'0222700000', disc:'خصم 30%'},
  {n:'مستشفى الشفاء الدولي', c:'مستشفيات', g:'الجيزة', a:'المهندسين — شارع جامعة الدول', p:'0233000000', disc:'خصم 25%'},
  {n:'مستشفى الرحمة العام', c:'مستشفيات', g:'الإسكندرية', a:'سموحة — طريق 14 مايو', p:'034200000', disc:'خصم 20%'},
  {n:'مركز رؤية للنظارات', c:'مراكز النظارات', g:'القاهرة', a:'وسط البلد — شارع عدلي', p:'0223900000', disc:'خصم 35%'},
  {n:'مركز الأفق للأشعة', c:'مراكز الأشعة', g:'القاهرة', a:'مصر الجديدة — الكوربة', p:'0224100000', disc:'خصم 30%'},
  {n:'مركز سكان بلس للأشعة', c:'مراكز الأشعة', g:'الجيزة', a:'الدقي — شارع التحرير', p:'0237600000', disc:'خصم 25%'},
  {n:'معامل المختبر المتكامل', c:'معامل التحاليل', g:'القاهرة', a:'المعادي — شارع 9', p:'0225200000', disc:'خصم 40%'},
  {n:'معامل الدقة للتحاليل', c:'معامل التحاليل', g:'الإسكندرية', a:'محطة الرمل', p:'034800000', disc:'خصم 30%'},
  {n:'صيدلية الحياة', c:'الصيدليات', g:'القاهرة', a:'الزمالك — شارع 26 يوليو', p:'0227300000', disc:'خصم 10%'},
  {n:'صيدليات النور', c:'الصيدليات', g:'الجيزة', a:'الهرم — شارع الهرم الرئيسي', p:'0235800000', disc:'خصم 12%'},
  {n:'عيادة ابتسامة لطب الأسنان', c:'أطباء الأسنان', g:'القاهرة', a:'مدينة نصر — مكرم عبيد', p:'0222600000', disc:'خصم 30%'},
  {n:'مركز التأهيل والعلاج الطبيعي', c:'العلاج الطبيعي', g:'الجيزة', a:'6 أكتوبر — المحور المركزي', p:'0238300000', disc:'خصم 35%'},
];

/* رحلات تجريبية */
const TRIPS = [
  {id:1, n:'مصيف الإسكندرية — العجمي', img:IMG+'2024/01/333271541_1294509077794420_641314103364164448_n.jpg', d:'5 ليالٍ', date:'يوليو 2027', p:3200, seats:40, left:14, t:'مصايف'},
  {id:2, n:'الأقصر وأسوان — رحلة نيلية', img:IMG+'2019/03/hgsd-1.jpg', d:'4 ليالٍ', date:'فبراير 2027', p:5400, seats:30, left:9, t:'ثقافية'},
  {id:3, n:'شرم الشيخ — منتجع شاطئي', img:IMG+'2026/11/920954983_1624600359441055_789063353897986162_n.jpg', d:'4 ليالٍ', date:'أبريل 2027', p:4800, seats:50, left:31, t:'مصايف'},
  {id:4, n:'مهرجان الجونة السينمائي', img:IMG+'2026/11/916443135_1160559846425164_207490753261797997_n.jpg', d:'3 ليالٍ', date:'أكتوبر 2027', p:6100, seats:20, left:4, t:'مهرجانات'},
  {id:5, n:'الفيوم — وادي الريان', img:IMG+'2026/11/915733421_122204291768919564_1169953676233964400_n.jpg', d:'يوم واحد', date:'ديسمبر 2026', p:650, seats:45, left:22, t:'ثقافية'},
  {id:6, n:'مرسى مطروح — عائلية', img:IMG+'2026/11/907407784_1511233307517969_6911316520203499822_n.jpg', d:'5 ليالٍ', date:'أغسطس 2027', p:3600, seats:40, left:18, t:'مصايف'},
];

/* عضو تجريبي */
const DEMO_MEMBER = {no:'10234', name:'أحمد سمير عبد الله', div:'التصوير', since:'2014', paidUntil:2024, fee:600, id:'2850****1234'};
