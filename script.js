// ============================
// JS - المستقبل 2500م
// ============================

// 1. Translation Data Structure
const translations = {
    ar: {
        doc_title: "محمد حامد .brave | هوية لامركزية",
        switch_lang: "English",
        name: "محمد حامد . brave",
        title: "مهندس حلول لامركزية | Decentralized Solutions Engineer",
        status_title: "🚨 حالة المحفظة (ON-CHAIN DATA)",
        bat_balance_label: "رصيد BAT المُحاكى:",
        activity_label: "آخر نشاط:",
        connect_btn: "ربط المحفظة",
        about_title: "👨‍💻 نبذة عني",
        about_text: "أنا محمد حامد، متخصص في هندسة حلول البلوكشين وتطوير الـ DApps. أركز على بناء الجسور بين Web2 و Web3 باستخدام أحدث الأطر مثل React و Solidity. نطاقي .brave هو هويتي الرقمية الثابتة.",
        projects_title: "🛠 المشاريع والخبرات",
        project_1: "منصة DApp لتتبع الرموز المميزة (Tokens)",
        project_2: "دراسة حالة في أمن العقود الذكية لشبكة Polygon",
        project_3: "مساهمة مفتوحة المصدر في تحسين أداء متصفح Brave",
        links_title: "🔗 الروابط الرقمية",
        contact_btn: "تواصل عبر Encrypted Mail 🔒",
        footer_text: "© 2025 محمد حامد. يعمل على تقنية Web3 | تحدي Brave لبناء المواقع",
    },
    en: {
        doc_title: "Mohammad Hamed .brave | Decentralized Identity",
        switch_lang: "العربية",
        name: "MOHAMMAD HAMED . brave",
        title: "Decentralized Solutions Engineer",
        status_title: "🚨 WALLET STATUS (ON-CHAIN DATA)",
        bat_balance_label: "Simulated BAT Balance:",
        activity_label: "Last Activity:",
        connect_btn: "Connect Wallet",
        about_title: "👨‍💻 About Me",
        about_text: "I am Mohammad Hamed, a specialist in blockchain solutions engineering and DApp development. I focus on bridging Web2 and Web3 using modern frameworks like React and Solidity. My .brave domain is my immutable digital identity.",
        projects_title: "🛠 Projects & Experience",
        project_1: "DApp Platform for Token Tracking",
        project_2: "Case Study on Smart Contract Security for Polygon Network",
        project_3: "Open Source Contribution to Brave Browser Performance",
        links_title: "🔗 Digital Links",
        contact_btn: "Contact via Encrypted Mail 🔒",
        footer_text: "© 2025 Mohammad Hamed. Running on Web3 Tech | Brave Website Challenge Entry",
    }
};

let currentLang = 'ar';
let batChartInstance = null; // Global chart variable

// 2. Function to set language
function setLanguage(lang) {
    currentLang = lang;
    const hub = document.querySelector('.identity-hub');
    hub.setAttribute('data-lang', lang);
    document.documentElement.lang = lang; 

    document.querySelectorAll('[data-i18n-key]').forEach(element => {
        const key = element.getAttribute('data-i18n-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    const switchButton = document.getElementById('lang-toggle').querySelector('.lang-text');
    switchButton.textContent = translations[lang].switch_lang;
    document.title = translations[lang].doc_title;
}

// 3. Simulate Web3 Data
async function simulateWeb3DataFetch() {
    await new Promise(resolve => setTimeout(resolve, 500)); 
    const currentBalance = (Math.random() * (50000 - 20000) + 20000).toFixed(2);
    const arTime = new Date().toLocaleTimeString('ar-EG');
    const enTime = new Date().toLocaleTimeString('en-US');
    return {
        balance: currentBalance,
        activity: { ar: آخر إيداع BAT: ${arTime}, en: Last BAT deposit logged: ${enTime} },
        chartData: [20000, 25000, 22000, 30000, currentBalance]
    };
}

// 4. Render BAT Chart
function renderChart(data, lang) {
    const ctx = document.getElementById('batChart')?.getContext('2d');
    if (!ctx) return;

    if (batChartInstance) batChartInstance.destroy();

    const gradient = ctx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, 'rgba(57, 255, 20, 0.5)');
    gradient.addColorStop(1, 'rgba(57, 255, 20, 0.05)');

    batChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['D-4', 'D-3', 'D-2', 'D-1', lang==='ar'?'اليوم':'Today'],
            datasets: [{
                label: lang==='ar'?'رصيد BAT المُحاكى':'Simulated BAT Balance',
                data: data,
                backgroundColor: gradient,
                borderColor: '#39FF14',
                borderWidth: 2,
                pointBackgroundColor: '#00BFFF',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: false, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color:'#E0E0FF' } },
                x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color:'#E0E0FF' } }
            },
            plugins: {
                legend: { display: false },
                tooltip: { 
                    backgroundColor: 'rgba(10,10,31,0.9)',
                    titleFont: { family: lang==='ar'?'Cairo':'Orbitron' },
                    bodyFont: { family: lang==='ar'?'Cairo':'Orbitron' }
                }
            }
        }
    });
}

