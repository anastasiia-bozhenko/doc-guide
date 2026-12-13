const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const regionFilter = document.getElementById('regionFilter');
const docFilter = document.getElementById('docFilter');
const resultsCount = document.getElementById('resultsCount');

// === РЕНДЕР КАРТОЧЕК СТРАН ===
function renderCards(list) {
  cardsContainer.innerHTML = '';
  resultsCount.textContent = `Найдено стран: ${list.length}`;

  if (list.length === 0) {
    cardsContainer.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200">
        <p class="text-slate-500">Ничего не найдено. Попробуйте изменить запрос.</p>
      </div>
    `;
    return;
  }

  list.forEach(item => {
    const docsBadges = item.documents.map(doc => 
      `<span class="inline-block px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md">${doc}</span>`
    ).join('');

    const specimenButtons = item.specimenLinks.map(link => 
      `<a href="${link.url}" target="_blank" class="flex items-center justify-between w-full px-3 py-2 text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition">
        <span>📄 ${link.title}</span>
        <span>↗</span>
      </a>`
    ).join('');

    const verifyButtons = item.verifyLinks.length > 0 
      ? item.verifyLinks.map(link => 
          `<a href="${link.url}" target="_blank" class="flex items-center justify-between w-full px-3 py-2 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition">
            <span>✅ ${link.title}</span>
            <span>↗</span>
          </a>`
        ).join('')
      : `<p class="text-xs text-slate-400 italic py-1">Открытый гос. чекер недоступен</p>`;

    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between';
    
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <h2 class="text-lg font-bold text-slate-900">${item.country}</h2>
            <span class="text-xs text-slate-400">${item.region}</span>
          </div>
          <span class="px-2.5 py-1 text-xs font-mono font-semibold bg-slate-900 text-white rounded-lg">${item.code}</span>
        </div>

        <div class="flex flex-wrap gap-1.5 mb-4">
          ${docsBadges}
        </div>

        <div class="bg-amber-50/70 border border-amber-100 rounded-xl p-3 mb-4">
          <p class="text-xs text-slate-700 leading-relaxed"><strong class="text-amber-900">На что смотреть:</strong> ${item.notes}</p>
        </div>
      </div>

      <div class="space-y-3 pt-3 border-t border-slate-100">
        <div>
          <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Образцы документов</span>
          <div class="space-y-1.5">${specimenButtons}</div>
        </div>
        <div>
          <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Проверка подлинности</span>
          <div class="space-y-1.5">${verifyButtons}</div>
        </div>
      </div>
    `;

    cardsContainer.appendChild(card);
  });
}

function filterData() {
  const query = searchInput.value.toLowerCase().trim();
  const region = regionFilter.value;
  const docType = docFilter.value.toLowerCase();

  const filtered = DOCUMENTS_DB.filter(item => {
    const matchesSearch = item.country.toLowerCase().includes(query) || item.code.toLowerCase().includes(query);
    const matchesRegion = region === 'all' || item.region === region;
    const matchesDoc = docType === 'all' || item.documents.some(d => d.toLowerCase().includes(docType));
    return matchesSearch && matchesRegion && matchesDoc;
  });

  renderCards(filtered);
}

searchInput.addEventListener('input', filterData);
regionFilter.addEventListener('change', filterData);
docFilter.addEventListener('change', filterData);

renderCards(DOCUMENTS_DB);


// === ЛОГИКА ВАЛИДАТОРА MRZ (ICAO DOC 9303) ===
const mrzModal = document.getElementById('mrzModal');
const openMrzBtn = document.getElementById('openMrzBtn');
const closeMrzBtn = document.getElementById('closeMrzBtn');
const mrzInput = document.getElementById('mrzInput');
const validateMrzBtn = document.getElementById('validateMrzBtn');
const clearMrzBtn = document.getElementById('clearMrzBtn');
const fillSampleMrz = document.getElementById('fillSampleMrz');
const mrzResult = document.getElementById('mrzResult');

openMrzBtn.addEventListener('click', () => {
  mrzModal.classList.remove('hidden');
  mrzModal.classList.add('flex');
});

closeMrzBtn.addEventListener('click', () => {
  mrzModal.classList.add('hidden');
  mrzModal.classList.remove('flex');
});

mrzModal.addEventListener('click', (e) => {
  if (e.target === mrzModal) {
    mrzModal.classList.add('hidden');
    mrzModal.classList.remove('flex');
  }
});

