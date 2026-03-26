"use client";
import { useState, useEffect, useRef } from "react";

/* ───────────────────── DATA ───────────────────── */
const SUPPORT_MEASURES = [
  { id:1, title:"Компенсация процентной ставки по кредитам МСБ", type:"financial", subtype:"compensation", stage:["growth","scale"], industry:["all"], region:["all"], target:["all"], size:["micro","small"], operator:"АО «Компания по развитию предпринимательства»", operatorShort:"edcom.uz", law:"УП-150 от 09.06.2022", amount:"До 30% основной ставки ЦБ", duration:"До 3 лет", docs:["Заявление","Бизнес-план","Справка об отсутствии задолженности","Кредитный договор"], criteria:["Нет просроченных кредитов","Нет налоговой задолженности","Стоимость проекта ≤ 5 млрд сум","Ставка кредита ≤ 1.5x ставки ЦБ"], status:"active", popular:true, timeline:"5-10 рабочих дней" },
  { id:2, title:"Поручительство Госфонда по кредитам (50%)", type:"financial", subtype:"guarantee", stage:["start","growth"], industry:["all"], region:["all"], target:["all"], size:["small"], operator:"АО «Компания по развитию предпринимательства»", operatorShort:"edcom.uz", law:"ПКМ №28 от 16.01.2020", amount:"До 50% суммы кредита (макс. 2.5 млрд сум)", duration:"На срок кредита", docs:["Заявление","Бизнес-план","Залоговое обеспечение (частичное)"], criteria:["Нет налоговой задолженности","Малый бизнес","Сумма кредита ≤ 2.5 млрд сум"], status:"active", popular:true, timeline:"7-14 рабочих дней" },
  { id:3, title:"Поручительство Госфонда (75%) для отдалённых районов", type:"financial", subtype:"guarantee", stage:["start","growth"], industry:["all"], region:["remote"], target:["all"], size:["small"], operator:"АО «Компания по развитию предпринимательства»", operatorShort:"edcom.uz", law:"УП-150 от 09.06.2022", amount:"До 75% суммы кредита", duration:"На срок кредита", docs:["Заявление","Бизнес-план","Закрепление за махаллёй"], criteria:["Отдалённый/труднодоступный район","Кооперация с махаллёй","Нет задолженности"], status:"active", popular:false, timeline:"10-14 рабочих дней" },
  { id:4, title:"Беззалоговый кредит (до 50 млн сум) — семейное предпринимательство", type:"financial", subtype:"loan", stage:["start"], industry:["all"], region:["all"], target:["youth","women"], size:["micro"], operator:"Банки-партнёры", operatorShort:"Банки", law:"УП-50 от 19.03.2025", amount:"До 50 млн сумов", duration:"Индивидуально", docs:["Заявление","Паспорт","Бизнес-идея"], criteria:["Самозанятый или начинающий ИП","Укрупнение до ИП/микрофирмы"], status:"active", popular:true, timeline:"5-7 рабочих дней" },
  { id:5, title:"Беззалоговый кредит (до 150 млн сум) — комплексная программа", type:"financial", subtype:"loan", stage:["start","growth"], industry:["all"], region:["all"], target:["all"], size:["micro","small"], operator:"Банки-партнёры", operatorShort:"Банки", law:"УП-50 от 19.03.2025", amount:"До 150 млн сумов", duration:"Индивидуально", docs:["Заявление","Бизнес-план","Регистрационные документы"], criteria:["МСБ","Укрупнение деятельности"], status:"active", popular:true, timeline:"5-7 рабочих дней" },
  { id:6, title:"Конкурс «Молодой предприниматель»", type:"financial", subtype:"grant", stage:["idea","start"], industry:["all"], region:["all"], target:["youth"], size:["micro","small"], operator:"МЭФ", operatorShort:"МЭФ", law:"УП-37 от 21.02.2024", amount:"Льготный кредит до 1,000 БРВ", duration:"По результатам конкурса", docs:["Заявка на конкурс","Бизнес-план","Паспорт","Подтверждение возраста"], criteria:["Возраст до 30 лет","Прошёл республиканский этап"], status:"seasonal", popular:true, timeline:"Сезонный конкурс" },
  { id:7, title:"Субсидия на аренду для начинающих предпринимателей", type:"financial", subtype:"subsidy", stage:["start"], industry:["all"], region:["all"], target:["all"], size:["micro"], operator:"Центр содействия занятости", operatorShort:"Махалля", law:"ПКМ от 2023", amount:"До 10 БРВ (~2.7 млн сум)", duration:"Единоразовая", docs:["Заявление","Договор аренды (менее 3 мес.)","Паспорт"], criteria:["Начинающий предприниматель","Аренда менее 3 месяцев"], status:"active", popular:false, timeline:"10-15 рабочих дней" },
  { id:8, title:"Субсидия на обучение в центрах профподготовки", type:"non-financial", subtype:"training", stage:["idea","start"], industry:["it","craft"], region:["all"], target:["all"], size:["micro"], operator:"Центры профподготовки", operatorShort:"Махалля", law:"ПКМ от 2023", amount:"До 4 БРВ/ученик/мес. (3 мес.)", duration:"3 месяца", docs:["Заявление через помощника хокима"], criteria:["IT или ремесленное направление"], status:"active", popular:false, timeline:"По факту обращения" },
  { id:9, title:"Льготы для резидентов IT-парков", type:"regulatory", subtype:"tax", stage:["start","growth","scale"], industry:["it"], region:["all"], target:["all"], size:["micro","small","medium"], operator:"IT Park Uzbekistan", operatorShort:"IT Park", law:"Продлены до 2040 г.", amount:"Освобождение от налогов", duration:"До 2040 года", docs:["Заявка на резидентство","Учредительные документы","Описание IT-проекта"], criteria:["IT-деятельность","Соответствие требованиям IT-парка"], status:"active", popular:true, timeline:"15-30 рабочих дней" },
  { id:10, title:"GEFF ЕБРР — зелёное финансирование для МСБ", type:"financial", subtype:"loan", stage:["growth","scale"], industry:["manufacturing","agriculture"], region:["all"], target:["all"], size:["small","medium"], operator:"Банк Ипак Йули / ЕБРР", operatorShort:"ЕБРР", law:"Соглашение GEFF", amount:"Индивидуально", duration:"Индивидуально", docs:["Заявка через банк-партнёр","Описание зелёного проекта"], criteria:["Инвестиции в энергоэффективность или ВИЭ"], status:"active", popular:false, timeline:"15-20 рабочих дней" },
  { id:11, title:"Компенсация расходов на регистрацию ИП", type:"financial", subtype:"subsidy", stage:["start"], industry:["all"], region:["all"], target:["all"], size:["micro"], operator:"Центр содействия занятости", operatorShort:"Махалля", law:"ПКМ от 2023", amount:"Полная компенсация госпошлины", duration:"Единоразовая", docs:["Паспорт","Подтверждение статуса безработного"], criteria:["Статус безработного"], status:"active", popular:false, timeline:"По факту регистрации" },
  { id:12, title:"Программа «Два программиста из каждой махалли»", type:"non-financial", subtype:"training", stage:["idea","start"], industry:["it"], region:["all"], target:["youth"], size:["micro"], operator:"Министерство цифровых технологий", operatorShort:"Минцифра", law:"УП от 2024", amount:"Бесплатное обучение", duration:"6 месяцев", docs:["Заявка онлайн"], criteria:["Молодёжь","Базовые IT-навыки"], status:"active", popular:false, timeline:"По набору групп" },
  { id:13, title:"Ускоренный возврат НДС при укрупнении бизнеса", type:"regulatory", subtype:"tax", stage:["growth","scale"], industry:["all"], region:["all"], target:["all"], size:["small","medium"], operator:"Налоговый комитет", operatorShort:"soliq.uz", law:"УП-50 от 19.03.2025", amount:"Возврат НДС за 7 дней (вместо 30)", duration:"1 год", docs:["Автоматически при укрупнении"], criteria:["Укрупнение до среднего или крупного бизнеса"], status:"active", popular:false, timeline:"7 дней" },
  { id:14, title:"Проектные офисы ускоренного развития промышленности", type:"non-financial", subtype:"consulting", stage:["growth","scale"], industry:["manufacturing"], region:["priority_districts"], target:["all"], size:["small","medium"], operator:"МЭФ / 20 районов", operatorShort:"Проектные офисы", law:"УП-50 от 19.03.2025", amount:"Бесплатные консультации специалистов", duration:"Постоянно", docs:["Обращение в проектный офис"], criteria:["Производственный МСБ","Район из списка 20"], status:"active", popular:false, timeline:"По обращению" },
  { id:15, title:"Содействие экспорту — единое окно", type:"non-financial", subtype:"export", stage:["growth","scale"], industry:["manufacturing","agriculture"], region:["all"], target:["all"], size:["small","medium"], operator:"xs.uz / МИиПТ", operatorShort:"xs.uz", law:"Различные", amount:"Консультации + упрощённые процедуры", duration:"Постоянно", docs:["Регистрация на xs.uz"], criteria:["Экспортный потенциал"], status:"active", popular:false, timeline:"Постоянно" },
];