// 5. Play sound effect
function playSound() {
    const audio = new Audio('https://freesound.org/data/previews/520/520121_1378726-lq.mp3');
    audio.volume = 0.3;
    audio.play();
}

// 6. Main Initialization
async function initHub() {
    const web3Data = await simulateWeb3DataFetch();

    const updateUI = (lang) => {
        setLanguage(lang);
        document.getElementById('bat-balance').textContent = web3Data.balance;
        document.getElementById('last-activity').textContent = web3Data.activity[lang];
        renderChart(web3Data.chartData, lang);
    };

    updateUI(currentLang);

    document.getElementById('lang-toggle').addEventListener('click', () => {
        const newLang = currentLang==='ar'?'en':'ar';
        updateUI(newLang);
        playSound();
    });

    // Play a subtle background futuristic sound every 60 seconds
    setInterval(() => { playSound(); }, 60000);
}

// 7. Star animation generator
function createStars(count = 100) {
    const starsContainer = document.createElement('div');
    starsContainer.id = 'stars';
    document.body.appendChild(starsContainer);
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random()*100 + 'vw';
        star.style.top = Math.random()*100 + 'vh';
        star.style.width = Math.random()*2+'px';
        star.style.height = star.style.width;
        star.style.background = 'white';
        star.style.position = 'absolute';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random();
        star.style.animation = star-fall ${50+Math.random()*100}s linear infinite;
        starsContainer.appendChild(star);
    }
}

// 8. Start after DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    createStars(200); // 200 stars background
    initHub();
});
// Particle mouse trail
document.addEventListener('mousemove', (e) => {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 800); // Remove after fade
});
// Neon Button Click Explosion
function buttonExplosion(e) {
    const explosion = document.createElement('div');
    explosion.classList.add('particle');
    explosion.style.left = e.clientX + 'px';
    explosion.style.top = e.clientY + 'px';
    explosion.style.width = '12px';
    explosion.style.height = '12px';
    explosion.style.background = '#00BFFF';
    explosion.style.opacity = '1';
    document.body.appendChild(explosion);
    setTimeout(() => explosion.remove(), 500);
}

// Apply to all action buttons
document.querySelectorAll('.action-btn, .action-btn-special').forEach(btn => {
    btn.addEventListener('click', (e) => buttonExplosion(e));
});
document.querySelectorAll('.action-btn, .action-btn-special').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        const hoverAudio = new Audio('https://freesound.org/data/previews/256/256113_4486188-lq.mp3');
        hoverAudio.volume = 0.1;
        hoverAudio.play();
    });
});
document.querySelectorAll('.action-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const light = document.createElement('div');
    light.style.position = 'absolute';
    light.style.width = '6px';
    light.style.height = '6px';
    light.style.background = '#00BFFF';
    light.style.borderRadius = '50%';
    light.style.left = e.clientX + 'px';
    light.style.top = e.clientY + 'px';
    light.style.pointerEvents = 'none';
    light.style.opacity = '0.8';
    document.body.appendChild(light);
    setTimeout(() => light.remove(), 500);
  });
});
function languageSwitchAnimation(element) {
  element.style.transition = 'all 0.4s ease';
  element.style.transform = 'scale(1.1)';
  setTimeout(() => element.style.transform = 'scale(1)', 400);
}
const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for (let i = 0; i < 150; i++) {
  stars.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, size: Math.random()*2, speed: Math.random()*0.5+0.2});
}

function animateStars() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, 2*Math.PI);
    ctx.fillStyle = '#39FF14';
    ctx.fill();
    s.y += s.speed;
    if(s.y>canvas.height) s.y=0;
  });
  requestAnimationFrame(animateStars);
}
animateStars();
function speakText(text, lang='en-US'){
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = 1;
  window.speechSynthesis.speak(utter);
}

// مثال: عند تبديل اللغة
document.getElementById('lang-toggle').addEventListener('click', () => {
  const newLang = (currentLang==='ar')?'en':'ar';
  speakText(translations[newLang].name, newLang==='ar'?'ar-SA':'en-US');
});
const cursorTrail = [];
document.body.style.cursor = 'none';

document.addEventListener('mousemove', e => {
  cursorTrail.push({x: e.clientX, y: e.clientY});
});

