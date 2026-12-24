/* =========================================
   แบบทดสอบ ANIMAL INSIDE — 12 ข้อ (8 สัตว์)
   ธีมเรื่องราว: หนึ่งวันเงียบ ๆ ในเมืองสีน้ำเงิน
   สัตว์: 'fox' | 'owl' | 'wolf' | 'dolphin' | 'elephant' | 'cat' | 'raven' | 'deer'
   คะแนน: primary (+2) / secondary (+1)
   สมดุล: ทุกสัตว์ปรากฏเป็นหลัก 6 ครั้ง และรอง 6 ครั้งเท่ากันทั้งหมด
   ========================================= */
const quizQuestions = [
  {
    scene: 'เช้าวันฝนพรำ',
    question: 'เช้านี้คุณตื่นขึ้นมาพร้อมเสียงฝนเบา ๆ นอกหน้าต่าง ไม่มีใครรีบเร่งคุณ สิ่งแรกที่คุณอยากทำคือ...',
    options: [
      { text: 'ค่อย ๆ ตื่นตามจังหวะของตัวเอง นอนมองแสงฝนและสังเกตรายละเอียดเล็ก ๆ บนเพดานเงียบ ๆ', primary: 'cat', secondary: 'owl' },
      { text: 'รับรู้บรรยากาศรอบตัวก่อน แล้วนึกถึงสิ่งที่วางแผนหรือเคยเจอมาเพื่อค่อย ๆ เลือกจังหวะของวันนี้', primary: 'deer', secondary: 'elephant' },
      { text: 'ลองเปลี่ยนกิจวัตรที่ทำอยู่ประจำสักอย่าง หยิบมุมใหม่หรือทางเลือกที่ปกติไม่ค่อยได้ลองขึ้นมาทำ', primary: 'raven', secondary: 'fox' },
      { text: 'ทักคุยแลกเปลี่ยนเรื่องเช้าวันนี้กับคนรอบข้าง เพื่อช่วยเชื่อมภาพรวมของวันให้ชัดและอุ่นขึ้น', primary: 'dolphin', secondary: 'wolf' }
    ]
  },
  {
    scene: 'ซองจดหมายสีฟ้า',
    question: 'พอสายหน่อย มีซองจดหมายสีฟ้าจาง ๆ สอดอยู่ใต้ประตู ข้างในมีเพียงแผนที่เมืองเล็ก ๆ คุณจะ...',
    options: [
      { text: 'กางแผนที่ดูทั้งเมืองก่อนว่าแต่ละจุดเชื่อมกันอย่างไร แล้วค่อยพิจารณารอบด้านก่อนเริ่มก้าวแรก', primary: 'wolf', secondary: 'deer' },
      { text: 'ไล่ดูสัญลักษณ์และรายละเอียดเล็ก ๆ บนแผนที่ แล้วออกเดินไปสำรวจมุมที่สนใจด้วยตัวเองเงียบ ๆ', primary: 'owl', secondary: 'cat' },
      { text: 'มองหาทางลัดหรือซอยเล็ก ๆ ที่คนส่วนใหญ่น่าจะมองข้าม เพราะอยากลองเส้นทางที่ไม่คุ้นเคยดูสักครั้ง', primary: 'fox', secondary: 'raven' },
      { text: 'นึกเทียบกับสถานที่ที่เคยไปมาแล้ว แล้วลองถามไถ่คนแถวนั้นเพื่อแลกเปลี่ยนข้อมูลก่อนออกเดิน', primary: 'elephant', secondary: 'dolphin' }
    ]
  },
  {
    scene: 'เสียงดนตรีในตรอกหิน',
    question: 'ระหว่างเดินตามแผนที่ คุณผ่านตรอกเล็ก ๆ ที่มีเสียงดนตรีแผ่วเบาไหลออกมาจากร้านเก่าแห่งหนึ่ง คุณจะ...',
    options: [
      { text: 'เดินเข้าไปทักทายและฟังเรื่องเล่าจากคนในร้าน พอได้เรียนรู้อะไรบ้างแล้วค่อยเดินต่อในทางของตัวเอง', primary: 'dolphin', secondary: 'cat' },
      { text: 'อยากลองตามเสียงเพลงที่ไม่คุ้นหูเข้าไปดู พร้อมสงสัยว่าเรื่องราวของร้านนี้เชื่อมกับทั้งตรอกอย่างไร', primary: 'raven', secondary: 'wolf' },
      { text: 'หยุดฟังเพราะทำนองชวนให้นึกถึงความทรงจำบางอย่าง แล้วค่อย ๆ จับรายละเอียดเสียงเครื่องดนตรีที่ซ่อนอยู่', primary: 'elephant', secondary: 'owl' },
      { text: 'สังเกตประตูข้างหรือมุมเงียบ ๆ ที่คนอื่นเดินผ่านเลยไป ก่อนจะค่อย ๆ หยุดฟังและประเมินบรรยากาศรอบร้าน', primary: 'fox', secondary: 'deer' }
    ]
  },
  {
    scene: 'ร้านเครื่องเขียนเก่า',
    question: 'แผนที่พาคุณมาหยุดหน้าร้านเครื่องเขียนเล็ก ๆ เจ้าของร้านวางของ 4 ชิ้นให้หยิบได้ฟรีหนึ่งชิ้น คุณเลือก...',
    options: [
      { text: 'สมุดกระดาษเก่าลายคลาสสิก เหมือนเตือนว่าสิ่งที่เคยผ่านมาสามารถต่อยอดเป็นทางเลือกใหม่ได้เสมอ', primary: 'elephant', secondary: 'fox' },
      { text: 'แว่นขยายอันจิ๋วดีไซน์แปลกตา เผื่อเอาไว้ส่องดูรายละเอียดเล็ก ๆ ที่ปกติไม่เคยสังเกตเห็น', primary: 'owl', secondary: 'raven' },
      { text: 'ปากกาหมึกซึมที่เหมาะทั้งไว้จดบันทึกระหว่างทางของตัวเอง และไว้ส่งต่อโปสการ์ดคุยกับใครสักคน', primary: 'cat', secondary: 'dolphin' },
      { text: 'เข็มทิศทองเหลืองกับแผนที่ภาพรวมเมือง ช่วยให้เห็นภาพใหญ่ทั้งหมดก่อนตัดสินใจเดินต่อ', primary: 'deer', secondary: 'wolf' }
    ]
  },
  {
    scene: 'จัตุรัสริมคลองยามบ่าย',
    question: 'ฟ้าเริ่มเปิดเป็นสีฟ้าอ่อน ระหว่างเดินผ่านริมคลอง มีคนแปลกหน้าเข้ามาถามทางด้วยสีหน้ากังวลเล็กน้อย คุณมักจะ...',
    options: [
      { text: 'ชวนคุยสั้น ๆ ให้แน่ใจว่าเขาอยากแวะอะไร แล้วแนะนำทางเลี่ยงดี ๆ ที่คนส่วนใหญ่อาจมองไม่เห็น', primary: 'fox', secondary: 'dolphin' },
      { text: 'เล่าเส้นทางหลักทั้งย่านให้เห็นความเชื่อมโยง โดยอิงจากจุดสังเกตที่คุณเคยเดินผ่านแล้วจำได้แม่น', primary: 'wolf', secondary: 'elephant' },
      { text: 'ตั้งใจฟังและสังเกตสีหน้าความรีบร้อนของเขา ก่อนค่อย ๆ อธิบายรายละเอียดทีละจุดอย่างรอบคอบ', primary: 'deer', secondary: 'owl' },
      { text: 'บอกทางสายที่คนไม่ค่อยเดินแต่บรรยากาศแปลกใหม่น่าสนใจ แล้วปล่อยให้เขาเลือกสำรวจต่อในแบบของตัวเอง', primary: 'cat', secondary: 'raven' }
    ]
  },
  {
    scene: 'ม้านั่งริมสะพาน',
    question: 'พอเดินเพลิน คุณแวะนั่งพักริมสะพาน มองแสงแดดอ่อน ๆ สะท้อนผิวน้ำสีคราม ในช่วงเวลาเงียบแบบนี้ ใจของคุณมักจะ...',
    options: [
      { text: 'เผลอมองรายละเอียดเล็ก ๆ บนผิวน้ำ แล้วค่อย ๆ เชื่อมโยงว่าทุกสิ่งรอบตัวสอดคล้องกันอย่างเงียบ ๆ', primary: 'owl', secondary: 'wolf' },
      { text: 'นึกอยากลองมองมุมใหม่ที่ยังไม่เคยลอง โดยเอาบทเรียนจากครั้งก่อน ๆ มาเป็นจุดตั้งต้นในใจ', primary: 'raven', secondary: 'elephant' },
      { text: 'รับรู้บรรยากาศและผู้คนที่เดินผ่านไปมา พร้อมแอบคิดว่าเรื่องราวของแต่ละคนน่าแลกเปลี่ยนฟังแค่ไหน', primary: 'dolphin', secondary: 'deer' },
      { text: 'นั่งนิ่ง ๆ ลองนึกถึงทางเลือกอื่นที่คนอื่นอาจไม่ค่อยคิดถึง ก่อนจะตัดสินใจตามจังหวะของตัวเอง', primary: 'fox', secondary: 'cat' }
    ]
  },
  {
    scene: 'แผนที่ปลิวไปตามลม',
    question: 'อยู่ ๆ ลมแรงก็พัดแผนที่ในมือปลิวไปตกใกล้พุ่มไม้ข้างทาง คุณจะทำอย่างไรต่อ?',
    options: [
      { text: 'ไม่รีบตื่นตกใจ เพราะพอจำโครงสร้างหลักของเมืองได้แล้ว แถมคิดว่าอาจได้เจอเส้นทางอื่นที่ดีกว่าเดิม', primary: 'wolf', secondary: 'fox' },
      { text: 'ปล่อยไปก็ได้ แล้วเดินต่อด้วยสัญชาตญาณของตัวเอง โดยมีประสบการณ์จากถนนที่ผ่านมาช่วยนำทาง', primary: 'cat', secondary: 'elephant' },
      { text: 'หยุดดูทิศทางลมและสิ่งรอบตัวสักครู่ ก่อนลองตามไปยังตรอกแปลกใหม่ที่ไม่เคยคิดจะเข้าไปมาก่อน', primary: 'deer', secondary: 'raven' },
      { text: 'สังเกตร่องรอยตามทางและลองทักถามคนที่เดินผ่าน เผื่อได้แลกเปลี่ยนข้อมูลว่ากระดาษปลิวไปทางไหน', primary: 'dolphin', secondary: 'owl' }
    ]
  },
  {
    scene: 'ทางแยกที่ไม่คุ้นเคย',
    question: 'เดินมาถึงทางแยกที่ไม่ได้เขียนไว้บนแผนที่ แต่ละฝั่งดูน่าสนใจต่างกัน คุณเลือกเส้นทางอย่างไร?',
    options: [
      { text: 'สนใจฝั่งที่ดูแปลกตาและไม่คุ้นเคยที่สุด แต่ก็ยังหยุดสังเกตบรรยากาศรอบข้างให้แน่ใจก่อนก้าวไป', primary: 'raven', secondary: 'deer' },
      { text: 'มองไปสุดสายตาว่าแต่ละสายเชื่อมไปส่วนไหนของเมือง แล้วค่อยเลือกทางที่ตรงกับจังหวะของตัวเองที่สุด', primary: 'wolf', secondary: 'cat' },
      { text: 'ก้มดูป้ายเล็ก ๆ หรือร่องรอยตามพื้นจนเจอทางแยกย่อยที่คนอื่นแทบไม่สังเกต แล้วค่อยลองเดินตามนั้น', primary: 'owl', secondary: 'fox' },
      { text: 'เทียบลักษณะถนนกับที่เคยเจอมาก่อน พร้อมลองถามคนท้องถิ่นแถวนั้นเพื่อฟังมุมมองจากประสบการณ์จริง', primary: 'elephant', secondary: 'dolphin' }
    ]
  },
  {
    scene: 'หลบฝนใต้ชายคาไม้',
    question: 'ฝนรอบเย็นเทลงมาเบา ๆ คุณต้องยืนหลบฝนใต้ชายคาร่วมกับคนแปลกหน้าอีกหนึ่งคน บรรยากาศแบบไหนที่คุณจะสบายที่สุด?',
    options: [
      { text: 'ชวนคุยแลกเปลี่ยนเรื่องราวเบา ๆ สักประโยค เพราะบางครั้งมุมมองของคนอื่นก็เผยทางเลือกใหม่ให้เราเห็น', primary: 'dolphin', secondary: 'fox' },
      { text: 'จับบรรยากาศรอบตัวว่าอีกฝ่ายอยากคุยหรืออยากเงียบ แล้วเลือกเว้นระยะที่สบายใจกับทั้งคู่', primary: 'deer', secondary: 'cat' },
      { text: 'นึกถึงวันที่เคยหลบฝนแบบนี้มาก่อน แล้วลองทำอะไรต่างจากเดิม เช่น สเก็ตช์เสียงฝนเป็นลายเส้นลงสมุด', primary: 'elephant', secondary: 'raven' },
      { text: 'มองจังหวะหยดฝนและท่าทางของผู้คนบนถนน แล้วเชื่อมโยงมันเป็นภาพเมืองยามเย็นที่มีจังหวะชีวิตชัดเจน', primary: 'owl', secondary: 'wolf' }
    ]
  },
  {
    scene: 'ร้านไฟอุ่นยามพลบค่ำ',
    question: 'พอฝนซา คุณแวะนั่งในร้านเบเกอรี่เล็ก ๆ ที่เปิดไฟสีส้มอุ่น บนโต๊ะมีสมุดคอมเมนต์วางอยู่ คุณอยากเขียนอะไรลงไป?',
    options: [
      { text: 'เขียนสั้น ๆ ในแบบที่เป็นตัวเองที่สุด พร้อมเลือกถ้อยคำที่อ่านแล้วทำให้บรรยากาศในร้านดูละมุนขึ้น', primary: 'cat', secondary: 'deer' },
      { text: 'ลองทิ้งคำถามสนุก ๆ หรือเกมทายปริศนาเล็ก ๆ เอาไว้ เผื่อคนที่มานั่งต่อได้เขียนโต้ตอบแลกเปลี่ยนกัน', primary: 'raven', secondary: 'dolphin' },
      { text: 'จดพิกัดมุมลับหรือทริกเล็ก ๆ ที่เจอระหว่างทางไว้ เผื่อเป็นตัวเลือกและบทเรียนดี ๆ ให้คนที่แวะมาทีหลัง', primary: 'fox', secondary: 'elephant' },
      { text: 'เรียบเรียงเรื่องราวทั้งวันให้เชื่อมโยงกันเป็นตอนสั้น ๆ พร้อมเก็บรายละเอียดของแสงไฟและกลิ่นขนมปัง', primary: 'wolf', secondary: 'owl' }
    ]
  },
  {
    scene: 'ข้อความด้านหลังแผนที่',
    question: 'เมื่อพลิกด้านหลังแผนที่ที่ชื้นฝน จึงเพิ่งเห็นข้อความจาง ๆ ว่า "บางครั้งคำตอบไม่ได้อยู่ในเส้นทางที่ตรงที่สุด" คุณนึกถึงอะไรก่อน?',
    options: [
      { text: 'ประสบการณ์ที่ผ่านมาสอนเสมอว่า ทุกทางอ้อมล้วนมีความหมายที่ค่อย ๆ เชื่อมกันเป็นภาพใหญ่', primary: 'elephant', secondary: 'wolf' },
      { text: 'เวลาหยุดสังเกตรายละเอียดรอบข้าง เรามักเจอทางเลือกอื่นที่คนส่วนใหญ่เดินผ่านไปเลย', primary: 'fox', secondary: 'owl' },
      { text: 'อยากหยุดคิดตามช้า ๆ แล้วเก็บประโยคนี้ไปชวนคนรอบข้างคุยต่อ เพื่อฟังมุมมองของแต่ละคน', primary: 'deer', secondary: 'dolphin' },
      { text: 'เชื่ออยู่แล้วว่าการเลือกเดินตามแบบของตัวเองและกล้าลองทางที่ไม่คุ้นเคย มักพาไปเจอสิ่งที่มีค่า', primary: 'cat', secondary: 'raven' }
    ]
  },
  {
    scene: 'ก่อนหลับในคืนสีน้ำเงินเข้ม',
    question: 'กลับถึงห้องแล้ววางของที่ได้มาจากวันนี้ไว้ข้างโคมไฟ ก่อนหลับตาลง ความรู้สึกไหนที่ติดค้างอยู่ในใจมากที่สุด?',
    options: [
      { text: 'มองเห็นทั้งวันเชื่อมโยงกันเป็นเรื่องเดียวกัน และรู้สึกสบายใจที่พรุ่งนี้ยังมีทางเลือกอีกมากรออยู่', primary: 'wolf', secondary: 'fox' },
      { text: 'เก็บรายละเอียดเล็ก ๆ ของวันนี้ใส่ความทรงจำ เหมือนจัดเรียงบทเรียนอีกหนึ่งชิ้นให้เข้าที่อย่างสงบ', primary: 'owl', secondary: 'elephant' },
      { text: 'ภูมิใจที่ได้ลองมุมใหม่ ๆ ที่ไม่คุ้นเคย และยังคงเลือกเดินในแบบที่สบายใจกับตัวเองเสมอ', primary: 'raven', secondary: 'cat' },
      { text: 'นึกถึงบทสนทนากับผู้คนที่เจอตลอดวัน แล้วค่อย ๆ ไตร่ตรองความรู้สึกที่เกิดขึ้นก่อนหลับตา', primary: 'dolphin', secondary: 'deer' }
    ]
  }
];

