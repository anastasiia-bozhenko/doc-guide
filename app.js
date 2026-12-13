const cardsContainer = document.getElementById('cardsContainer');
const searchInput = document.getElementById('searchInput');
const regionFilter = document.getElementById('regionFilter');
const docFilter = document.getElementById('docFilter');
const resultsCount = document.getElementById('resultsCount');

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

// Первый запуск
renderCards(DOCUMENTS_DB);