const DOCUMENTS_DB = [
  // === БАЗОВЫЕ СТРАНЫ ===
  {
    country: "Украина",
    code: "UA / UKR",
    region: "Европа",
    documents: ["Паспорт (ID-карта)", "Загранпаспорт", "Водительское удостоверение", "ВНЖ (Посвідка)"],
    notes: "ID-карта с 2016 года (9-значный номер, 13-значный УНЗР). ВУ нового образца имеют 3-значный код категории и срок действия.",
    specimenLinks: [
      { title: "PRADO (Образцы ЕС)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/UKR/index.html" },
      { title: "ГМС Украины (Образцы)", url: "https://dmsu.gov.ua/" }
    ],
    verifyLinks: [
      { title: "Проверка недействительных документов (ГМС)", url: "https://nd.dmsu.gov.ua/" },
      { title: "Проверка ВУ (МВД)", url: "https://opendata.hsc.gov.ua/check-driver-license/" }
    ]
  },
  {
    country: "Польша",
    code: "PL / POL",
    region: "Европа",
    documents: ["ID-карта (Dowód osobisty)", "Паспорт", "Водительское удостоверение", "Карта побыту (ВНЖ)"],
    notes: "Серия и номер ID-карты: 3 буквы и 6 цифр. Номер PESEL — 11 цифр (первые 6 — дата рождения ГГММДД).",
    specimenLinks: [
      { title: "PRADO (Польша)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/POL/index.html" }
    ],
    verifyLinks: [
      { title: "Реестр аннулированных ID-карт", url: "https://www.gov.pl/web/gov/sprawdz-czy-dowod-osobisty-jest-uniewazniony" },
      { title: "Проверка водительского удостоверения (moj.gov.pl)", url: "https://moj.gov.pl/uslugi/engine/ng/index?xFormsAppName=UprawnieniaKierowcow&xFormsOrigin=EXTERNAL" }
    ]
  },
  {
    country: "Германия",
    code: "DE / DEU",
    region: "Европа",
    documents: ["ID-карта (Personalausweis)", "Паспорт (Reisepass)", "Водительское удостоверение", "ВНЖ (Aufenthaltstitel)"],
    notes: "В номере Personalausweis не используются гласные буквы (A, E, I, O, U) и буквы B, D, Q, S — это помогает отличать подделки.",
    specimenLinks: [
      { title: "PRADO (Германия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/DEU/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Молдова",
    code: "MD / MDA",
    region: "Европа",
    documents: ["ID-карта (Buletin de identitate)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "IDNP (персональный код) состоит из 13 цифр, начинается с цифры 2 (для выданных после 2000-х).",
    specimenLinks: [
      { title: "PRADO (Молдова)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/MDA/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка действительности документов (ASP)", url: "https://www.asp.gov.md/" }
    ]
  },
  {
    country: "Казахстан",
    code: "KZ / KAZ",
    region: "Азия",
    documents: ["Удостоверение личности", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "ИИН состоит из 12 цифр: первые 6 цифр — дата рождения (ГГММДД), 7-я цифра указывает на век рождения и пол.",
    specimenLinks: [
      { title: "EdisonTD (База образцов)", url: "https://www.edisontd.net/" }
    ],
    verifyLinks: [
      { title: "Проверка действительности документов (eGov)", url: "https://egov.kz/" }
    ]
  },
  {
    country: "Бразилия",
    code: "BR / BRA",
    region: "Америка",
    documents: ["ID-карта (CIN / RG)", "Паспорт", "Водительское удостоверение (CNH)"],
    notes: "Единый налоговый номер CPF (11 цифр) теперь является основным идентификатором в новой карте CIN. На CNH есть QR-код для верификации.",
    specimenLinks: [
      { title: "PRADO (Бразилия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/BRA/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка статуса CPF (Receita Federal)", url: "https://servicos.receita.fazenda.gov.br/Servicos/CPF/ConsultaSituacao/ConsultaPublica.asp" }
    ]
  },

  // === ЕВРОПА ===
  {
    country: "Литва",
    code: "LT / LTU",
    region: "Европа",
    documents: ["ID-карта (Asmens tapatybės kortelė)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "Asmens kodas — 11 цифр: 1-я цифра (3/4 для XX в., 5/6 для XXI в.), далее дата рождения ГГММДД. Номер ID-карты — 8 цифр.",
    specimenLinks: [
      { title: "PRADO (Литва)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/LTU/index.html" }
    ],
    verifyLinks: [
      { title: "Реестр недействительных документов (МВД)", url: "https://www.ird.lt/en/services/invalid-documents-search" }
    ]
  },
  {
    country: "Латвия",
    code: "LV / LVA",
    region: "Европа",
    documents: ["ID-карта (Personas apliecība)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "Персональный код (Personas kods) — 11 цифр через дефис (XXXXXX-XXXXX). Новые коды с 2017 года начинаются на '32' и не содержат дату рождения.",
    specimenLinks: [
      { title: "PRADO (Латвия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/LVA/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка действительности документов (PMLP)", url: "https://www.pmlp.gov.lv/en" },
      { title: "Проверка ВУ (CSDD)", url: "https://e.csdd.lv/vadapl/" }
    ]
  },
  {
    country: "Эстония",
    code: "EE / EST",
    region: "Европа",
    documents: ["ID-карта (Isikutunnistus)", "Паспорт", "Водительское удостоверение", "ВНЖ / e-Residency"],
    notes: "Isikukood — 11 цифр (век/пол + ГГММДД). Номер ID-карты — 2 буквы и 7 цифр. Карты e-Residency не дают права на въезд и имеют специальную пометку.",
    specimenLinks: [
      { title: "PRADO (Эстония)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/EST/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка статуса документа (PPA)", url: "https://www.politsei.ee/en/inquiries/validity-of-document" }
    ]
  },
  {
    country: "Финляндия",
    code: "FI / FIN",
    region: "Европа",
    documents: ["ID-карта (Henkilökortti)", "Паспорт", "Водительское удостоверение", "ВНЖ (Oleskelulupa)"],
    notes: "HETU (личный код) имеет формат ДДММГГXZZZC, где разделитель X: '+' (XIX в.), '-' (XX в.), 'A' (XXI в.). ВУ не является официальным удостоверением личности для банков/KYC.",
    specimenLinks: [
      { title: "PRADO (Финляндия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/FIN/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Норвегия",
    code: "NO / NOR",
    region: "Европа",
    documents: ["ID-карта (Nasjonalt ID-kort)", "Паспорт", "Водительское удостоверение", "ВНЖ (Oppholdskort)"],
    notes: "Fødselsnummer — 11 цифр (ДДММГГ + 5 цифр). ID-карты бывают двух цветов: с правом поездок по ЕС (бордовая шапка) и только для Норвегии (зеленая шапка, без гражданства).",
    specimenLinks: [
      { title: "PRADO (Норвегия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/NOR/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Швеция",
    code: "SE / SWE",
    region: "Европа",
    documents: ["Нац. ID-карта", "ID-карта Skatteverket", "Паспорт", "Водительское удостоверение", "ВНЖ (UT-kort)"],
    notes: "Personnummer — 10 или 12 цифр (ГГГГММДД-XXXX). Различай: National ID (выдает полиция, есть гражданство и MRZ) и Skatteverket ID (выдает налоговая, гражданство не указано).",
    specimenLinks: [
      { title: "PRADO (Швеция)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/SWE/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка паспортов и ID (Полиция Швеции)", url: "https://polisen.se/en/services-and-permits/passport-and-national-id-card/" }
    ]
  },
  {
    country: "Дания",
    code: "DK / DNK",
    region: "Европа",
    documents: ["Паспорт", "Водительское удостоверение", "ВНЖ (Opholdskort)"],
    notes: "В Дании нет полноценной общенациональной ID-карты для поездок по ЕС (муниципальные ID не имеют MRZ). CPR-номер — 10 цифр (ДДММГГ-XXXX).",
    specimenLinks: [
      { title: "PRADO (Дания)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/DNK/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Исландия",
    code: "IS / ISL",
    region: "Европа",
    documents: ["ID-карта (Nafnskírteini)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "Kennitala — 10 цифр (ДДММГГ-XXXX, последняя цифра 9 для 1900-х, 0 для 2000-х). С 2024 года выпускаются новые ID-карты с MRZ для поездок по ЕЭЗ.",
    specimenLinks: [
      { title: "PRADO (Исландия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/ISL/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Швейцария",
    code: "CH / CHE",
    region: "Европа",
    documents: ["ID-карта (Identitätskarte)", "Паспорт", "Водительское удостоверение", "ВНЖ (Ausländerausweis B/C/L/G)"],
    notes: "Номер AHV — 13 цифр, начинается с '756.'. У иностранцев ВНЖ делится по категориям: L (краткосрочный), B (годовой), C (ПМЖ), G (приграничный).",
    specimenLinks: [
      { title: "PRADO (Швейцария)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/CHE/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Австрия",
    code: "AT / AUT",
    region: "Европа",
    documents: ["ID-карта (Personalausweis)", "Паспорт (Reisepass)", "Водительское удостоверение", "ВНЖ (Aufenthaltstitel)"],
    notes: "Номер паспорта — 1 буква и 7 цифр (в новых образцах с 2023 г. изменен дизайн и защитные элементы). Номер ID-карты — 8 цифр.",
    specimenLinks: [
      { title: "PRADO (Австрия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/AUT/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Бельгия",
    code: "BE / BEL",
    region: "Европа",
    documents: ["ID-карта (eID)", "Паспорт", "Водительское удостоверение", "ВНЖ (Карты A, B, C, F, K, L, M)"],
    notes: "Национальный номер (Rijksregisternummer) — 11 цифр (ГГ.ММ.ДД-XXX.CC), контрольная сумма (97 - (число mod 97)). В новых eID фото продублировано в чипе и прозрачном окне.",
    specimenLinks: [
      { title: "PRADO (Бельгия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/BEL/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка статуса ID-карты (CheckDoc)", url: "https://www.checkdoc.be/" }
    ]
  },
  {
    country: "Люксембург",
    code: "LU / LUX",
    region: "Европа",
    documents: ["ID-карта (Carte d'identité)", "Паспорт", "Водительское удостоверение", "ВНЖ (Titre de séjour)"],
    notes: "Национальный идентификационный номер (Matricule) — 13 цифр (ГГГГММДД + 5 цифр). Надписи в документах на трех языках: французском, немецком и люксембургском.",
    specimenLinks: [
      { title: "PRADO (Люксембург)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/LUX/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Ирландия",
    code: "IE / IRL",
    region: "Европа",
    documents: ["Passport Card", "Паспорт", "Водительское удостоверение", "ВНЖ (IRP Card)"],
    notes: "В Ирландии нет обязательной внутренней ID-карты; для поездок по ЕС оформляется пластиковая Passport Card (срок действия 5 лет). Резидентам-негражданам выдается Irish Residence Permit (IRP).",
    specimenLinks: [
      { title: "PRADO (Ирландия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/IRL/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Португалия",
    code: "PT / PRT",
    region: "Европа",
    documents: ["ID-карта (Cartão de Cidadão)", "Паспорт", "Водительское удостоверение", "ВНЖ (Título de Residência)"],
    notes: "Cartão de Cidadão объединяет 4 номера на обороте: гражданский (NIC), налоговый (NIF — 9 цифр), соцстрах (NISS — 11 цифр) и медицину (SNS — 9 цифр).",
    specimenLinks: [
      { title: "PRADO (Португалия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/PRT/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Венгрия",
    code: "HU / HUN",
    region: "Европа",
    documents: ["ID-карта (Személyazonosító igazolvány)", "Паспорт", "Водительское удостоверение", "ВНЖ (Tartózkodási engedély)"],
    notes: "Номер e-ID карты (с 2016 г.) — 6 цифр и 2 буквы (например, 123456AB). Адрес регистрации в карту не вносится, для него существует отдельная карточка (Lakcímkártya).",
    specimenLinks: [
      { title: "PRADO (Венгрия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/HUN/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Словакия",
    code: "SK / SVK",
    region: "Европа",
    documents: ["ID-карта (Občiansky preukaz)", "Паспорт", "Водительское удостоверение", "ВНЖ (Povolenie na pobyt)"],
    notes: "Rodné číslo — 9 или 10 цифр (ГГММДД/XXXX; у женщин к месяцу прибавляется +50). Номер ID-карты — 2 буквы и 6 цифр.",
    specimenLinks: [
      { title: "PRADO (Словакия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/SVK/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка утерянных/недействительных ID (МВД)", url: "https://www.minv.sk/?patranie-po-dokladoch" }
    ]
  },
  {
    country: "Румыния",
    code: "RO / ROU",
    region: "Европа",
    documents: ["ID-карта (Carte de identitate)", "Паспорт", "Водительское удостоверение", "ВНЖ (Permis de ședere)"],
    notes: "CNP — 13 цифр (1-я цифра пол/век, далее ГГММДД). Старые ID-карты (формат ID1 крупнее обычной банковской карты) постепенно заменяются на электронные CEI стандарта ID1.",
    specimenLinks: [
      { title: "PRADO (Румыния)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/ROU/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Болгария",
    code: "BG / BGR",
    region: "Европа",
    documents: ["ID-карта (Лична карта)", "Паспорт", "Водительское удостоверение", "ВНЖ (Разрешение за пребиваване)"],
    notes: "ЕГН (Единен граждански номер) — 10 цифр: ГГММДД (для родившихся после 2000 г. к месяцу +40). Номер личной карты — 9 цифр (начинается на 6 в старых или AA в новых с 2024 г.).",
    specimenLinks: [
      { title: "PRADO (Болгария)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/BGR/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка валидности документов (МВД Болгарии)", url: "https://www.mvr.bg/en/administrative-services/electronic-services/check-validity-of-bulgarian-personal-documents" }
    ]
  },
  {
    country: "Хорватия",
    code: "HR / HRV",
    region: "Европа",
    documents: ["ID-карта (Osobna iskaznica)", "Паспорт (Putovnica)", "Водительское удостоверение", "ВНЖ"],
    notes: "OIB (личный идентификационный номер) — 11 случайных цифр (не содержит дату рождения). Номер ID-карты — 9 цифр.",
    specimenLinks: [
      { title: "PRADO (Хорватия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/HRV/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Словения",
    code: "SI / SVN",
    region: "Европа",
    documents: ["ID-карта (Osebna izkaznica)", "Паспорт (Potni list)", "Водительское удостоверение", "ВНЖ"],
    notes: "EMŠO — 13 цифр (ДДММГГГ + 50 + пол + контроль). С 2022 года выпускаются биометрические ID-карты нового образца с QR-кодом и повышенной защитой.",
    specimenLinks: [
      { title: "PRADO (Словения)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/SVN/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Сербия",
    code: "RS / SRB",
    region: "Европа",
    documents: ["ID-карта (Лична карта)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "JMBG — 13 цифр (ДДММГГГ + код региона 70-79 для Сербии + пол + контроль). Номер ID-карты — 9 цифр.",
    specimenLinks: [
      { title: "PRADO (Сербия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/SRB/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Албания",
    code: "AL / ALB",
    region: "Европа",
    documents: ["ID-карта (Letërnjoftim)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "NID (персональный номер) — 10 символов: буква/цифра года + месяц/день + 4 цифры + контрольная буква. Новые ID-карты имеют поликарбонатную основу и лазерную гравировку.",
    specimenLinks: [
      { title: "PRADO (Албания)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/ALB/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Босния и Герцеговина",
    code: "BA / BIH",
    region: "Европа",
    documents: ["ID-карта (Lična karta / Osobna iskaznica)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "JMBG — 13 цифр. В документах используются два алфавита (латиница и кириллица). Номер ID-карты — 9 символов (буквы и цифры).",
    specimenLinks: [
      { title: "PRADO (Босния и Герцеговина)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/BIH/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка статуса документов (IDDEEA)", url: "https://www.iddeea.gov.ba/" }
    ]
  },
  {
    country: "Северная Македония",
    code: "MK / MKD",
    region: "Европа",
    documents: ["ID-карта (Лична карта)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "ЕМБГ — 13 цифр. Старые документы с названием 'Republic of Macedonia' (без 'North') утратили силу в 2024 году согласно Преспанскому соглашению.",
    specimenLinks: [
      { title: "PRADO (Северная Македония)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/MKD/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Греция",
    code: "GR / GRC",
    region: "Европа",
    documents: ["ID-карта (Δελτίο Ταυτότητας)", "Паспорт", "Водительское удостоверение", "ВНЖ (Άδεια Διαμονής)"],
    notes: "Старые бумажные ламинированные ID-карты голубого цвета (без MRZ, данные заполнены от руки или печатной машинкой) постепенно заменяются на новые пластиковые eID с 2023 года.",
    specimenLinks: [
      { title: "PRADO (Греция)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/GRC/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Беларусь",
    code: "BY / BLR",
    region: "Европа",
    documents: ["Паспорт (книжка)", "ID-карта (биометрическая)", "Биометрический паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "Идентификационный номер — 14 символов (цифра пола/века + ДДММГГ + код региона + 3 цифры + буква + контрольная цифра). С 2021 г. выдаются пластиковые ID-карты.",
    specimenLinks: [
      { title: "PRADO (Беларусь)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/BLR/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка недействительных документов (МВД РБ)", url: "https://mvd.gov.by/ru/service/proverka-nedeystvitelnyh-dokumentov" }
    ]
  },

  // === АЗИЯ ===
  {
    country: "Грузия",
    code: "GE / GEO",
    region: "Азия",
    documents: ["ID-карта (პირადობის მოწმობა)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "Личный номер (პირადი ნომერი) — 11 цифр. Данные в картах дублируются на грузинском и английском языках.",
    specimenLinks: [
      { title: "PRADO (Грузия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/GEO/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка документов (Дома юстиции / SDA)", url: "https://sda.gov.ge/" }
    ]
  },
  {
    country: "Армения",
    code: "AM / ARM",
    region: "Азия",
    documents: ["ID-карта (Նույնականացման քարտ)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "Номер общественных услуг (SSN) — 10 цифр (ДДММГГ + 4 цифры). В старых синих паспортах 9 символов (2 буквы + 7 цифр).",
    specimenLinks: [
      { title: "PRADO (Армения)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/ARM/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Азербайджан",
    code: "AZ / AZE",
    region: "Азия",
    documents: ["ID-карта (Şəxsiyyət vəsiqəsi)", "Паспорт", "Водительское удостоверение", "ВНЖ"],
    notes: "FIN-код — 7 буквенно-цифровых символов (находится в правом нижнем углу ID-карты и в MRZ-строке паспорта). Новые ID-карты с чипом выдаются с 2018 года.",
    specimenLinks: [
      { title: "PRADO (Азербайджан)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/AZE/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Узбекистан",
    code: "UZ / UZB",
    region: "Азия",
    documents: ["ID-карта", "Загранпаспорт (бордовый)", "Биометрический паспорт (зеленый)", "Водительское удостоверение"],
    notes: "ПИНФЛ — 14 цифр (пол/век + ДДММГГ + код района + 3 цифры + контрольная цифра). С 2021 года внутренние зеленые паспорта заменяются на ID-карты.",
    specimenLinks: [
      { title: "PRADO (Узбекистан)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/UZB/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка документов (ЕПИГУ / my.gov.uz)", url: "https://my.gov.uz/" }
    ]
  },
  {
    country: "ОАЭ",
    code: "AE / ARE",
    region: "Азия",
    documents: ["Emirates ID", "Паспорт", "Водительское удостоверение", "Резидентская виза"],
    notes: "Emirates ID — обязательная карта для всех граждан и резидентов. Номер имеет формат 784-ГГГГ-XXXXXXX-X (784 — код ОАЭ). Бумажные вклейки виз в паспорта отменены в пользу Emirates ID.",
    specimenLinks: [
      { title: "PRADO (ОАЭ)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/ARE/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка статуса Emirates ID и визы (ICP)", url: "https://smartservices.icp.gov.ae/echannels/web/client/default.html#/fileValidity" }
    ]
  },
  {
    country: "Таиланд",
    code: "TH / THA",
    region: "Азия",
    documents: ["Нац. ID-карта (Thai National ID)", "Паспорт", "Водительское удостоверение", "Pink Card (ID для иностранцев)"],
    notes: "Номер Thai ID — 13 цифр (формат X-XXXX-XXXXX-XX-X). На лицевой стороне даты указаны по буддийскому календарю (на 543 года больше григорианского; в MRZ — григорианский).",
    specimenLinks: [
      { title: "PRADO (Таиланд)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/THA/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Вьетнам",
    code: "VN / VNM",
    region: "Азия",
    documents: ["ID-карта (CCCD / Căn cước)", "Паспорт", "Водительское удостоверение", "Карта резидента (TRC)"],
    notes: "Новые ID-карты (Căn cước с 2024 г. и CCCD с 2021 г.) содержат 12-значный личный номер и QR-код в правом верхнем углу с зашитыми ФИО и датой рождения.",
    specimenLinks: [
      { title: "PRADO (Вьетнам)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/VNM/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Малайзия",
    code: "MY / MYS",
    region: "Азия",
    documents: ["MyKad (ID-карта)", "Паспорт", "Водительское удостоверение", "i-Kad (ID для экспатов)"],
    notes: "Номер MyKad (NRIC) — 12 цифр через дефис: ГГММДД-PB-###G (PB — код штата/страны рождения, последняя цифра G нечетная у мужчин, четная у женщин).",
    specimenLinks: [
      { title: "PRADO (Малайзия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/MYS/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Индонезия",
    code: "ID / IDN",
    region: "Азия",
    documents: ["e-KTP (ID-карта)", "Паспорт", "Водительское удостоверение (SIM)", "KITAS / KITAP (ВНЖ)"],
    notes: "NIK (номер e-KTP) — 16 цифр: 6 цифр кода региона + ДДММГГ (у женщин к дню прибавляется +40) + 4 цифры. Карта выдается бессрочно ('SEUMUR HIDUP').",
    specimenLinks: [
      { title: "PRADO (Индонезия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/IDN/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Филиппины",
    code: "PH / PHL",
    region: "Азия",
    documents: ["PhilID (National ID)", "Паспорт", "Водительское удостоверение (LTO)", "UMID / Postal ID"],
    notes: "В стране в ходу несколько равнозначных ID: пластиковая/бумажная ePhilID (16-значный PSN), UMID и водительские права LTO. На PhilID сзади есть QR-код для верификации.",
    specimenLinks: [
      { title: "PRADO (Филиппины)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/PHL/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка PhilID по QR (PSA Verify)", url: "https://verify.philsys.gov.ph/" }
    ]
  },
  {
    country: "Южная Корея",
    code: "KR / KOR",
    region: "Азия",
    documents: ["ID-карта (주민등록증)", "Паспорт", "Водительское удостоверение", "Residence Card (ARC)"],
    notes: "Регистрационный номер (RRN) — 13 цифр (ГГММДД-XXXXXXX; 7-я цифра: 1/2 для граждан XX в., 3/4 для XXI в., 5/6/7/8 для иностранцев). Новые паспорта с 2021 г. темно-синие.",
    specimenLinks: [
      { title: "PRADO (Южная Корея)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/KOR/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка Residence Card иностранца (HiKorea)", url: "https://www.hikorea.go.kr/info/InfoFrnRegNoChkR.pt" }
    ]
  },
  {
    country: "Япония",
    code: "JP / JPN",
    region: "Азия",
    documents: ["My Number Card (マイナンバーカード)", "Паспорт", "Водительское удостоверение", "Zairyu Card (ВНЖ)"],
    notes: "В Японии популярно подтверждать личность по водительским правам или карте My Number (12 цифр). Иностранцам выдается Zairyu Card (в правом верхнем углу — статус и срок пребывания).",
    specimenLinks: [
      { title: "PRADO (Япония)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/JPN/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка номера Zairyu Card (Иммиграция Японии)", url: "https://lapse-immi.moj.go.jp/ZEC/appl/e0/ZEC2/pages/FZECST011.aspx" }
    ]
  },

  // === АМЕРИКА ===
  {
    country: "Мексика",
    code: "MX / MEX",
    region: "Америка",
    documents: ["INE / IFE (карта избирателя)", "Паспорт", "Водительское удостоверение", "Карта резидента (INM)"],
    notes: "Главный внутренний документ — карта избирателя INE (выдается с 18 лет). Содержит 18-значный код CURP и два QR-кода на обороте. В разных штатах дизайн ВУ отличается.",
    specimenLinks: [
      { title: "PRADO (Мексика)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/MEX/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка карты избирателя INE", url: "https://listanominal.ine.mx/scpln/" },
      { title: "Проверка кода CURP (GOB.MX)", url: "https://www.gob.mx/curp/" }
    ]
  },
  {
    country: "Аргентина",
    code: "AR / ARG",
    region: "Америка",
    documents: ["DNI (Documento Nacional de Identidad)", "Паспорт", "Водительское удостоверение"],
    notes: "Номер DNI — 7 или 8 цифр (у иностранцев-резидентов начинается с 90–96 млн). На карте также указан номер CUIL (11 цифр: префикс + DNI + контрольная цифра) и номер бланка (Trámite).",
    specimenLinks: [
      { title: "PRADO (Аргентина)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/ARG/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Чили",
    code: "CL / CHL",
    region: "Америка",
    documents: ["ID-карта (Cédula de Identidad)", "Паспорт", "Водительское удостоверение"],
    notes: "RUN / RUT — 8 или 9 символов с контрольной цифрой или буквой 'K' через дефис (например, 12.345.678-K). У иностранцев номер RUN начинается с 20–27 млн.",
    specimenLinks: [
      { title: "PRADO (Чили)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/CHL/index.html" }
    ],
    verifyLinks: [
      { title: "Проверка действительности Cédula (Registro Civil)", url: "https://www.registrocivil.cl/" }
    ]
  },
  {
    country: "Перу",
    code: "PE / PER",
    region: "Америка",
    documents: ["DNI (синий / электронный белый)", "Паспорт", "Водительское удостоверение", "Carné de Extranjería (ВНЖ)"],
    notes: "DNI — 8 цифр (в правом верхнем углу после дефиса стоит 1 контрольная цифра/буква). В обращении одновременно есть старый синий DNI и новый белый электронный DNIe с чипом.",
    specimenLinks: [
      { title: "PRADO (Перу)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/PER/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Парагвай",
    code: "PY / PRY",
    region: "Америка",
    documents: ["ID-карта (Cédula de Identidad Civil)", "Паспорт", "Водительское удостоверение"],
    notes: "Номер Cédula (CI) — от 6 до 8 цифр. С 2023 года Парагвай перешел на поликарбонатные биометрические Cédula с чипом и MRZ-зоной на обороте.",
    specimenLinks: [
      { title: "PRADO (Парагвай)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/PRY/index.html" }
    ],
    verifyLinks: []
  },

  // === АФРИКА ===
  {
    country: "Марокко",
    code: "MA / MAR",
    region: "Африка",
    documents: ["CNIE (ID-карта)", "Паспорт", "Водительское удостоверение", "Carte de Séjour (ВНЖ)"],
    notes: "Номер CNIE состоит из 1–2 латинских букв (код города регистрации) и 5–6 цифр. Надписи выполнены на арабском и французском языках.",
    specimenLinks: [
      { title: "PRADO (Марокко)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/MAR/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Нигерия",
    code: "NG / NGA",
    region: "Африка",
    documents: ["NIN Slip / e-ID (NIMC)", "Паспорт", "Водительское удостоверение (FRSC)", "Voter's Card (PVC)"],
    notes: "В Нигерии чаще всего предъявляют распечатку/пластиковую карточку NIN (11 случайных цифр, выдает NIMC) или карту избирателя PVC. Обязательно проверяй соответствие ФИО и даты рождения с BVN/NIN.",
    specimenLinks: [
      { title: "PRADO (Нигерия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/NGA/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Кения",
    code: "KE / KEN",
    region: "Африка",
    documents: ["National ID (Maisha Card)", "Паспорт", "Водительское удостоверение", "Alien Card (ВНЖ)"],
    notes: "Номер National ID — 8–9 цифр. С конца 2023 года старые ламинированные карты заменяются на биометрические Maisha Card (3-го поколения) с чипом и QR-кодом.",
    specimenLinks: [
      { title: "PRADO (Кения)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/KEN/index.html" }
    ],
    verifyLinks: []
  },
  {
    country: "Ангола",
    code: "AO / AGO",
    region: "Африка",
    documents: ["Bilhete de Identidade (BI)", "Паспорт", "Водительское удостоверение", "Cartão de Residente"],
    notes: "Номер Bilhete de Identidade — 14 символов: 9 цифр + 2 буквы провинции + 3 цифры. Документы оформляются на португальском языке.",
    specimenLinks: [
      { title: "PRADO (Ангола)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/AGO/index.html" }
    ],
    verifyLinks: []
  },

  // === ОКЕАНИЯ ===
  {
    country: "Новая Зеландия",
    code: "NZ / NZL",
    region: "Океания",
    documents: ["Паспорт", "Водительское удостоверение", "Kiwi Access Card (18+)"],
    notes: "В Новой Зеландии нет обязательной национальной ID-карты; стандартом для верификации личности служат водительские права (на обороте указан номер версии карты — Version Number) или паспорт.",
    specimenLinks: [
      { title: "PRADO (Новая Зеландия)", url: "https://www.consilium.europa.eu/prado/en/prado-documents/NZL/index.html" }
    ],
    verifyLinks: []
  }
];