// เก็บตำแหน่งข้อที่เลือก (0-3) หรือ null ถ้ายังไม่ตอบ
let currentIndex = 0;
const selectedAnswers = new Array(quizQuestions.length).fill(null);

// อ้างอิง Element ในหน้า quiz.html
const progressText = document.getElementById('progress-text');
const progressPercent = document.getElementById('progress-percent');
const progressBar = document.getElementById('progress-bar');
const quizCard = document.getElementById('quiz-card');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

function formatNumber(num) {
  return String(num).padStart(2, '0');
}

function renderQuestion() {
  const total = quizQuestions.length;
  const current = quizQuestions[currentIndex];
  const percent = Math.round(((currentIndex + 1) / total) * 100);

  // อัปเดตแถบความคืบหน้า
  progressText.textContent = `Question ${formatNumber(currentIndex + 1)} / ${formatNumber(total)}`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;

  // อัปเดตเลขข้อพร้อมชื่อฉากและคำถาม
  questionNumber.textContent = `No. ${formatNumber(currentIndex + 1)} · ${current.scene}`;
  questionText.textContent = current.question;

  // สร้างปุ่มตัวเลือกใหม่ (ไม่มีตัวอักษร a. b. c. d.)
  optionsList.innerHTML = '';
  current.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-item';
    button.setAttribute('role', 'radio');

    const isSelected = selectedAnswers[currentIndex] === index;
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-checked', isSelected ? 'true' : 'false');

    const labelSpan = document.createElement('span');
    labelSpan.className = 'option-label';
    labelSpan.textContent = option.text;

    button.appendChild(labelSpan);

    button.addEventListener('click', () => {
      selectedAnswers[currentIndex] = index;
      updateSelectionUI(index);
      btnNext.disabled = false;
    });

    optionsList.appendChild(button);
  });

  // อัปเดตปุ่มย้อนกลับ / คำถามต่อไป
  btnPrev.disabled = currentIndex === 0;
  btnNext.disabled = selectedAnswers[currentIndex] === null;
  btnNext.textContent =
    currentIndex === total - 1 ? 'เปิดหน้าตัวตนของฉัน' : 'คำถามต่อไป →';

  // เล่นแอนิเมชันพลิกหน้ากระดาษ
  quizCard.classList.remove('fade-in');
  void quizCard.offsetWidth;
  quizCard.classList.add('fade-in');
}