const REGIONS = [
  { name:"Ташкент (город)", enterprises:"98K", coverage:62, color:"#4CAF50" },
  { name:"Ташкентская обл.", enterprises:"42K", coverage:38, color:"#5B8DB8" },
  { name:"Самарканд", enterprises:"36K", coverage:28, color:"#5B8DB8" },
  { name:"Фергана", enterprises:"33K", coverage:25, color:"#FFB74D" },
  { name:"Андижан", enterprises:"30K", coverage:19, color:"#FFB74D" },
  { name:"Наманган", enterprises:"28K", coverage:20, color:"#FFB74D" },
  { name:"Бухара", enterprises:"24K", coverage:22, color:"#FFB74D" },
  { name:"Кашкадарья", enterprises:"22K", coverage:15, color:"#E57373" },
  { name:"Сурхандарья", enterprises:"18K", coverage:12, color:"#E57373" },
  { name:"Хорезм", enterprises:"16K", coverage:14, color:"#E57373" },
  { name:"Джизак", enterprises:"12K", coverage:9, color:"#E57373" },
  { name:"Каракалпакстан", enterprises:"11K", coverage:7, color:"#E57373" },
  { name:"Навои", enterprises:"8K", coverage:10, color:"#E57373" },
  { name:"Сырдарья", enterprises:"7K", coverage:8, color:"#E57373" },
];

const NEWS = [
  { date:"25.03.2026", title:"Запущен приём заявок на конкурс «Молодой предприниматель» 2026", tag:"Конкурс", color:"#E91E63" },
  { date:"20.03.2026", title:"Новые 20 проектных офисов начали работу в регионах", tag:"Запуск", color:"#4CAF50" },
  { date:"18.03.2026", title:"Ставка ЦБ снижена до 13% — пересчёт компенсаций", tag:"Важно", color:"#FF9800" },
  { date:"15.03.2026", title:"Вебинар: как подать заявку на беззалоговый кредит", tag:"Обучение", color:"#2196F3" },
  { date:"10.03.2026", title:"Итоги 2025: 45,000 предпринимателей получили поддержку", tag:"Отчёт", color:"#9C27B0" },
];

const FAQ = [
  { q:"Как получить льготный кредит для малого бизнеса?", a:"Зарегистрируйтесь на платформе через OneID, заполните профиль бизнеса, и e-Советник автоматически подберёт подходящие программы кредитования. Вы сможете подать заявку онлайн и отслеживать статус в личном кабинете." },
  { q:"Какие документы нужны для компенсации процентной ставки?", a:"Заявление, бизнес-план, справка об отсутствии налоговой задолженности и кредитный договор. При подаче через платформу часть документов подгружается автоматически из реестров." },
  { q:"Кто может получить поручительство Госфонда?", a:"Субъекты малого предпринимательства без просроченных кредитов и налоговой задолженности. Для стандартного поручительства — до 50% суммы кредита (макс. 2.5 млрд сум). Для отдалённых районов — до 75%." },
  { q:"Как работает e-Советник?", a:"e-Советник анализирует профиль вашего бизнеса (отрасль, размер, регион, потребности) и автоматически подбирает подходящие меры поддержки с указанием процента совпадения. Вы можете подать заявку на любую рекомендованную меру в один клик." },
  { q:"Доступна ли платформа на узбекском языке?", a:"Да, платформа полностью доступна на узбекском, русском и английском языках. Telegram Mini App также поддерживает все три языка." },
];

const TYPE_LABELS = { financial:"Финансовая", "non-financial":"Нефинансовая", regulatory:"Регуляторная" };
const SUBTYPE_LABELS = { compensation:"Компенсация", guarantee:"Поручительство", loan:"Кредит", grant:"Грант", subsidy:"Субсидия", training:"Обучение", consulting:"Консалтинг", export:"Экспорт", tax:"Налоговые льготы" };
const STAGE_LABELS = { idea:"Идея", start:"Старт", growth:"Рост", scale:"Масштабирование" };
const SIZE_LABELS = { micro:"Микро", small:"Малый", medium:"Средний" };
const TARGET_LABELS = { all:"Все", youth:"Молодёжь", women:"Женщины" };

