const DOCUMENTS_DB = [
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
      { title: "Реестр аннулированных ID-карт", url: "https://www.gov.pl/web/gov/sprawdz-czy-dowod-osobisty-jest-uniewazniony" }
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
  }
];