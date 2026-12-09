const canvas = document.querySelector('#particles');
const context = canvas.getContext('2d');
const particles = [];
const particleCount = 90;

function resizeCanvas() {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * pixelRatio;
  canvas.height = window.innerHeight * pixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createParticle() {
  // Pick a random color between rgb(0, 255, 127) and rgb(127, 0, 255).
  const colorPosition = Math.random();
  const red = Math.round(127 * colorPosition);
  const green = Math.round(255 * (1 - colorPosition));
  const blue = Math.round(127 + 128 * colorPosition);

  return {
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 2 + 0.5,
    speedX: (Math.random() - 0.5) * 0.35,
    speedY: (Math.random() - 0.5) * 0.35,
    opacity: Math.random() * 0.6 + 0.2,
    color: `rgb(${red}, ${green}, ${blue})`
  };
}

function drawParticles() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const particle of particles) {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.x < 0 || particle.x > window.innerWidth) particle.speedX *= -1;
    if (particle.y < 0 || particle.y > window.innerHeight) particle.speedY *= -1;

    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fillStyle = particle.color.replace('rgb', 'rgba').replace(')', `, ${particle.opacity})`);
    context.shadowBlur = 10;
    context.shadowColor = particle.color;
    context.fill();
  }

  requestAnimationFrame(drawParticles);
}

canvas.style.position = 'fixed';
canvas.style.inset = '0';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';