clearMrzBtn.addEventListener('click', () => {
  mrzInput.value = '';
  mrzResult.classList.add('hidden');
  mrzResult.innerHTML = '';
});

fillSampleMrz.addEventListener('click', () => {
  mrzInput.value = "P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10";
});

function calcCheckDigit(str) {
  const weights = [7, 3, 1];
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    let val = 0;
    if (ch >= '0' && ch <= '9') val = ch.charCodeAt(0) - 48;
    else if (ch >= 'A' && ch <= 'Z') val = ch.charCodeAt(0) - 55;
    else if (ch === '<') val = 0;
    else return -1;
    sum += val * weights[i % 3];
  }
  return String(sum % 10);
}

function formatMrzDate(yymmdd) {
  if (!/^\d{6}$/.test(yymmdd)) return yymmdd;
  return `${yymmdd.slice(4, 6)}.${yymmdd.slice(2, 4)}.${yymmdd.slice(0, 2)}`;
}

function parseNames(raw) {
  const parts = raw.split('<<');
  const surname = (parts[0] || '').replace(/</g, ' ').trim();
  const given = (parts[1] || '').replace(/</g, ' ').trim();
  return `${surname} ${given}`.trim();
}

validateMrzBtn.addEventListener('click', () => {
  const lines = mrzInput.value
    .toUpperCase()
    .split('\n')
    .map(l => l.replace(/\s+/g, '').trim())
    .filter(l => l.length > 0);

  mrzResult.classList.remove('hidden');

  if (lines.length < 2 || lines.length > 3) {
    mrzResult.innerHTML = `<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">Ошибка формата: должно быть 2 строки (паспорт/виза) или 3 строки (ID-карта). Сейчас строк: ${lines.length}.</div>`;
    return;
  }

  let format = '';
  let checks = [];
  let fields = {};

  // TD3: Паспорт (2 строки по 44 символа)
  if (lines.length === 2 && lines[0].length === 44 && lines[1].length === 44) {
    format = 'TD3 (Паспорт, 2×44)';
    const l1 = lines[0], l2 = lines[1];

    const docNum = l2.slice(0, 9);
    const docCheck = l2[9];
    const birth = l2.slice(13, 19);
    const birthCheck = l2[19];
    const expiry = l2.slice(21, 27);
    const expiryCheck = l2[27];
    const personal = l2.slice(28, 42);
    const personalCheck = l2[42];
    const compositeData = l2.slice(0, 10) + l2.slice(13, 20) + l2.slice(21, 43);
    const compositeCheck = l2[43];

    checks = [
      { label: 'Номер документа', expected: calcCheckDigit(docNum), actual: docCheck, value: docNum.replace(/</g, '') },
      { label: 'Дата рождения', expected: calcCheckDigit(birth), actual: birthCheck, value: formatMrzDate(birth) },
      { label: 'Срок действия', expected: calcCheckDigit(expiry), actual: expiryCheck, value: formatMrzDate(expiry) },
      { label: 'Личный номер (опц.)', expected: personal.replace(/</g, '') === '' && personalCheck === '<' ? '<' : calcCheckDigit(personal), actual: personalCheck, value: personal.replace(/</g, '') || '—' },
      { label: 'Общая контрольная сумма', expected: calcCheckDigit(compositeData), actual: compositeCheck, value: 'Композитная' }
    ];

    fields = {
      type: l1.slice(0, 2).replace(/</g, ''),
      issuer: l1.slice(2, 5).replace(/</g, ''),
      name: parseNames(l1.slice(5)),
      nationality: l2.slice(10, 13).replace(/</g, ''),
      sex: l2[20] === '<' ? 'Не указан' : l2[20]
    };
  }
  // TD1: ID-карта (3 строки по 30 символов)
  else if (lines.length === 3 && lines[0].length === 30 && lines[1].length === 30 && lines[2].length === 30) {
    format = 'TD1 (ID-карта / ВНЖ, 3×30)';
    const l1 = lines[0], l2 = lines[1], l3 = lines[2];

    const docNum = l1.slice(5, 14);
    const docCheck = l1[14];
    const birth = l2.slice(0, 6);
    const birthCheck = l2[6];
    const expiry = l2.slice(8, 14);
    const expiryCheck = l2[14];
    const compositeData = l1.slice(5, 30) + l2.slice(0, 7) + l2.slice(8, 15) + l2.slice(18, 29);
    const compositeCheck = l2[29];

    checks = [
      { label: 'Номер документа', expected: calcCheckDigit(docNum), actual: docCheck, value: docNum.replace(/</g, '') },
      { label: 'Дата рождения', expected: calcCheckDigit(birth), actual: birthCheck, value: formatMrzDate(birth) },
      { label: 'Срок действия', expected: calcCheckDigit(expiry), actual: expiryCheck, value: formatMrzDate(expiry) },
      { label: 'Общая контрольная сумма', expected: calcCheckDigit(compositeData), actual: compositeCheck, value: 'Композитная' }
    ];

    fields = {
      type: l1.slice(0, 2).replace(/</g, ''),
      issuer: l1.slice(2, 5).replace(/</g, ''),
      name: parseNames(l3),
      nationality: l2.slice(15, 18).replace(/</g, ''),
      sex: l2[7] === '<' ? 'Не указан' : l2[7]
    };
  }
  // TD2: 2 строки по 36 символов
  else if (lines.length === 2 && lines[0].length === 36 && lines[1].length === 36) {
    format = 'TD2 (Документ 2×36)';
    const l1 = lines[0], l2 = lines[1];

    const docNum = l2.slice(0, 9);
    const docCheck = l2[9];
    const birth = l2.slice(13, 19);
    const birthCheck = l2[19];
    const expiry = l2.slice(21, 27);
    const expiryCheck = l2[27];
    const compositeData = l2.slice(0, 10) + l2.slice(13, 20) + l2.slice(21, 35);
    const compositeCheck = l2[35];

    checks = [
      { label: 'Номер документа', expected: calcCheckDigit(docNum), actual: docCheck, value: docNum.replace(/</g, '') },
      { label: 'Дата рождения', expected: calcCheckDigit(birth), actual: birthCheck, value: formatMrzDate(birth) },
      { label: 'Срок действия', expected: calcCheckDigit(expiry), actual: expiryCheck, value: formatMrzDate(expiry) },
      { label: 'Общая контрольная сумма', expected: calcCheckDigit(compositeData), actual: compositeCheck, value: 'Композитная' }
    ];

    fields = {
      type: l1.slice(0, 2).replace(/</g, ''),
      issuer: l1.slice(2, 5).replace(/</g, ''),
      name: parseNames(l1.slice(5)),
      nationality: l2.slice(10, 13).replace(/</g, ''),
      sex: l2[20] === '<' ? 'Не указан' : l2[20]
    };
  } else {
    mrzResult.innerHTML = `<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">Нестандартная длина строк (${lines.map(l => l.length).join(' / ')}). Ожидается: 2×44 (TD3), 3×30 (TD1) или 2×36 (TD2). Проверьте, не обрезались ли символы &lt; по краям.</div>`;
    return;
  }

  const allValid = checks.every(c => c.expected === c.actual);

  const checksHtml = checks.map(c => {
    const ok = c.expected === c.actual;
    return `
      <div class="flex items-center justify-between py-1.5 px-3 rounded-lg ${ok ? 'bg-emerald-50/70 text-emerald-900' : 'bg-rose-50 text-rose-900'} text-xs">
        <div>
          <span class="font-medium">${c.label}:</span> <span class="font-mono">${c.value}</span>
        </div>
        <div class="font-mono font-semibold">
          ${ok ? `✅ OK (${c.actual})` : `❌ Ошибка (в MRZ: ${c.actual}, расчёт: ${c.expected})`}
        </div>
      </div>
    `;
  }).join('');

  mrzResult.innerHTML = `
    <div class="p-3.5 rounded-xl border ${allValid ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'} flex items-center justify-between">
      <span class="text-xs font-bold">${allValid ? '✅ Все контрольные суммы совпадают' : '⚠️ Обнаружено несовпадение контрольных сумм (возможна подделка или опечатка OCR)'}</span>
      <span class="text-[11px] font-mono bg-white/80 px-2 py-0.5 rounded">${format}</span>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
      <div><span class="text-slate-400 block text-[10px]">ТИП / СТРАНА ВЫДАЧИ</span><strong class="font-mono">${fields.type} / ${fields.issuer}</strong></div>
      <div><span class="text-slate-400 block text-[10px]">ГРАЖДАНСТВО</span><strong class="font-mono">${fields.nationality}</strong></div>
      <div><span class="text-slate-400 block text-[10px]">ПОЛ</span><strong>${fields.sex}</strong></div>
      <div class="col-span-2 sm:col-span-1"><span class="text-slate-400 block text-[10px]">ВЛАДЕЛЕЦ</span><strong>${fields.name}</strong></div>
    </div>

    <div class="space-y-1.5">
      ${checksHtml}
    </div>
  `;
});