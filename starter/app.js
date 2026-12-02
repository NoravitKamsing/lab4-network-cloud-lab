const statusMessage = document.querySelector('#status');
const services = document.querySelector('#services');
const buttons = document.querySelectorAll('button[data-source]');

const labels = {
  operational: 'ทำงานปกติ',
  degraded: 'ตอบสนองช้า',
  down: 'ปิดปรับปรุง',
};

function showStatus(message, kind) {
  statusMessage.textContent = message;
  statusMessage.dataset.kind = kind;
}

function renderServices(items) {
  for (const { name, state } of items) {
    const row = document.createElement('li');
    const label = Object.hasOwn(labels, state) ? labels[state] : 'ไม่ทราบสถานะ';
    row.textContent = `${name} · ${label}`;
    services.append(row);
  }
}

async function loadServices(source) {
  // TODO 1 เรียก showStatus เพื่อแสดงข้อความกำลังโหลด
  // TODO 2 ใช้ fetch(source) ตรวจ response.ok และอ่าน response.json()
  // TODO 3 ส่ง data.services ไปยัง renderServices แล้วแสดงข้อความสำเร็จ
  // TODO 4 ใช้ try/catch แสดงข้อผิดพลาดเมื่อ HTTP status ไม่สำเร็จ
  showStatus(`โค้ดตั้งต้น · เติม TODO เพื่อโหลด ${source}`, 'ready');
}

for (const button of buttons) {
  button.addEventListener('click', async () => {
    services.replaceChildren();
    buttons.forEach((control) => { control.disabled = true; });
    try {
      await loadServices(button.dataset.source);
    } finally {
      buttons.forEach((control) => { control.disabled = false; });
    }
  });
}