for (let index = 0; index < particleCount; index += 1) {
  particles.push(createParticle());
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawParticles();

//Sinhala Page Script 

const sinhalaDialog = document.querySelector('.sdial');
if (sinhalaDialog) {
    sinhalaDialog.showModal();
    sinhalaDialog.querySelector('.conbtn')?.addEventListener('click', () => {
        sinhalaDialog.close();
    });
}

const placeholder = document.querySelector('#sinbox');
const text_disp = document.querySelector('#sintext');
const prop_disp1 = document.querySelector('#p9');
const prop_disp2 = document.querySelector('#p10');
const prop_disp3 = document.querySelector('#p11');
const prop_disp4 = document.querySelector('#p12');
const prop_displ= document.querySelector('#lnum4');

let extract_array = [];

const filtall3 = document.querySelector("#all3");
const filtbk1 = document.querySelector('#bk1');
const filtbk2 = document.querySelector('#bk2');
const filtbk3 = document.querySelector('#bk3');
const filtflagged3 = document.querySelector('#fxx');
const filterButtons3 = [filtall3, filtbk1, filtbk2, filtbk3].filter(Boolean);
const flaggedExtractIndices = [];
const flagButton3 = document.querySelector('#xx');
let flaggedExtractFilterActive = false;
let currentExtractIndex = null;
const extractTypesByFilter = {
    bk1: 'book',
    bk2: 'book2',
    bk3: 'book3'
};

if (filterButtons3.length > 0) {
    const activeFilter = filterButtons3.find(button => button.classList.contains('active'));
    (activeFilter || filtall3 || filterButtons3[0]).classList.add('active');

    for (const button of filterButtons3) {
        button.addEventListener('click', () => {
            for (const filterButton of filterButtons3) {
                filterButton.classList.toggle('active', filterButton === button);
            }
            flaggedExtractFilterActive = false;
            if (filtflagged3) filtflagged3.classList.remove('activex');
            updateExtract();
        });
    }
}

if (flagButton3) {
    flagButton3.disabled = true;
    flagButton3.addEventListener('click', () => {
        if (currentExtractIndex !== null && !flaggedExtractIndices.includes(currentExtractIndex)) {
            flaggedExtractIndices.push(currentExtractIndex);
        }
        updateExtract();
    });
}

if (filtflagged3) {
    filtflagged3.addEventListener('click', () => {
        flaggedExtractFilterActive = !flaggedExtractFilterActive;
        filtflagged3.classList.toggle('activex', flaggedExtractFilterActive);
        updateExtract();
    });
}



extract_array[1] = {
    text: "Pansiya Panas Jathaka Potha",
    property1: "Source",
    property1_value: "Pali Jathakatta Kathawa",
    property2: "Era",
    property2_value: "Kurunegala",
    property3: "",
    property3_value: "",
    type: "Book",
}

extract_array[2] = {
    text: "ඇතුළු නුවර හුන් දිළිඳුන් පිටත් කරවා පිටි නුවර ලැවූ seක",
    property1: "Source",
    property1_value: "සතර කන් මන්රණය",
    property2: "Conversation between",
    property2_value: "මHaහෞෂධ",
    property3: "Timeline",
    property3_value: "Miyulu Nuwara Watalema",
    property4: "Shows:",
    property4: "උපාය කකෞෂලයය",
    type: "L1",
}

extract_array[3] = {
    text: "පින්වත්නි, කතපි හැම ‘සතුකරෝ වටලා ගත්කතෝ කව් දැ’ යි කනාසතා",
    property1: "Source",
    property1_value: "සතර කන් මන්රණය",
    property2: "Conversation between",
    property2_value: "මHaහෞෂධ",
    property3: "Timeline",
    property3_value: "Miyulu Nuwara Watalema",
    property4: "Shows:",
    property4: "උපාය කකෞෂලයය",
    type: "L1",
}

extract_array[4] = {
    text: "සැට රියන් උණ දණ්ඩඩක් කගන්වා",
    property1: "Source",
    property1_value: "සතර කන් මන්රණය",
    property2: "Conversation between",
    property2_value: "මHaහෞෂධ",
    property3: "Timeline",
    property3_value: "Miyulu Nuwara Watalema",
    property4: "Shows:",
    property4: "උපාය කකෞෂලයය",
    type: "L1",
}

extract_array[5] = {
    text: "නැගී සටුව! ආචාරීනි, නැගී සටුව! ආචාරීනි, මම බාලකයමි; කතාපකග් මුනුබුරු තරමට ඇත්කතමි.",
    property1: "Source",
    property1_value: "සතර කන් මන්රණය",
    property2: "Conversation between",
    property2_value: "මHaහෞෂධ",
    property3: "Timeline",
    property3_value: "Dharma War",
    property4: "Shows:",
    property4: "උපාය කකෞෂලයය",
    type: "L1",
}

extract_array[6] = {
    text: "නැගී සටුව! ආචාරීනි, නැගී සටුව! ආචාරීනි, මම බාලyeමි; කතාපකග් මුනුබුරු තරමට ඇත්කතමි.",
    property1: "Source",
    property1_value: "සතර කන් මන්රණය",
    property2: "Conversation between",
    property2_value: "මHaහෞෂධ",
    property3: "Timeline",
    property3_value: "Dharma War",
    property4: "Shows:",
    property4: "උපාය කකෞෂලයය",
    type: "L1",
}

extract_array[7] = {
    text: "“සාල්කලක ලාලා පාතට බානාකකකනකුන් කමන් ක",
    property1: "Source", 
    property1_value: "සතර කන් මන්රණය",
    property2: "Conversation between",
    property2_value: "මHaහෞෂධ",
    property3: "Timeline",
    property3_value: "Dharma War",
    property4: "Shows:",
    property4: "උපාය කකෞෂලයය",
    type: "L1",
}

const sinbg = document.querySelector('#bgsinx');
const sinbgNext = document.querySelector('#bgsin-next');
let activeSinBackground = sinbg;
let currentIMG = 1; 

let rng = 1;
function updateExtract() {
    const activeFilter = filterButtons3.find(button => button.classList.contains('active'));
    const activeType = activeFilter && extractTypesByFilter[activeFilter.id];
    const allowedTypes = activeType ? [activeType] : null;
    const candidates = extract_array
        .map((extract, index) => ({ extract, index }))
        .filter(({ extract, index }) => extract && (
            !allowedTypes || allowedTypes.includes(extract.type.toLowerCase())
        ) && (!flaggedExtractFilterActive || flaggedExtractIndices.includes(index)));

    if (candidates.length === 0) {
        console.error(`No Sinhala extracts match filter ${activeFilter ? activeFilter.id : 'all3'}.`);
        if (flaggedExtractFilterActive) {
            if (placeholder) placeholder.hidden = true;
            const propertyContainer = document.querySelector('.property-box3');
            if (propertyContainer) propertyContainer.hidden = true;
            if (flagButton3) flagButton3.disabled = true;
        }
        return;
    }

    const selected = candidates[Math.floor(Math.random() * candidates.length)];
    rng = selected.index;
    currentExtractIndex = rng;
    if (flagButton3) flagButton3.disabled = false;
    if (placeholder) placeholder.hidden = false;
    const propertyContainer = document.querySelector('.property-box3');
    if (propertyContainer) propertyContainer.hidden = false;
    text_disp.textContent = extract_array[rng].text;
    prop_disp1.textContent = extract_array[rng].property1;

    for (const [index, propertyElement] of [[2, prop_disp2], [3, prop_disp3], [4, prop_disp4]]) {
        const property = extract_array[rng][`property${index}`];
        const propertyValue = extract_array[rng][`property${index}_value`];

        propertyElement.textContent = property;
        propertyElement.classList.toggle(
            'is-hidden',
            property.trim() === '' && propertyValue.trim() === ''
        );
    }
    currentIMG++;
    if (currentIMG > 4) {
        currentIMG = 1;
    }
    const nextBackground = activeSinBackground === sinbg ? sinbgNext : sinbg;
    if (nextBackground) {
        nextBackground.src = `iosbg/ios${currentIMG}.png`;
        nextBackground.classList.add('is-active');
        activeSinBackground.classList.remove('is-active');
        activeSinBackground = nextBackground;
    }
}

if (placeholder) {
    placeholder.addEventListener('click', updateExtract);
}

if (prop_disp1) {
    prop_disp1.addEventListener('mouseover', () => {
        prop_disp1.textContent = extract_array[rng].property1_value;
});
}

if (prop_disp2) {
    prop_disp2.addEventListener('mouseover', () => {
        prop_disp2.textContent = extract_array[rng].property2_value;
});
}

if (prop_disp3) {
    prop_disp3.addEventListener('mouseover', () => {
        prop_disp3.textContent = extract_array[rng].property3_value;
});
}

if (prop_disp4) {
    prop_disp4.addEventListener('mouseover', () => {
        prop_disp4.textContent = extract_array[rng].property4_value;
});
}