/* ───────────────────── COMPONENT ───────────────────── */
export default function Home() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStage, setFilterStage] = useState("all");
  const [filterSize, setFilterSize] = useState("all");
  const [selectedMeasure, setSelectedMeasure] = useState(null);
  const [advStep, setAdvStep] = useState(0);
  const [advAnswers, setAdvAnswers] = useState([]);
  const [advDone, setAdvDone] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const navigate = (p) => { setPage(p); setSelectedMeasure(null); setMobileNav(false); window.scrollTo(0,0); };

  const filteredMeasures = SUPPORT_MEASURES.filter(m => {
    if (search && !m.title.toLowerCase().includes(search.toLowerCase()) && !m.operator.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterType !== "all" && m.type !== filterType) return false;
    if (filterStage !== "all" && !m.stage.includes(filterStage)) return false;
    if (filterSize !== "all" && !m.size.includes(filterSize)) return false;
    return true;
  });

  const advQuestions = [
    { q:"Какой у вас тип бизнеса?", opts:["Микробизнес (до 1 млрд сум)","Малый бизнес (до 10 млрд)","Средний бизнес (до 100 млрд)","Ещё не зарегистрирован"] },
    { q:"На каком этапе ваш бизнес?", opts:["Идея / планирование","Только что начал","Работаю, хочу расти","Масштабирование / экспорт"] },
    { q:"Что вам нужно?", opts:["Финансирование (кредит, грант)","Обучение и консультации","Помощь с экспортом","Налоговые льготы / лицензии"] },
    { q:"В какой отрасли?", opts:["Производство","Торговля и услуги","IT и технологии","Сельское хозяйство"] },
  ];
  const adviserAnswer = (i) => { const a=[...advAnswers,i]; setAdvAnswers(a); if(advStep<advQuestions.length-1) setAdvStep(advStep+1); else setAdvDone(true); };
  const adviserReset = () => { setAdvStep(0); setAdvAnswers([]); setAdvDone(false); };
  const advResults = SUPPORT_MEASURES.slice(0,5).map((m,i) => ({...m, match: [95,88,72,65,58][i]}));

  return (
    <div style={{fontFamily:"'Noto Sans',sans-serif",background:"#f5f6f8",color:"#1a1a2e",minHeight:"100vh"}}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        .ctr{max-width:1200px;margin:0 auto;padding:0 24px}

        /* GOV BAR */
        .gov-bar{background:#0c1a2e;color:#fff;font-size:12px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)}
        .gov-bar .ctr{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
        .gov-links{display:flex;gap:16px;align-items:center}
        .gov-links a,.gov-links span{color:rgba(255,255,255,.6);cursor:pointer;text-decoration:none;transition:.2s}
        .gov-links a:hover,.gov-links span:hover{color:#f0c040}

        /* NAV */
        .nav{background:#fff;border-bottom:3px solid #1a5276;position:sticky;top:0;z-index:100;box-shadow:0 2px 8px rgba(0,0,0,.06)}
        .nav-inner{display:flex;align-items:center;justify-content:space-between;padding:12px 0;gap:16px}
        .nav-logo{display:flex;align-items:center;gap:12px;cursor:pointer;text-decoration:none;color:#1a1a2e}
        .nav-logo-icon{width:44px;height:44px;background:linear-gradient(135deg,#1a5276,#2980b9);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;color:#fff}
        .nav-logo-text{font-weight:800;font-size:17px;line-height:1.2}
        .nav-logo-sub{font-size:10px;color:#666;font-weight:400;letter-spacing:.5px}
        .nav-menu{display:flex;gap:4px;align-items:center}
        .nav-item{padding:8px 14px;font-size:14px;font-weight:600;color:#1a5276;cursor:pointer;border-radius:6px;transition:.2s;border:none;background:none;font-family:inherit}
        .nav-item:hover,.nav-item.act{background:#e8f0fe;color:#0d3d66}
        .nav-cta{background:#1a5276;color:#fff !important;border-radius:6px;padding:8px 18px;font-weight:700;border:none;cursor:pointer;font-size:13px;font-family:inherit;transition:.2s}
        .nav-cta:hover{background:#0d3d66}
        .nav-search{display:flex;border:2px solid #e0e0e0;border-radius:8px;overflow:hidden;width:260px}
        .nav-search input{border:none;padding:7px 12px;font-size:13px;flex:1;outline:none;font-family:inherit;min-width:0}
        .nav-search button{background:#1a5276;border:none;color:#fff;padding:7px 12px;cursor:pointer;font-size:14px}
        .hamburger{display:none;background:none;border:none;font-size:24px;cursor:pointer;color:#1a5276}

        /* HERO */
        .hero{background:linear-gradient(135deg,#0c1a2e 0%,#1a5276 60%,#2980b9 100%);color:#fff;padding:64px 0 80px;position:relative;overflow:hidden}
        .hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:60px;background:linear-gradient(transparent,#f5f6f8)}
        .hero h1{font-family:'Merriweather',Georgia,serif;font-size:40px;font-weight:900;line-height:1.2;max-width:680px;margin-bottom:16px}
        .hero p{font-size:17px;opacity:.85;max-width:560px;line-height:1.7;margin-bottom:28px}
        .hero-search{display:flex;max-width:600px;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 6px 24px rgba(0,0,0,.15)}
        .hero-search input{flex:1;padding:14px 18px;border:none;font-size:15px;color:#1a1a2e;outline:none;font-family:inherit}
        .hero-search button{background:#f0c040;border:none;padding:14px 24px;font-weight:700;color:#0c1a2e;cursor:pointer;font-size:14px;font-family:inherit;transition:.2s}
        .hero-search button:hover{background:#e6a817}
        .hero-tags{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}
        .hero-tag{background:rgba(255,255,255,.12);padding:5px 14px;border-radius:18px;font-size:12px;cursor:pointer;border:none;color:#fff;font-family:inherit;transition:.2s}
        .hero-tag:hover{background:rgba(255,255,255,.22)}

        /* QUICK ACCESS */
        .quick-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:-40px;position:relative;z-index:2}
        .quick-card{background:#fff;border-radius:12px;padding:28px 24px;text-align:center;cursor:pointer;transition:.3s;border:1px solid #eee;box-shadow:0 2px 8px rgba(0,0,0,.04)}
        .quick-card:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(0,0,0,.1);border-color:#1a5276}
        .quick-icon{font-size:40px;margin-bottom:12px;display:block}
        .quick-title{font-weight:700;font-size:16px;color:#1a5276;margin-bottom:6px}
        .quick-desc{font-size:13px;color:#666;line-height:1.5}

        /* SECTIONS */
        .sec{padding:52px 0}
        .sec-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:28px;flex-wrap:wrap;gap:12px}
        .sec-t{font-family:'Merriweather',Georgia,serif;font-size:28px;font-weight:900;color:#0c1a2e}
        .sec-s{color:#666;font-size:15px;margin-top:6px}
        .sec-link{color:#1a5276;font-weight:600;font-size:14px;cursor:pointer;text-decoration:none;transition:.2s}
        .sec-link:hover{color:#0d3d66;text-decoration:underline}

        /* FILTERS */
        .filters{display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap;align-items:center}
        .filter-group{display:flex;align-items:center;gap:6px}
        .filter-label{font-size:12px;color:#666;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
        .filter-btn{padding:6px 14px;border:1px solid #ddd;border-radius:6px;font-size:13px;cursor:pointer;background:#fff;font-family:inherit;transition:.2s;color:#333}
        .filter-btn:hover{border-color:#1a5276;color:#1a5276}
        .filter-btn.act{background:#1a5276;color:#fff;border-color:#1a5276}

        /* MEASURE CARDS */
        .m-grid{display:grid;grid-template-columns:1fr;gap:12px}
        .m-card{background:#fff;border-radius:10px;padding:20px 24px;border:1px solid #eee;cursor:pointer;transition:.2s;display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center}
        .m-card:hover{border-color:#1a5276;box-shadow:0 4px 16px rgba(0,0,0,.06)}
        .m-title{font-weight:700;font-size:15px;color:#1a1a2e;margin-bottom:6px}
        .m-meta{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
        .m-tag{font-size:11px;padding:3px 10px;border-radius:12px;font-weight:600}
        .m-tag.fin{background:#e8f5e9;color:#2e7d32}
        .m-tag.nfin{background:#e3f2fd;color:#1565c0}
        .m-tag.reg{background:#fff3e0;color:#e65100}
        .m-org{font-size:12px;color:#888}
        .m-amount{font-size:14px;font-weight:700;color:#1a5276;white-space:nowrap}
        .m-status{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;padding:3px 10px;border-radius:12px}
        .m-status.active{background:#e8f5e9;color:#2e7d32}
        .m-status.seasonal{background:#fff3e0;color:#e65100}

        /* MEASURE DETAIL */
        .detail{background:#fff;border-radius:12px;padding:32px;border:1px solid #e0e0e0}
        .detail-back{color:#1a5276;font-weight:600;font-size:14px;cursor:pointer;margin-bottom:20px;display:inline-block;border:none;background:none;font-family:inherit}
        .detail-back:hover{text-decoration:underline}
        .detail h2{font-family:'Merriweather',serif;font-size:24px;color:#0c1a2e;margin-bottom:8px}
        .detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
        .detail-field{margin-bottom:16px}
        .detail-label{font-size:11px;color:#888;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
        .detail-value{font-size:14px;color:#1a1a2e;line-height:1.5}
        .detail-cta{background:#1a5276;color:#fff;padding:14px 32px;border:none;border-radius:8px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit;margin-top:24px;transition:.2s}
        .detail-cta:hover{background:#0d3d66}
        .detail-docs li{font-size:14px;margin-bottom:6px;color:#333;list-style:none;padding-left:20px;position:relative}
        .detail-docs li::before{content:'📄';position:absolute;left:0}
        .detail-criteria li{font-size:14px;margin-bottom:6px;color:#333;list-style:none;padding-left:20px;position:relative}
        .detail-criteria li::before{content:'✓';position:absolute;left:0;color:#2e7d32;font-weight:700}

        /* ADVISER */
        .adv{background:linear-gradient(135deg,#fef9e7,#fef3cd);border-radius:14px;padding:40px;border:2px solid #f0c040}
        .adv-progress{display:flex;gap:6px;margin-bottom:20px}
        .adv-dot{height:5px;flex:1;border-radius:3px;background:#e0d5b5;transition:.3s}
        .adv-dot.act{background:#f0c040}
        .adv-dot.done{background:#2e7d32}
        .adv-q{font-family:'Merriweather',serif;font-size:22px;font-weight:700;color:#0c1a2e;margin-bottom:20px}
        .adv-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .adv-opt{background:#fff;border:2px solid #e0d5b5;border-radius:10px;padding:16px 18px;cursor:pointer;font-size:14px;font-weight:600;color:#1a1a2e;transition:.2s;text-align:left;font-family:inherit;width:100%}
        .adv-opt:hover{border-color:#f0c040;background:#fffef8;transform:translateY(-2px);box-shadow:0 4px 12px rgba(240,192,64,.15)}
        .adv-result{background:#fff;border-radius:10px;padding:20px;margin-bottom:12px;border-left:4px solid;display:flex;align-items:center;gap:16px;box-shadow:0 2px 8px rgba(0,0,0,.04);flex-wrap:wrap}
        .adv-match{font-family:'Merriweather',serif;font-size:32px;font-weight:900;min-width:60px;text-align:center}
        .adv-r-title{font-weight:700;font-size:15px;color:#1a1a2e;margin-bottom:4px}
        .adv-r-desc{font-size:13px;color:#666}
        .adv-r-btn{background:#1a5276;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-weight:700;font-size:13px;cursor:pointer;font-family:inherit;white-space:nowrap;margin-left:auto;transition:.2s}
        .adv-r-btn:hover{background:#0d3d66}

        /* STATS */
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
        .stat-card{background:#fff;border-radius:12px;padding:28px 20px;text-align:center;border:1px solid #eee}
        .stat-val{font-family:'Merriweather',serif;font-size:36px;font-weight:900;color:#1a5276}
        .stat-lbl{font-size:13px;color:#666;margin-top:6px}

        /* REGIONS */
        .reg-row{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid #f0f0f0}
        .reg-name{width:160px;font-size:13px;font-weight:600;color:#333;text-align:right;flex-shrink:0}
        .reg-bar-bg{flex:1;height:22px;background:#eee;border-radius:4px;overflow:hidden;position:relative}
        .reg-bar{height:100%;border-radius:4px;transition:width .6s ease}
        .reg-pct{font-size:12px;font-weight:700;width:40px;text-align:right;flex-shrink:0}
        .reg-ent{font-size:11px;color:#888;width:40px;text-align:right;flex-shrink:0}

        /* NEWS */
        .news-list{display:grid;gap:12px}
        .news-item{background:#fff;border-radius:10px;padding:16px 20px;border:1px solid #eee;display:flex;gap:16px;align-items:center;cursor:pointer;transition:.2s}
        .news-item:hover{border-color:#1a5276;box-shadow:0 2px 8px rgba(0,0,0,.04)}
        .news-date{font-size:12px;color:#888;min-width:80px;font-weight:600}
        .news-tag{font-size:10px;padding:2px 8px;border-radius:10px;font-weight:700;color:#fff;min-width:60px;text-align:center}
        .news-title{font-size:14px;font-weight:600;color:#1a1a2e}

        /* FAQ */
        .faq-item{background:#fff;border-radius:10px;margin-bottom:8px;border:1px solid #eee;overflow:hidden;transition:.2s}
        .faq-item:hover{border-color:#ddd}
        .faq-q{padding:16px 20px;font-weight:600;font-size:14px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;color:#1a1a2e}
        .faq-a{padding:0 20px 16px;font-size:14px;color:#555;line-height:1.7;border-top:1px solid #f0f0f0;padding-top:12px}

        /* FOOTER */
        .ft{background:#0c1a2e;color:#fff;padding:52px 0 24px;margin-top:52px}
        .ft-grid{display:grid;grid-template-columns:2.5fr 1fr 1fr 1fr;gap:40px;margin-bottom:40px}
        .ft-title{font-weight:700;font-size:13px;margin-bottom:16px;color:#f0c040;text-transform:uppercase;letter-spacing:1px}
        .ft-link{display:block;color:rgba(255,255,255,.65);font-size:13px;margin-bottom:10px;cursor:pointer;transition:.2s;text-decoration:none}
        .ft-link:hover{color:#f0c040}
        .ft-bottom{border-top:1px solid rgba(255,255,255,.08);padding-top:20px;display:flex;justify-content:space-between;font-size:11px;color:rgba(255,255,255,.4);flex-wrap:wrap;gap:8px}

        .breadcrumb{font-size:13px;color:#888;margin-bottom:20px}
        .breadcrumb span{cursor:pointer;color:#1a5276;font-weight:500}
        .breadcrumb span:hover{text-decoration:underline}

        .fi{opacity:0;transform:translateY(16px);animation:fu .5s ease forwards}
        @keyframes fu{to{opacity:1;transform:translateY(0)}}
        .d1{animation-delay:.1s}.d2{animation-delay:.2s}.d3{animation-delay:.3s}.d4{animation-delay:.4s}

        @media(max-width:900px){
          .quick-grid{grid-template-columns:1fr 1fr}
          .stats-grid{grid-template-columns:1fr 1fr}
          .detail-grid{grid-template-columns:1fr}
          .adv-opts{grid-template-columns:1fr}
          .ft-grid{grid-template-columns:1fr 1fr}
          .nav-menu{display:none}
          .hamburger{display:block}
          .hero h1{font-size:28px}
        }
        @media(max-width:600px){
          .quick-grid{grid-template-columns:1fr}
          .stats-grid{grid-template-columns:1fr 1fr}
          .ft-grid{grid-template-columns:1fr}
          .reg-name{width:100px;font-size:11px}
        }
      `}</style>

      {/* ─── GOV BAR ─── */}
      <div className="gov-bar">
        <div className="ctr">
          <span>🇺🇿 Республика Узбекистан — Правительственный портал</span>
          <div className="gov-links">
            <span>my.gov.uz</span><span>soliq.uz</span><span>invest.gov.uz</span>
            <span style={{color:"#f0c040",fontWeight:600}}>UZ</span>
            <span>RU</span><span>EN</span>
          </div>
        </div>
      </div>

      {/* ─── NAV ─── */}
      <nav className="nav">
        <div className="ctr">
          <div className="nav-inner">
            <div className="nav-logo" onClick={()=>navigate("home")}>
              <div className="nav-logo-icon">🏛️</div>
              <div>
                <div className="nav-logo-text">Поддержка бизнеса</div>
                <div className="nav-logo-sub">МИНИСТЕРСТВО ЭКОНОМИКИ И ФИНАНСОВ</div>
              </div>
            </div>

            <div className="nav-menu">
              <button className={`nav-item ${page==="catalog"?"act":""}`} onClick={()=>navigate("catalog")}>Каталог мер</button>
              <button className={`nav-item ${page==="adviser"?"act":""}`} onClick={()=>{adviserReset();navigate("adviser")}}>e-Советник</button>
              <button className={`nav-item ${page==="regions"?"act":""}`} onClick={()=>navigate("regions")}>Регионы</button>
              <button className={`nav-item ${page==="faq"?"act":""}`} onClick={()=>navigate("faq")}>Помощь</button>
              <div className="nav-search">
                <input placeholder="Поиск мер поддержки..." value={search} onChange={e=>{setSearch(e.target.value);if(e.target.value)navigate("catalog")}} />
                <button onClick={()=>navigate("catalog")}>🔍</button>
              </div>
              <button className="nav-cta">Войти через OneID</button>
            </div>

            <button className="hamburger" onClick={()=>setMobileNav(!mobileNav)}>☰</button>
          </div>
          {mobileNav && (
            <div style={{padding:"12px 0",borderTop:"1px solid #eee",display:"flex",flexDirection:"column",gap:8}}>
              <button className="nav-item" onClick={()=>navigate("catalog")}>📋 Каталог мер</button>
              <button className="nav-item" onClick={()=>{adviserReset();navigate("adviser")}}>💡 e-Советник</button>
              <button className="nav-item" onClick={()=>navigate("regions")}>📊 Регионы</button>
              <button className="nav-item" onClick={()=>navigate("faq")}>❓ Помощь</button>
              <button className="nav-cta" style={{marginTop:8}}>Войти через OneID</button>
            </div>
          )}
        </div>
      </nav>

      {/* ─── HOME: HERO ─── */}
      {page==="home" && (
        <>
          <section className="hero">
            <div className="ctr" style={{position:"relative",zIndex:1}}>
              <div className={mounted?"fi":""}><h1>Всё для вашего бизнеса — в одном месте</h1></div>
              <div className={mounted?"fi d1":""}><p>Информация, гранты, услуги и поддержка от государства для развития малого и среднего бизнеса Узбекистана</p></div>
              <div className={`hero-search ${mounted?"fi d2":""}`}>
                <input placeholder="Поиск: «льготный кредит», «экспорт», «обучение»..." value={search} onChange={e=>setSearch(e.target.value)} />
                <button onClick={()=>navigate("catalog")}>🔍 Найти</button>
              </div>
              <div className={`hero-tags ${mounted?"fi d3":""}`}>
                {["Льготный кредит","Компенсация ставки","Субсидии","Экспорт","IT-парк","Молодёжь"].map((t,i)=>(
                  <button key={i} className="hero-tag" onClick={()=>{setSearch(t);navigate("catalog")}}>{t}</button>
                ))}
              </div>
            </div>
          </section>

          {/* QUICK ACCESS */}
          <section className="ctr">
            <div className="quick-grid">
              {[
                {icon:"🚀",title:"Начать бизнес",desc:"Регистрация, лицензии, бизнес-план, первые шаги",stage:"start"},
                {icon:"📈",title:"Развить бизнес",desc:"Кредиты, обучение, менторство, оборудование",stage:"growth"},
                {icon:"🌍",title:"Выйти на экспорт",desc:"Сертификация, логистика, международные рынки",stage:"scale"},
                {icon:"💡",title:"e-Советник",desc:"Подберём меры поддержки под ваш бизнес",page:"adviser"}
              ].map((q,i)=>(
                <div key={i} className={`quick-card ${mounted?`fi d${i+1}`:""}`} onClick={()=>q.page?navigate(q.page):(setFilterStage(q.stage||"all"),navigate("catalog"))}>
                  <span className="quick-icon">{q.icon}</span>
                  <div className="quick-title">{q.title}</div>
                  <div className="quick-desc">{q.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* POPULAR MEASURES */}
          <section className="sec"><div className="ctr">
            <div className="sec-header">
              <div><div className="sec-t">Популярные меры поддержки</div><div className="sec-s">Наиболее востребованные программы</div></div>
              <span className="sec-link" onClick={()=>navigate("catalog")}>Все {SUPPORT_MEASURES.length} мер →</span>
            </div>
            <div className="m-grid">
              {SUPPORT_MEASURES.filter(m=>m.popular).map(m=>(
                <div key={m.id} className="m-card" onClick={()=>{setSelectedMeasure(m);navigate("detail")}}>
                  <div>
                    <div className="m-title">{m.title}</div>
                    <div className="m-meta">
                      <span className={`m-tag ${m.type==="financial"?"fin":m.type==="non-financial"?"nfin":"reg"}`}>{TYPE_LABELS[m.type]}</span>
                      <span className="m-org">{m.operatorShort}</span>
                      <span className={`m-status ${m.status}`}>● {m.status==="active"?"Активна":"Сезонная"}</span>
                    </div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div className="m-amount">{m.amount.length>30?m.amount.slice(0,30)+"...":m.amount}</div>
                    <div style={{fontSize:11,color:"#888",marginTop:4}}>⏱ {m.timeline}</div>
                  </div>
                </div>
              ))}
            </div>
          </div></section>

          {/* STATS */}
          <section className="sec" style={{background:"#fff"}}><div className="ctr">
            <div className="sec-header"><div><div className="sec-t">МСБ Узбекистана в цифрах</div></div></div>
            <div className="stats-grid">
              {[{v:"403,800+",l:"малых предприятий и микрофирм"},{v:"54.3%",l:"доля МСБ в ВВП страны"},{v:"$147 млрд",l:"ВВП Узбекистана (2025)"},{v:"7.7%",l:"рост ВВП (2025)"}].map((s,i)=>(
                <div key={i} className="stat-card"><div className="stat-val">{s.v}</div><div className="stat-lbl">{s.l}</div></div>
              ))}
            </div>
            <p style={{fontSize:12,color:"#999",marginTop:16,textAlign:"center"}}>Источник: Агентство статистики РУз, Указ Президента УП-50 от 19.03.2025</p>
          </div></section>

          {/* NEWS */}
          <section className="sec"><div className="ctr">
            <div className="sec-header"><div><div className="sec-t">Новости и обновления</div></div></div>
            <div className="news-list">
              {NEWS.map((n,i)=>(
                <div key={i} className="news-item">
                  <span className="news-date">{n.date}</span>
                  <span className="news-tag" style={{background:n.color}}>{n.tag}</span>
                  <span className="news-title">{n.title}</span>
                </div>
              ))}
            </div>
          </div></section>

          {/* e-ADVISER PROMO */}
          <section className="sec" style={{background:"#fff"}}><div className="ctr">
            <div style={{background:"linear-gradient(135deg,#0c1a2e,#1a5276)",borderRadius:16,padding:"48px 40px",color:"#fff",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:24}}>
              <div style={{maxWidth:500}}>
                <div style={{fontFamily:"'Merriweather',serif",fontSize:28,fontWeight:900,marginBottom:12}}>Не знаете с чего начать?</div>
                <p style={{fontSize:15,opacity:.85,lineHeight:1.7}}>e-Советник проанализирует ваш бизнес и подберёт подходящие меры поддержки — за 2 минуты. Ответьте на 4 простых вопроса.</p>
              </div>
              <button onClick={()=>{adviserReset();navigate("adviser")}} style={{background:"#f0c040",color:"#0c1a2e",border:"none",padding:"16px 36px",borderRadius:10,fontWeight:800,fontSize:16,cursor:"pointer",fontFamily:"inherit",transition:".2s"}}>Запустить e-Советник →</button>
            </div>
          </div></section>
        </>
      )}

      {/* ─── CATALOG ─── */}
      {page==="catalog" && (
        <section className="sec"><div className="ctr">
          <div className="breadcrumb"><span onClick={()=>navigate("home")}>Главная</span> / Каталог мер поддержки</div>
          <div className="sec-t">Каталог мер поддержки</div>
          <div className="sec-s">Все финансовые, нефинансовые и регуляторные меры ({filteredMeasures.length} из {SUPPORT_MEASURES.length})</div>

          <div className="filters">
            <div className="filter-group">
              <span className="filter-label">Тип:</span>
              {[["all","Все"],["financial","Финансовые"],["non-financial","Нефинансовые"],["regulatory","Регуляторные"]].map(([v,l])=>(
                <button key={v} className={`filter-btn ${filterType===v?"act":""}`} onClick={()=>setFilterType(v)}>{l}</button>
              ))}
            </div>
            <div className="filter-group">
              <span className="filter-label">Этап:</span>
              {[["all","Все"],["start","Старт"],["growth","Рост"],["scale","Масштаб."]].map(([v,l])=>(
                <button key={v} className={`filter-btn ${filterStage===v?"act":""}`} onClick={()=>setFilterStage(v)}>{l}</button>
              ))}
            </div>
            <div className="filter-group">
              <span className="filter-label">Размер:</span>
              {[["all","Все"],["micro","Микро"],["small","Малый"],["medium","Средний"]].map(([v,l])=>(
                <button key={v} className={`filter-btn ${filterSize===v?"act":""}`} onClick={()=>setFilterSize(v)}>{l}</button>
              ))}
            </div>
          </div>

          {search && <div style={{marginBottom:16,fontSize:14,color:"#666"}}>Результаты поиска: «{search}» <button onClick={()=>setSearch("")} style={{background:"none",border:"none",color:"#1a5276",cursor:"pointer",fontWeight:600,fontFamily:"inherit"}}>✕ Сбросить</button></div>}

          <div className="m-grid">
            {filteredMeasures.map(m=>(
              <div key={m.id} className="m-card" onClick={()=>{setSelectedMeasure(m);navigate("detail")}}>
                <div>
                  <div className="m-title">{m.title}</div>
                  <div className="m-meta">
                    <span className={`m-tag ${m.type==="financial"?"fin":m.type==="non-financial"?"nfin":"reg"}`}>{TYPE_LABELS[m.type]} / {SUBTYPE_LABELS[m.subtype]}</span>
                    <span className="m-org">📌 {m.operatorShort}</span>
                    <span style={{fontSize:11,color:"#888"}}>👥 {m.size.map(s=>SIZE_LABELS[s]).join(", ")}</span>
                    <span className={`m-status ${m.status}`}>● {m.status==="active"?"Активна":"Сезонная"}</span>
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div className="m-amount">{m.amount.length>35?m.amount.slice(0,35)+"...":m.amount}</div>
                  <div style={{fontSize:11,color:"#888",marginTop:4}}>⏱ {m.timeline}</div>
                </div>
              </div>
            ))}
            {filteredMeasures.length===0 && <div style={{padding:40,textAlign:"center",color:"#888"}}>Меры не найдены. Попробуйте изменить фильтры.</div>}
          </div>
        </div></section>
      )}

      {/* ─── DETAIL ─── */}
      {page==="detail" && selectedMeasure && (
        <section className="sec"><div className="ctr">
          <div className="breadcrumb"><span onClick={()=>navigate("home")}>Главная</span> / <span onClick={()=>navigate("catalog")}>Каталог</span> / {selectedMeasure.title}</div>
          <div className="detail">
            <button className="detail-back" onClick={()=>navigate("catalog")}>← Назад к каталогу</button>
            <div style={{display:"flex",gap:12,marginBottom:16,flexWrap:"wrap"}}>
              <span className={`m-tag ${selectedMeasure.type==="financial"?"fin":selectedMeasure.type==="non-financial"?"nfin":"reg"}`}>{TYPE_LABELS[selectedMeasure.type]} / {SUBTYPE_LABELS[selectedMeasure.subtype]}</span>
              <span className={`m-status ${selectedMeasure.status}`}>● {selectedMeasure.status==="active"?"Активна — приём заявок открыт":"Сезонная программа"}</span>
            </div>
            <h2>{selectedMeasure.title}</h2>

            <div className="detail-grid">
              <div>
                <div className="detail-field"><div className="detail-label">Оператор</div><div className="detail-value">{selectedMeasure.operator}</div></div>
                <div className="detail-field"><div className="detail-label">НПА-основание</div><div className="detail-value">{selectedMeasure.law}</div></div>
                <div className="detail-field"><div className="detail-label">Размер поддержки</div><div className="detail-value" style={{fontWeight:700,color:"#1a5276",fontSize:16}}>{selectedMeasure.amount}</div></div>
                <div className="detail-field"><div className="detail-label">Срок действия</div><div className="detail-value">{selectedMeasure.duration}</div></div>
                <div className="detail-field"><div className="detail-label">Срок рассмотрения</div><div className="detail-value">{selectedMeasure.timeline}</div></div>
                <div className="detail-field"><div className="detail-label">Целевой размер бизнеса</div><div className="detail-value">{selectedMeasure.size.map(s=>SIZE_LABELS[s]).join(", ")}</div></div>
                <div className="detail-field"><div className="detail-label">Этап бизнеса</div><div className="detail-value">{selectedMeasure.stage.map(s=>STAGE_LABELS[s]).join(", ")}</div></div>
              </div>
              <div>
                <div className="detail-field">
                  <div className="detail-label">Необходимые документы</div>
                  <ul className="detail-docs">{selectedMeasure.docs.map((d,i)=><li key={i}>{d}</li>)}</ul>
                </div>
                <div className="detail-field">
                  <div className="detail-label">Критерии соответствия</div>
                  <ul className="detail-criteria">{selectedMeasure.criteria.map((c,i)=><li key={i}>{c}</li>)}</ul>
                </div>
              </div>
            </div>

            <div style={{display:"flex",gap:12,marginTop:24,flexWrap:"wrap"}}>
              <button className="detail-cta">📝 Подать заявку онлайн</button>
              <button className="detail-cta" style={{background:"#fff",color:"#1a5276",border:"2px solid #1a5276"}}>📄 Скачать инструкцию</button>
            </div>
          </div>
        </div></section>
      )}

      {/* ─── ADVISER ─── */}
      {page==="adviser" && (
        <section className="sec"><div className="ctr">
          <div className="breadcrumb"><span onClick={()=>navigate("home")}>Главная</span> / e-Советник</div>
          <div className="sec-t">e-Советник</div>
          <div className="sec-s">Ответьте на 4 вопроса — мы подберём подходящие меры поддержки для вашего бизнеса</div>

          <div className="adv" style={{marginTop:24}}>
            {!advDone ? (
              <>
                <div className="adv-progress">{advQuestions.map((_,i)=><div key={i} className={`adv-dot ${i===advStep?"act":i<advStep?"done":""}`}/>)}</div>
                <div style={{fontSize:12,color:"#8a7b5a",marginBottom:6,fontWeight:600}}>Шаг {advStep+1} из {advQuestions.length}</div>
                <div className="adv-q">{advQuestions[advStep].q}</div>
                <div className="adv-opts">{advQuestions[advStep].opts.map((o,i)=><button key={i} className="adv-opt" onClick={()=>adviserAnswer(i)}>{o}</button>)}</div>
              </>
            ) : (
              <>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24,flexWrap:"wrap",gap:12}}>
                  <div>
                    <div className="adv-q" style={{marginBottom:4}}>Рекомендуемые меры поддержки</div>
                    <div style={{color:"#8a7b5a",fontSize:14}}>На основе вашего профиля — найдено {advResults.length} подходящих мер</div>
                  </div>
                  <button onClick={adviserReset} style={{background:"#1a5276",color:"#fff",border:"none",padding:"10px 20px",borderRadius:8,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Заново</button>
                </div>
                {advResults.map((r,i)=>(
                  <div key={i} className="adv-result" style={{borderLeftColor:["#2e7d32","#1565c0","#e65100","#6a1b9a","#00695c"][i]}}>
                    <div className="adv-match" style={{color:["#2e7d32","#1565c0","#e65100","#6a1b9a","#00695c"][i]}}>{r.match}%</div>
                    <div style={{flex:1}}>
                      <div className="adv-r-title">{r.title}</div>
                      <div className="adv-r-desc">{r.operatorShort} • {r.amount} • ⏱ {r.timeline}</div>
                    </div>
                    <button className="adv-r-btn" onClick={()=>{setSelectedMeasure(r);navigate("detail")}}>Подробнее →</button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div></section>
      )}

      {/* ─── REGIONS ─── */}
      {page==="regions" && (
        <section className="sec"><div className="ctr">
          <div className="breadcrumb"><span onClick={()=>navigate("home")}>Главная</span> / Регионы</div>
          <div className="sec-t">Покрытие мерами поддержки по регионам</div>
          <div className="sec-s">Процент доступных мер поддержки и количество МСБ по регионам Узбекистана</div>

          <div style={{background:"#fff",borderRadius:12,padding:"28px 24px",border:"1px solid #eee",marginTop:24}}>
            <div style={{display:"flex",justifyContent:"flex-end",gap:16,marginBottom:16,fontSize:12}}>
              {[{c:"#4CAF50",l:"> 50%"},{c:"#5B8DB8",l:"25-50%"},{c:"#FFB74D",l:"15-25%"},{c:"#E57373",l:"< 15%"}].map(lg=>(
                <span key={lg.l} style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:12,height:12,borderRadius:3,background:lg.c,display:"inline-block"}}/>{lg.l}</span>
              ))}
            </div>
            {REGIONS.map((r,i)=>(
              <div key={i} className="reg-row">
                <span className="reg-name">{r.name}</span>
                <div className="reg-bar-bg"><div className="reg-bar" style={{width:`${r.coverage}%`,background:r.color}}/></div>
                <span className="reg-pct" style={{color:r.color}}>{r.coverage}%</span>
                <span className="reg-ent">{r.enterprises}</span>
              </div>
            ))}
          </div>

          <div style={{background:"#e8f5e9",borderRadius:12,padding:"20px 24px",marginTop:20,borderLeft:"4px solid #4CAF50"}}>
            <strong>Цель платформы:</strong> обеспечить равный доступ ко всем мерам поддержки из любого региона. Предприниматель из Сурхандарьи должен иметь те же возможности, что и из Ташкента.
          </div>
        </div></section>
      )}

      {/* ─── FAQ ─── */}
      {page==="faq" && (
        <section className="sec"><div className="ctr">
          <div className="breadcrumb"><span onClick={()=>navigate("home")}>Главная</span> / Помощь</div>
          <div className="sec-t">Часто задаваемые вопросы</div>
          <div className="sec-s">Ответы на самые популярные вопросы предпринимателей</div>
          <div style={{marginTop:24}}>
            {FAQ.map((f,i)=>(
              <div key={i} className="faq-item">
                <div className="faq-q" onClick={()=>setFaqOpen(faqOpen===i?null:i)}>
                  <span>{f.q}</span>
                  <span style={{fontSize:18,color:"#1a5276"}}>{faqOpen===i?"−":"+"}</span>
                </div>
                {faqOpen===i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>

          <div style={{background:"#fff",borderRadius:12,padding:32,marginTop:32,border:"1px solid #eee",textAlign:"center"}}>
            <div style={{fontSize:20,fontWeight:700,marginBottom:8}}>Не нашли ответ?</div>
            <p style={{color:"#666",marginBottom:20}}>Свяжитесь с нами по телефону, в Telegram или оставьте обращение через Виртуальный офис предпринимателя</p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <span style={{background:"#e8f0fe",padding:"10px 20px",borderRadius:8,fontWeight:600,color:"#1a5276"}}>📞 +998 71 200-00-00</span>
              <span style={{background:"#e8f0fe",padding:"10px 20px",borderRadius:8,fontWeight:600,color:"#1a5276"}}>💬 Telegram: @biznessupport_uz</span>
              <span style={{background:"#e8f0fe",padding:"10px 20px",borderRadius:8,fontWeight:600,color:"#1a5276"}}>🌐 business.gov.uz</span>
            </div>
          </div>
        </div></section>
      )}

      {/* ─── FOOTER ─── */}
      <footer className="ft">
        <div className="ctr">
          <div className="ft-grid">
            <div>
              <div style={{fontSize:20,fontWeight:800,marginBottom:12,fontFamily:"'Merriweather',serif"}}>🇺🇿 Поддержка бизнеса</div>
              <div style={{color:"rgba(255,255,255,.6)",fontSize:14,lineHeight:1.7,marginBottom:16}}>Единая платформа государственной поддержки малого и среднего бизнеса Республики Узбекистан</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,.4)"}}>Проект FINGROW (P511700) • Всемирный банк • МЭФ РУз</div>
            </div>
            <div>
              <div className="ft-title">Направления</div>
              {["Финансовая поддержка","Обучение и консалтинг","Экспорт и торговля","Регистрация и лицензии","Налоговые льготы"].map((l,i)=><span key={i} className="ft-link" onClick={()=>navigate("catalog")}>{l}</span>)}
            </div>
            <div>
              <div className="ft-title">Полезное</div>
              <span className="ft-link" onClick={()=>navigate("faq")}>Как подать заявку</span>
              <span className="ft-link" onClick={()=>navigate("faq")}>Частые вопросы</span>
              <span className="ft-link" onClick={()=>{adviserReset();navigate("adviser")}}>e-Советник</span>
              <span className="ft-link" onClick={()=>navigate("regions")}>Регионы</span>
              <span className="ft-link">Обратная связь</span>
            </div>
            <div>
              <div className="ft-title">Связанные системы</div>
              <span className="ft-link">my.gov.uz (ЕПИГУ)</span>
              <span className="ft-link">my.soliq.uz (Налоги)</span>
              <span className="ft-link">edcom.uz (Госфонд)</span>
              <span className="ft-link">invest.gov.uz</span>
              <span className="ft-link">xs.uz (Экспорт)</span>
              <span className="ft-link">fo.birdarcha.uz</span>
            </div>
          </div>
          <div className="ft-bottom">
            <span>© 2026 Министерство экономики и финансов Республики Узбекистан</span>
            <span>FINGROW (P511700) • World Bank • IC-06 CONCEPT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
