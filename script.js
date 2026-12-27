const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
}

const fileInput = document.getElementById('drawingFile');
const fileTitle = document.getElementById('fileTitle');
const fileHint = document.getElementById('fileHint');
if (fileInput) {
  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    if (file) {
      fileTitle.textContent = `Файл выбран: ${file.name}`;
      fileHint.textContent = `${(file.size / 1024 / 1024).toFixed(2)} МБ • готов к отправке`;
    }
  });
}

const form = document.getElementById('rfqForm');
const success = document.getElementById('formSuccess');
if (form && success) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.hidden = false;
    form.reset();
    if (fileTitle) fileTitle.textContent = 'Прикрепить чертёж или 3D-модель';
    if (fileHint) fileHint.textContent = 'PDF, DWG, DXF, STEP, IGES до 50 МБ';
  });
}