function updateSelectionUI(selectedIdx) {
  const buttons = optionsList.querySelectorAll('.option-item');
  buttons.forEach((btn, idx) => {
    const active = idx === selectedIdx;
    btn.classList.toggle('selected', active);
    btn.setAttribute('aria-checked', active ? 'true' : 'false');
  });
}

function calculateResult() {
  const scores = {
    fox: 0,
    owl: 0,
    wolf: 0,
    dolphin: 0,
    elephant: 0,
    cat: 0,
    raven: 0,
    deer: 0
  };

  selectedAnswers.forEach((choiceIndex, qIndex) => {
    if (choiceIndex === null) return;
    const picked = quizQuestions[qIndex].options[choiceIndex];
    if (!picked) return;
    scores[picked.primary] += 2;
    scores[picked.secondary] += 1;
  });

  // หาคะแนนสูงสุด (ถ้าเสมอกัน ใช้คำตอบหลักข้อท้ายสุดในกลุ่มที่เสมอตัดสิน)
  const maxScore = Math.max(...Object.values(scores));
  const topAnimals = Object.keys(scores).filter((key) => scores[key] === maxScore);
  let winner = topAnimals[0];

  for (let i = selectedAnswers.length - 1; i >= 0; i -= 1) {
    const idx = selectedAnswers[i];
    if (idx === null) continue;
    const ansAnimal = quizQuestions[i].options[idx].primary;
    if (topAnimals.includes(ansAnimal)) {
      winner = ansAnimal;
      break;
    }
  }

  // เก็บสัตว์รองที่คะแนนตามมาใกล้เคียงที่สุดไว้เล่าเป็นอีกด้านหนึ่ง
  const runnerUp = Object.keys(scores)
    .filter((key) => key !== winner)
    .sort((a, b) => scores[b] - scores[a])[0];

  localStorage.setItem(
    'animalInsideResult',
    JSON.stringify({ animal: winner, runnerUp, scores, answers: selectedAnswers })
  );

  window.location.href = `result.html?animal=${encodeURIComponent(winner)}`;
}

btnPrev.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
});

btnNext.addEventListener('click', () => {
  if (selectedAnswers[currentIndex] === null) return;

  if (currentIndex < quizQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    calculateResult();
  }
});

renderQuestion();