function drawCursor() {
  const trail = cursorTrail.slice(-10);
  trail.forEach((c, i) => {
    const div = document.createElement('div');
    div.style.position = 'fixed';
    div.style.width = (10-i)+'px';
    div.style.height = (10-i)+'px';
    div.style.borderRadius = '50%';
    div.style.left = c.x + 'px';
    div.style.top = c.y + 'px';
    div.style.background = rgba(57,255,20,${1-i*0.1});
    div.style.pointerEvents = 'none';
    document.body.appendChild(div);
    setTimeout(()=>div.remove(), 300);
  });
  requestAnimationFrame(drawCursor);
}
drawCursor();
document.addEventListener('click', e => {
  for(let i=0;i<20;i++){
    const p = document.createElement('div');
    p.style.position='absolute';
    p.style.width='5px';
    p.style.height='5px';
    p.style.background='#00BFFF';
    p.style.borderRadius='50%';
    p.style.left=e.clientX+'px';
    p.style.top=e.clientY+'px';
    p.style.opacity='1';
    document.body.appendChild(p);
    setTimeout(()=>p.remove(), 800);
  }
});
const hour = new Date().getHours();
if(hour>=6 && hour<12){
  document.body.style.background = 'linear-gradient(45deg, #FFE680, #FFB347)'; // صباح مشرق
}else if(hour>=12 && hour<18){
  document.body.style.background = 'linear-gradient(45deg, #00BFFF, #1E90FF)'; // بعد الظهر
}else if(hour>=18 && hour<21){
  document.body.style.background = 'linear-gradient(45deg, #FF4500, #FF6347)'; // غروب
}else{
  document.body.style.background = 'linear-gradient(45deg, #0A0A1F, #050510)'; // ليل عميق
}
document.querySelectorAll('.action-btn').forEach(btn=>{
  btn.addEventListener('mouseenter', e=>{
    const tooltip = document.createElement('div');
    tooltip.className='tooltip show';
    tooltip.textContent='Future Action!';
    document.body.appendChild(tooltip);
    const rect = btn.getBoundingClientRect();
    tooltip.style.left = rect.left+'px';
    tooltip.style.top = (rect.top-30)+'px';
    setTimeout(()=>tooltip.remove(),1000);
  });
});
window.addEventListener('scroll', ()=>{
  const wave = document.createElement('div');
  wave.style.position='fixed';
  wave.style.width='10px';
  wave.style.height='10px';
  wave.style.background='#39FF14';
  wave.style.borderRadius='50%';
  wave.style.left=Math.random()*window.innerWidth+'px';
  wave.style.top=(window.scrollY+window.innerHeight)+'px';
  wave.style.opacity='0.7';
  document.body.appendChild(wave);
  setTimeout(()=>wave.remove(),1000);
});
const toggleDark = document.createElement('button');
toggleDark.textContent='Toggle Mode';
toggleDark.style.position='fixed';
toggleDark.style.bottom='20px';
toggleDark.style.right='20px';
document.body.appendChild(toggleDark);

toggleDark.addEventListener('click', ()=>{
  if(document.body.classList.contains('dark')){
    document.body.classList.remove('dark');
    document.body.style.background='linear-gradient(45deg, #FFE680, #FFB347)';
  } else{
    document.body.classList.add('dark');
    document.body.style.background='linear-gradient(45deg, #0A0A1F, #050510)';
  }
});
// إنشاء نجوم متحركة
const createStars = () => {
  const star = document.createElement('div');
  star.style.position = 'fixed';
  star.style.width = ${Math.random()*2 + 1}px;
  star.style.height = star.style.width;
  star.style.background = '#39FF14';
  star.style.borderRadius = '50%';
  star.style.left = ${Math.random()*window.innerWidth}px;
  star.style.top = ${Math.random()*window.innerHeight}px;
  star.style.opacity = Math.random();
  star.style.pointerEvents = 'none';
  star.style.transition = 'all 2s linear';
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 5000);
};
setInterval(createStars, 150);
function speakLang(lang){
  const msg = new SpeechSynthesisUtterance(
    lang === 'ar' ? "تم التبديل إلى العربية" : "Switched to English"
  );
  msg.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
  window.speechSynthesis.speak(msg);
}
document.addEventListener('mousemove', e=>{
  const trail = document.createElement('div');
  trail.style.position = 'fixed';
  trail.style.width = '5px';
  trail.style.height = '5px';
  trail.style.background = '#00BFFF';
  trail.style.borderRadius = '50%';
  trail.style.left = ${e.clientX}px;
  trail.style.top = ${e.clientY}px;
  trail.style.pointerEvents = 'none';
  trail.style.opacity = '0.7';
  document.body.appendChild(trail);
  setTimeout(()=>trail.remove(), 400);
});
const darkToggle = document.createElement('button');
darkToggle.textContent = '🌙';
darkToggle.style.position = 'fixed';
darkToggle.style.bottom = '20px';
darkToggle.style.left = '20px';
darkToggle.style.padding = '10px';
darkToggle.style.borderRadius = '50%';
darkToggle.style.border = 'none';
darkToggle.style.background = '#39FF14';
darkToggle.style.cursor = 'pointer';
document.body.appendChild(darkToggle);

darkToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('dark-mode');
});
let currentLang = 'ar'; // اللغة الافتراضية

function setLanguage(lang) {
    currentLang = lang;
    const hub = document.querySelector('.identity-hub');
    hub.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;

    // تحديث كل العناصر النصية
    document.querySelectorAll('[data-i18n-key]').forEach(el => {
        const key = el.getAttribute('data-i18n-key');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // تحديث زر التبديل
    const switchBtn = document.getElementById('lang-toggle').querySelector('.lang-text');
    switchBtn.textContent = translations[lang].switch_lang;

    // تحديث العنوان
    document.title = translations[lang].doc_title;

    // نطق الصوت عند التبديل (اختياري)
    const msg = new SpeechSynthesisUtterance(
        lang === 'ar' ? "تم التبديل إلى العربية" : "Switched to English"
    );
    msg.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    window.speechSynthesis.speak(msg);

    // تحديث بيانات المحفظة و الرسم البياني
    document.getElementById('last-activity').textContent = web3Data.activity[lang];
    renderChart(web3Data.chartData, lang);
}

// حدث التبديل عند الضغط على الزر
document.getElementById('lang-toggle').addEventListener('click', () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
});
const web3Data = {
    balance: '35000',
    activity: {
        ar: 'آخر إيداع BAT: 12:30 م',
        en: 'Last BAT deposit logged: 12:30 PM'
    },
    chartData: [20000, 25000, 22000, 30000, 35000]
};
const translations = {
  ar: {
    name: "محمد حامد . brave",
    title: "مهندس حلول لامركزية | Decentralized Solutions Engineer",
    connect_btn: "ربط المحفظة",
    ...
  },
  en: {
    name: "MOHAMMAD HAMED . brave",
    title: "Decentralized Solutions Engineer",
    connect_btn: "Connect Wallet",
    ...
  }
};
function setLanguage(lang) {
    document.querySelectorAll('[data-i18n-key]').forEach(el => {
        const key = el.getAttribute('data-i18n-key');
        el.textContent = translations[lang][key];
    });
}

// مثال على زر التبديل:
document.getElementById('lang-toggle').addEventListener('click', () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    currentLang = newLang;
    setLanguage(newLang);
});
const hoverSound = new Audio('hover.mp3');
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => hoverSound.play());
});
// Starfield animation
const canvas = document.getElementById('starfield');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');
const stars = [];
for(let i=0; i<200; i++){
    stars.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, size: Math.random()*2+1});
}
function animateStars(){
    ctx.fillStyle = 'rgba(0,0,10,0.5)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    stars.forEach(s => {
        ctx.fillStyle = '#39FF14';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI*2);
        ctx.fill();
        s.y += 0.5;
        if(s.y>canvas.height) s.y = 0;
    });
    requestAnimationFrame(animateStars);
}
animateStars();
http://hoverSound.play
document.addEventListener('mousemove', e => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    document.querySelectorAll('.card').forEach(card => {
        card.style.transform = translate(-${x*10}px, -${y*10}px);
    });
});
function toggleLang(){
    const newLang = currentLang==='ar'?'en':'ar';
    setLanguage(newLang);
    document.getElementById('bg-music').play(); // ممكن صوت عند التبديل
}
document.getElementById('lang-toggle').addEventListener('click', toggleLang);
const canvas = document.getElementById('starfield');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');
const stars = [];
for(let i=0;i<200;i++){
    stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, size:Math.random()*2+1});
}
function animateStars(){
    ctx.fillStyle = 'rgba(0,0,10,0.5)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    stars.forEach(s=>{
        ctx.fillStyle='#39FF14';
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
        ctx.fill();
        s.y+=0.5;
        if(s.y>canvas.height)s.y=0;
    });
    requestAnimationFrame(animateStars);
}
animateStars();
const hoverSound = new Audio('https://www.soundjay.com/buttons/sounds/button-09.mp3');
document.querySelectorAll('.action-btn').forEach(btn=>{
    btn.addEventListener('mouseenter', ()=>hoverSound.play());
});