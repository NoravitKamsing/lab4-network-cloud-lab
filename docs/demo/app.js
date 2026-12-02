const scenario = document.querySelector('#scenario');
const reload = document.querySelector('#reload');
const feedback = document.querySelector('#feedback');
const request = document.querySelector('#request');
const services = document.querySelector('#services');

const labels = {
  operational: 'ทำงานปกติ',
  degraded: 'ตอบสนองช้า',
  down: 'ปิดปรับปรุง',
};

function renderServices(items) {
  for (const item of items) {
    const row = document.createElement('li');
    const name = document.createElement('strong');
    name.className = 'service-name';
    const dot = document.createElement('i');
    dot.classList.add('dot');
    dot.setAttribute('aria-hidden', 'true');
    const status = document.createElement('span');

    if (Object.hasOwn(labels, item.state)) {
      dot.classList.add(item.state);
      status.textContent = labels[item.state];
    } else {
      status.textContent = 'ไม่ทราบสถานะ';
    }

    name.append(dot, item.name);
    row.append(name, status);
    services.append(row);
  }
}

async function loadServices() {
  reload.disabled = true;
  services.replaceChildren();
  feedback.dataset.kind = 'loading';
  feedback.textContent = 'กำลังโหลดข้อมูล…';
  const url = new URL(scenario.value, window.location.href);
  request.textContent = `GET ${url.pathname}`;

  try {
    const response = await fetch(url, { cache: 'no-store' });
    request.textContent += ` · HTTP ${response.status}`;
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    renderServices(data.services);
    feedback.dataset.kind = 'success';
    feedback.textContent = `โหลดข้อมูลสำเร็จ ${data.services.length} บริการ`;
  } catch (error) {
    feedback.dataset.kind = 'error';
    feedback.textContent = `โหลดข้อมูลไม่สำเร็จ (${error.message})`;
  } finally {
    reload.disabled = false;
  }
}

reload.addEventListener('click', loadServices);
loadServices();
