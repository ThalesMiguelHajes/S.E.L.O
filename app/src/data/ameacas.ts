// Capítulo 7 (Ameaças) — estatísticas principais. Habilidades completas: ver a página do livro.
export interface Ameaca { pagina: number; nome: string; elemento: string; vd: string; defesa: string; pv: string; percepcao: string; iniciativa: string; fortitude: string; reflexos: string; vontade: string; presenca: string; resistencias: string; vulnerabilidades: string; deslocamento: string; atributos: Record<string, string>; ataques: { nome: string; tipo: string; teste: string; dano: string }[]; habilidades?: string }
export const AMEACAS: Ameaca[] = [
 {
  "pagina": 182,
  "nome": "Aberração de Carne",
  "vd": "40",
  "defesa": "19",
  "pv": "70",
  "percepcao": "O+5",
  "iniciativa": "O",
  "fortitude": "3O+10",
  "reflexos": "O",
  "vontade": "O",
  "presenca": "DT 15 · 3d6 mental · NEX 30%+ é imune",
  "resistencias": "Balístico, impacto, perfuração 5,",
  "vulnerabilidades": "Morte",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "1",
   "FOR": "3",
   "INT": "0",
   "PRE": "1",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Sangue"
 },
 {
  "pagina": 186,
  "nome": "Aniquilação",
  "vd": "380",
  "defesa": "58",
  "pv": "1200",
  "percepcao": "4O+20",
  "iniciativa": "4O+20",
  "fortitude": "5O+30",
  "reflexos": "4O+25",
  "vontade": "4O+20",
  "presenca": "DT 45 · 9d8 mental",
  "resistencias": "Dano 50",
  "vulnerabilidades": "Morte",
  "deslocamento": "15m | 10",
  "atributos": {
   "AGI": "4",
   "FOR": "5",
   "INT": "3",
   "PRE": "4",
   "VIG": "5"
  },
  "ataques": [
   {
    "nome": "Garras",
    "tipo": "Corpo a corpo",
    "teste": "5O+40",
    "dano": "4d10+30 Sangue"
   },
   {
    "nome": "Tentáculos Espinhentos",
    "tipo": "Corpo a corpo",
    "teste": "5O+40",
    "dano": "2d12+30 Sangue"
   },
   {
    "nome": "Disparo De Espinhos",
    "tipo": "Distância",
    "teste": "4O+40",
    "dano": "2d10+20 Sangue"
   }
  ],
  "elemento": "Sangue"
 },
 {
  "pagina": 188,
  "nome": "Carente",
  "vd": "300",
  "defesa": "40",
  "pv": "700",
  "percepcao": "3O+10",
  "iniciativa": "4O+15",
  "fortitude": "4O+25",
  "reflexos": "4O+25",
  "vontade": "3O+15",
  "presenca": "DT 35 · 7d8 mental · NEX 90%+ é imune",
  "resistencias": "Balístico, impacto, perfuração",
  "vulnerabilidades": "Morte",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "4",
   "INT": "2",
   "PRE": "3",
   "VIG": "4"
  },
  "ataques": [
   {
    "nome": "Ferrão De Sangue",
    "tipo": "Corpo a corpo",
    "teste": "4O+35",
    "dano": "2d12+20 Sangue"
   }
  ],
  "elemento": "Sangue"
 },
 {
  "pagina": 190,
  "nome": "Dama de Sangue",
  "vd": "60",
  "defesa": "20",
  "pv": "105",
  "percepcao": "2O+10",
  "iniciativa": "2O",
  "fortitude": "2O+10",
  "reflexos": "2O+5",
  "vontade": "2O",
  "presenca": "DT 20 · 3d6 mental · NEX 35%+ é imune",
  "resistencias": "Balístico, impacto e perfuração",
  "vulnerabilidades": "Morte",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "2",
   "FOR": "3",
   "INT": "1",
   "PRE": "2",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Tentáculo",
    "tipo": "Corpo a corpo",
    "teste": "3O+10",
    "dano": "2d6+5 impacto"
   }
  ],
  "elemento": "Sangue"
 },
 {
  "pagina": 193,
  "nome": "Enpap-X",
  "vd": "",
  "defesa": "36",
  "pv": "360",
  "percepcao": "2O+10",
  "iniciativa": "2O+10",
  "fortitude": "3O+15",
  "reflexos": "2O+15",
  "vontade": "2O+10",
  "presenca": "DT 25 · 6d6 mental · NEX 60%+ é imune",
  "resistencias": "Balístico, impacto e perfuração 10,",
  "vulnerabilidades": "Morte",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "2",
   "FOR": "4",
   "INT": "1",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Socão",
    "tipo": "Corpo a corpo",
    "teste": "4O+20",
    "dano": "2d10+10 impacto"
   },
   {
    "nome": "Correntes",
    "tipo": "Distância",
    "teste": "2O+15",
    "dano": "2d8+10 impacto"
   }
  ],
  "elemento": "Sangue"
 },
 {
  "pagina": 194,
  "nome": "Kerberos",
  "vd": "340",
  "defesa": "46",
  "pv": "1150",
  "percepcao": "3O+20",
  "iniciativa": "4O+15",
  "fortitude": "5O+25",
  "reflexos": "4O+20",
  "vontade": "3O+15",
  "presenca": "DT 35 · 10d6 mental · NEX 99%+ é imune",
  "resistencias": "Balístico, impacto, perfuração e",
  "vulnerabilidades": "Morte",
  "deslocamento": "18m | 12",
  "atributos": {
   "AGI": "4",
   "FOR": "5",
   "INT": "0",
   "PRE": "3",
   "VIG": "5"
  },
  "ataques": [],
  "elemento": "Sangue"
 },
 {
  "pagina": 197,
  "nome": "Minotauro",
  "vd": "280",
  "defesa": "44",
  "pv": "750",
  "percepcao": "3O+20",
  "iniciativa": "4O+15",
  "fortitude": "5O+20",
  "reflexos": "4O+15",
  "vontade": "3O+10",
  "presenca": "DT 35 · 8d6 mental · NEX 80%+ é imune",
  "resistencias": "Balístico, impacto, perfuração e",
  "vulnerabilidades": "Morte",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "5",
   "INT": "1",
   "PRE": "3",
   "VIG": "5"
  },
  "ataques": [
   {
    "nome": "Chifres",
    "tipo": "Corpo a corpo",
    "teste": "5O+30",
    "dano": "6d12+20 perfuração"
   }
  ],
  "elemento": "Sangue"
 },
 {
  "pagina": 199,
  "nome": "Mulher Afogada",
  "vd": "140",
  "defesa": "28",
  "pv": "240",
  "percepcao": "2O+5",
  "iniciativa": "4O+10",
  "fortitude": "3O+10",
  "reflexos": "4O+10",
  "vontade": "2O+5",
  "presenca": "DT 25 · 4d8 mental · NEX 50%+ é imune",
  "resistencias": "Balístico, Energia, impacto e",
  "vulnerabilidades": "Morte",
  "deslocamento": "9m 6",
  "atributos": {
   "AGI": "4",
   "FOR": "3",
   "INT": "2",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Sangue"
 },
 {
  "pagina": 201,
  "nome": "Titã de Sangue",
  "vd": "220",
  "defesa": "35",
  "pv": "550",
  "percepcao": "O+15",
  "iniciativa": "2O+10",
  "fortitude": "4O+15",
  "reflexos": "2O+10",
  "vontade": "O+10",
  "presenca": "DT 30 · 7d6 mental · NEX 70%+ é imune",
  "resistencias": "Balístico, impacto, perfuração e",
  "vulnerabilidades": "Morte",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "2",
   "FOR": "5",
   "INT": "1",
   "PRE": "1",
   "VIG": "4"
  },
  "ataques": [],
  "elemento": "Sangue"
 },
 {
  "pagina": 202,
  "nome": "Zumbi de Sangue",
  "vd": "20",
  "defesa": "17",
  "pv": "45",
  "percepcao": "O+10",
  "iniciativa": "2O+5",
  "fortitude": "2O+5",
  "reflexos": "2O+5",
  "vontade": "O+5",
  "presenca": "DT 15 · 2d6 mental · NEX 25%+ é imune",
  "resistencias": "Balístico, impacto e perfuração 5,",
  "vulnerabilidades": "Morte",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "0",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Sangue"
 },
 {
  "pagina": 203,
  "nome": "Zumbi de Sangue Bestial",
  "vd": "100",
  "defesa": "23",
  "pv": "200",
  "percepcao": "2O+10",
  "iniciativa": "2O+15",
  "fortitude": "3O+10",
  "reflexos": "2O+5",
  "vontade": "2O+5",
  "presenca": "DT 20 · 4d6 mental · NEX 45%+ é imune",
  "resistencias": "Balístico, impacto e perfuração 5,",
  "vulnerabilidades": "Morte",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "2",
   "FOR": "3",
   "INT": "0",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Mordida De Sangue",
    "tipo": "Corpo a corpo",
    "teste": "3O+15",
    "dano": "2d10+5 perfuração"
   },
   {
    "nome": "Garras De Sangue",
    "tipo": "Corpo a corpo",
    "teste": "3O+15",
    "dano": "2d6+5 corte"
   }
  ],
  "elemento": "Sangue"
 },
 {
  "pagina": 206,
  "nome": "O Diabo",
  "vd": "400",
  "defesa": "66",
  "pv": "1666",
  "percepcao": "6O+25",
  "iniciativa": "6O+35",
  "fortitude": "6O+35",
  "reflexos": "6O+35",
  "vontade": "6O+35",
  "presenca": "DT 45 · 10d8 mental",
  "resistencias": "Balístico, impacto e perfuração 20",
  "vulnerabilidades": "Morte",
  "deslocamento": "18m | 12",
  "atributos": {
   "AGI": "6",
   "FOR": "6",
   "INT": "6",
   "PRE": "6",
   "VIG": "6"
  },
  "ataques": [],
  "elemento": "Sangue"
 },
 {
  "pagina": 209,
  "nome": "Aracnasita",
  "vd": "80",
  "defesa": "23",
  "pv": "140",
  "percepcao": "O+10",
  "iniciativa": "3O+10",
  "fortitude": "2O+5",
  "reflexos": "3O+10",
  "vontade": "O+5",
  "presenca": "DT 20 · 4d6 mental · NEX 40%+ é imune",
  "resistencias": "",
  "vulnerabilidades": "Energia",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "3",
   "FOR": "2",
   "INT": "1",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "2O+15",
    "dano": "2d10+10 perfuração"
   }
  ],
  "elemento": "Morte"
 },
 {
  "pagina": 211,
  "nome": "Carniçal Preto da Morte",
  "vd": "200",
  "defesa": "38",
  "pv": "400",
  "percepcao": "3O+15",
  "iniciativa": "4O+15",
  "fortitude": "3O+15",
  "reflexos": "4O+15",
  "vontade": "3O+15",
  "presenca": "DT 30 · 6d6 mental · NEX 65%+ é imune",
  "resistencias": "Corte, impacto e perfuração 10,",
  "vulnerabilidades": "Energia",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "4",
   "INT": "3",
   "PRE": "3",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 213,
  "nome": "Ceifador Espiral",
  "vd": "380",
  "defesa": "58",
  "pv": "999",
  "percepcao": "5O+20",
  "iniciativa": "5O+20",
  "fortitude": "5O+25",
  "reflexos": "5O+25",
  "vontade": "5O+25",
  "presenca": "DT 45 · 9d8 mental",
  "resistencias": "Dano 50",
  "vulnerabilidades": "Energia",
  "deslocamento": "15m | 10",
  "atributos": {
   "AGI": "5",
   "FOR": "5",
   "INT": "5",
   "PRE": "5",
   "VIG": "5"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 214,
  "nome": "Enraizado",
  "vd": "120",
  "defesa": "28",
  "pv": "140",
  "percepcao": "O+10",
  "iniciativa": "3O+10",
  "fortitude": "3O+10",
  "reflexos": "3O+10",
  "vontade": "O+5",
  "presenca": "DT 20 · 4d6 mental · NEX 50%+ é imune",
  "resistencias": "Corte, impacto e perfuração 10,",
  "vulnerabilidades": "Energia",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "3",
   "FOR": "3",
   "INT": "1",
   "PRE": "1",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 216,
  "nome": "Escutado",
  "vd": "160",
  "defesa": "29",
  "pv": "290",
  "percepcao": "2O+10",
  "iniciativa": "4O+10",
  "fortitude": "3O+10",
  "reflexos": "4O+10",
  "vontade": "2O+5",
  "presenca": "DT 25 · 4d8 mental · NEX 55%+ é imune",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "3",
   "INT": "1",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 217,
  "nome": "Esqueleto de Lodo",
  "vd": "20",
  "defesa": "14",
  "pv": "40",
  "percepcao": "O",
  "iniciativa": "2O",
  "fortitude": "O",
  "reflexos": "2O+5",
  "vontade": "O",
  "presenca": "DT 14 · 2d4 mental · NEX 25%+ é imune",
  "resistencias": "Corte, impacto e perfuração 5,",
  "vulnerabilidades": "Energia",
  "deslocamento": "6m | 4",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "0",
   "PRE": "1",
   "VIG": "1"
  },
  "ataques": [
   {
    "nome": "Garras",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "2d6+2 corte"
   }
  ],
  "elemento": "Morte"
 },
 {
  "pagina": 219,
  "nome": "Marionete",
  "vd": "",
  "defesa": "40",
  "pv": "700",
  "percepcao": "5O+15",
  "iniciativa": "3O+15",
  "fortitude": "2O+10",
  "reflexos": "GUIADOS",
  "vontade": "5O+20",
  "presenca": "DT 35 · 8d6 mental · NEX 85%+ é imune",
  "resistencias": "Corte, impacto, perfuração e",
  "vulnerabilidades": "Energia",
  "deslocamento": "6m | 4",
  "atributos": {
   "AGI": "3",
   "FOR": "5",
   "INT": "1",
   "PRE": "5",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 221,
  "nome": "Múmia Xipófaga",
  "vd": "240",
  "defesa": "35",
  "pv": "400",
  "percepcao": "3O+10",
  "iniciativa": "5O+15",
  "fortitude": "4O+15",
  "reflexos": "5O+15",
  "vontade": "3O+10",
  "presenca": "DT 30 · 6d8 mental · NEX 75%+ é imune",
  "resistencias": "Corte, impacto e perfuração 10,",
  "vulnerabilidades": "Energia, fogo",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "5",
   "FOR": "4",
   "INT": "2",
   "PRE": "3",
   "VIG": "4"
  },
  "ataques": [
   {
    "nome": "Garra Enfaixada",
    "tipo": "Corpo a corpo",
    "teste": "4O+30",
    "dano": "4d8+30 corte"
   }
  ],
  "elemento": "Morte"
 },
 {
  "pagina": 224,
  "nome": "Nidere",
  "vd": "320",
  "defesa": "50",
  "pv": "",
  "percepcao": "6O+25",
  "iniciativa": "5O+25",
  "fortitude": "5O+25",
  "reflexos": "5O+25",
  "vontade": "4O+15",
  "presenca": "DT 35 · 8d6 mental · NEX 95%+ é imune",
  "resistencias": "Corte, impacto, perfuração e",
  "vulnerabilidades": "Energia",
  "deslocamento": "24m | 18",
  "atributos": {
   "AGI": "5",
   "FOR": "5",
   "INT": "3",
   "PRE": "4",
   "VIG": "5"
  },
  "ataques": [
   {
    "nome": "Mordida Invertida",
    "tipo": "Corpo a corpo",
    "teste": "5O+35",
    "dano": "4d12+40 Morte"
   }
  ],
  "elemento": "Morte"
 },
 {
  "pagina": 226,
  "nome": "Sempiternal",
  "vd": "360",
  "defesa": "53",
  "pv": "990",
  "percepcao": "5O+20",
  "iniciativa": "5O+25",
  "fortitude": "4O+20",
  "reflexos": "5O+30",
  "vontade": "5O+25",
  "presenca": "DT 40 · 8d8 mental",
  "resistencias": "Corte, impacto e perfuração 20",
  "vulnerabilidades": "Energia",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "5",
   "FOR": "5",
   "INT": "4",
   "PRE": "5",
   "VIG": "4"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 227,
  "nome": "Succ",
  "vd": "40",
  "defesa": "20",
  "pv": "65",
  "percepcao": "O+5",
  "iniciativa": "4O+5",
  "fortitude": "O",
  "reflexos": "4O+10",
  "vontade": "O+5",
  "presenca": "DT 15 · 3d6 mental · NEX 30%+ é imune",
  "resistencias": "Corte, impacto e perfuração 5,",
  "vulnerabilidades": "Energia",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "2",
   "INT": "0",
   "PRE": "1",
   "VIG": "1"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "4O+10",
    "dano": "2d8+2 perfuração"
   }
  ],
  "elemento": "Morte"
 },
 {
  "pagina": 230,
  "nome": "O Deus da Morte",
  "vd": "400",
  "defesa": "60",
  "pv": "2000",
  "percepcao": "5O+30",
  "iniciativa": "6O+30",
  "fortitude": "7O+35",
  "reflexos": "6O+35",
  "vontade": "5O+35",
  "presenca": "DT 45 · 10d8 mental",
  "resistencias": "Corte, impacto e perfuração 20",
  "vulnerabilidades": "Energia",
  "deslocamento": "15m | 10",
  "atributos": {
   "AGI": "6",
   "FOR": "6",
   "INT": "5",
   "PRE": "5",
   "VIG": "7"
  },
  "ataques": [],
  "elemento": "Morte"
 },
 {
  "pagina": 234,
  "nome": "Anjo",
  "vd": "380",
  "defesa": "57",
  "pv": "1111",
  "percepcao": "5O+25",
  "iniciativa": "4O+25",
  "fortitude": "5O+25",
  "reflexos": "4O+25",
  "vontade": "5O+30",
  "presenca": "DT 40 · 10d6 mental",
  "resistencias": "Dano 50",
  "vulnerabilidades": "Sangue",
  "deslocamento": "Voo 24m | 16",
  "atributos": {
   "AGI": "4",
   "FOR": "5",
   "INT": "5",
   "PRE": "5",
   "VIG": "5"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 237,
  "nome": "Bicho-Papão",
  "vd": "300",
  "defesa": "41",
  "pv": "750",
  "percepcao": "5O+20",
  "iniciativa": "5O+20",
  "fortitude": "4O+15",
  "reflexos": "5O+25",
  "vontade": "5O+20",
  "presenca": "DT 35 · 7d8 mental · NEX 90%+ é imune",
  "resistencias": "Balístico, corte, impacto",
  "vulnerabilidades": "Sangue",
  "deslocamento": "15m | 10",
  "atributos": {
   "AGI": "5",
   "FOR": "4",
   "INT": "3",
   "PRE": "5",
   "VIG": "4"
  },
  "ataques": [
   {
    "nome": "Garras Atormentadoras",
    "tipo": "Corpo a corpo",
    "teste": "5O+35",
    "dano": "4d10+10 Conhecimento"
   }
  ],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 238,
  "nome": "Espreitador",
  "vd": "220",
  "defesa": "34",
  "pv": "500",
  "percepcao": "3O+15",
  "iniciativa": "4O+15",
  "fortitude": "2O+10",
  "reflexos": "4O+15",
  "vontade": "3O+15",
  "presenca": "DT 30 · 7d6 mental · NEX 70%+ é imune",
  "resistencias": "",
  "vulnerabilidades": "Sangue",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "2",
   "INT": "3",
   "PRE": "3",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 241,
  "nome": "Estrangeiro",
  "vd": "340",
  "defesa": "50",
  "pv": "750",
  "percepcao": "5O+25",
  "iniciativa": "3O+20",
  "fortitude": "3O+15",
  "reflexos": "3O+20",
  "vontade": "5O+25",
  "presenca": "DT 40 · 10d6 mental · NEX 99%+ é imune",
  "resistencias": "",
  "vulnerabilidades": "Sangue",
  "deslocamento": "Voo 15m | 10",
  "atributos": {
   "AGI": "3",
   "FOR": "5",
   "INT": "5",
   "PRE": "5",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Toque Sutil",
    "tipo": "Corpo a corpo",
    "teste": "5O+35",
    "dano": "4d8+10 Conhecimento"
   },
   {
    "nome": "Rajada Psíquica",
    "tipo": "Distância",
    "teste": "5O+35",
    "dano": "4d10+20 Conhecimento"
   }
  ],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 242,
  "nome": "Existido",
  "vd": "20",
  "defesa": "13",
  "pv": "36",
  "percepcao": "2O+5",
  "iniciativa": "O+5",
  "fortitude": "2O",
  "reflexos": "O",
  "vontade": "2O+10",
  "presenca": "DT 14 · 1d6 mental · NEX 25%+ é imune",
  "resistencias": "Balístico, corte e impacto 5,",
  "vulnerabilidades": "Sangue",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "1",
   "FOR": "1",
   "INT": "4",
   "PRE": "2",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 243,
  "nome": "Lembrado",
  "vd": "100",
  "defesa": "22",
  "pv": "180",
  "percepcao": "2O+10",
  "iniciativa": "2O+10",
  "fortitude": "2O+5",
  "reflexos": "2O",
  "vontade": "2O+10",
  "presenca": "DT 20 · 4d6 mental · NEX 45%+ é imune",
  "resistencias": "Balístico, corte e impacto 10,",
  "vulnerabilidades": "Sangue",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "4",
   "PRE": "2",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 244,
  "nome": "Ocioso",
  "vd": "260",
  "defesa": "37",
  "pv": "390",
  "percepcao": "5O+15",
  "iniciativa": "O",
  "fortitude": "3O+15",
  "reflexos": "O",
  "vontade": "5O+20",
  "presenca": "DT 35 · 8d6 mental · NEX 80%+ é imune",
  "resistencias": "Balístico, corte, impacto",
  "vulnerabilidades": "Sangue",
  "deslocamento": "Voo 0m | 0",
  "atributos": {
   "AGI": "1",
   "FOR": "5",
   "INT": "1",
   "PRE": "5",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 246,
  "nome": "Parasita de Culpa",
  "vd": "60",
  "defesa": "15",
  "pv": "90",
  "percepcao": "4O",
  "iniciativa": "2O",
  "fortitude": "O+10",
  "reflexos": "2O+10",
  "vontade": "4O+10",
  "presenca": "DT 20 · 2d6 mental · NEX 35%+ é imune",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "6m | 4",
  "atributos": {
   "AGI": "2",
   "FOR": "0",
   "INT": "4",
   "PRE": "4",
   "VIG": "1"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 248,
  "nome": "Rastejador Sombrio",
  "vd": "180",
  "defesa": "41",
  "pv": "330",
  "percepcao": "3O+15",
  "iniciativa": "4O+15",
  "fortitude": "3O+15",
  "reflexos": "4O+15",
  "vontade": "3O+10",
  "presenca": "DT 25 · 6d6 mental · NEX 60%+ é imune",
  "resistencias": "Balístico, corte e impacto 10,",
  "vulnerabilidades": "Sangue",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "3",
   "INT": "3",
   "PRE": "3",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Toque Da Dor",
    "tipo": "Corpo a corpo",
    "teste": "4O+20",
    "dano": "4d8+5 Conhecimento"
   }
  ],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 250,
  "nome": "Silhueta",
  "vd": "360",
  "defesa": "55",
  "pv": "500",
  "percepcao": "5O+25",
  "iniciativa": "4O+20",
  "fortitude": "4O+20",
  "reflexos": "4O+20",
  "vontade": "5O+25",
  "presenca": "DT 40 · 8d8 mental",
  "resistencias": "Dano 30",
  "vulnerabilidades": "Sangue",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "4",
   "INT": "5",
   "PRE": "5",
   "VIG": "4"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 251,
  "nome": "Vulto",
  "vd": "40",
  "defesa": "19",
  "pv": "60",
  "percepcao": "2O+5",
  "iniciativa": "4O+5",
  "fortitude": "O",
  "reflexos": "4O+5",
  "vontade": "2O+5",
  "presenca": "DT 15 · 3d6 mental · NEX 30%+ é imune",
  "resistencias": "Balístico, corte e perfuração 5,",
  "vulnerabilidades": "Sangue",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "2",
   "INT": "2",
   "PRE": "2",
   "VIG": "1"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 254,
  "nome": "Máscara do Desespero",
  "vd": "400",
  "defesa": "55",
  "pv": "1200",
  "percepcao": "6O+35",
  "iniciativa": "4O+25",
  "fortitude": "5O+35",
  "reflexos": "4O+25",
  "vontade": "6O+35",
  "presenca": "DT 45 · 10d8 mental",
  "resistencias": "",
  "vulnerabilidades": "Sangue",
  "deslocamento": "Voo 12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "4",
   "INT": "6",
   "PRE": "6",
   "VIG": "5"
  },
  "ataques": [],
  "elemento": "Conhecimento"
 },
 {
  "pagina": 257,
  "nome": "Anárquico",
  "vd": "20",
  "defesa": "21",
  "pv": "30",
  "percepcao": "–2O",
  "iniciativa": "3O+5",
  "fortitude": "O",
  "reflexos": "3O+10",
  "vontade": "–2O",
  "presenca": "DT 14 · 2d6 mental · NEX 25%+ é imune",
  "resistencias": "Energia 5",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "3",
   "FOR": "2",
   "INT": "0",
   "PRE": "0",
   "VIG": "1"
  },
  "ataques": [
   {
    "nome": "Pancada Errática",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "2d12 impacto"
   }
  ],
  "elemento": "Energia"
 },
 {
  "pagina": 259,
  "nome": "Anárquico Descontrolado",
  "vd": "120",
  "defesa": "28",
  "pv": "120",
  "percepcao": "2O+5",
  "iniciativa": "4O+10",
  "fortitude": "3O+10",
  "reflexos": "4O+10",
  "vontade": "2O+5",
  "presenca": "DT 21 · 4d6 mental · NEX 50%+ é imune",
  "resistencias": "Balístico, corte e perfuração 10,",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "3",
   "INT": "2",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 261,
  "nome": "Anomalia",
  "vd": "380",
  "defesa": "",
  "pv": "1000",
  "percepcao": "—",
  "iniciativa": "—",
  "fortitude": "5O+15",
  "reflexos": "5O+15",
  "vontade": "5O+15",
  "presenca": "DT 45 · 9d8 mental",
  "resistencias": "",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "0m | 0",
  "atributos": {
   "AGI": "",
   "FOR": "",
   "INT": "5",
   "PRE": "5",
   "VIG": ""
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 263,
  "nome": "Anomiático",
  "vd": "240",
  "defesa": "41",
  "pv": "600",
  "percepcao": "4O+10",
  "iniciativa": "5O+15",
  "fortitude": "3O+10",
  "reflexos": "5O+20",
  "vontade": "4O+15",
  "presenca": "DT 30 · 6d8 mental · NEX 75%+ é imune",
  "resistencias": "Balístico, corte e perfuração 10,",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "18m | 12",
  "atributos": {
   "AGI": "5",
   "FOR": "3",
   "INT": "1",
   "PRE": "4",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Garra Desintegradora",
    "tipo": "Corpo a corpo",
    "teste": "5O+30",
    "dano": "4d12+20 Energia"
   }
  ],
  "elemento": "Energia"
 },
 {
  "pagina": 265,
  "nome": "Ciborgue",
  "vd": "80",
  "defesa": "25",
  "pv": "160",
  "percepcao": "2O+5",
  "iniciativa": "3O+10",
  "fortitude": "3O+10",
  "reflexos": "3O+5",
  "vontade": "2O",
  "presenca": "DT 15 · 2d6 mental · NEX 40%+ é imune",
  "resistencias": "Balístico, corte e perfuração 10,",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "3",
   "FOR": "3",
   "INT": "2",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 267,
  "nome": "Infecticídio",
  "vd": "280",
  "defesa": "25",
  "pv": "600",
  "percepcao": "O+10",
  "iniciativa": "3O+15",
  "fortitude": "5O+20",
  "reflexos": "3O",
  "vontade": "O+15",
  "presenca": "DT 35 · 8d6 mental · NEX 85%+ é imune",
  "resistencias": "Balístico, corte, perfuração e",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "3",
   "FOR": "5",
   "INT": "1",
   "PRE": "1",
   "VIG": "5"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 268,
  "nome": "Perturbado de Energia",
  "vd": "",
  "defesa": "19",
  "pv": "60",
  "percepcao": "–2O",
  "iniciativa": "4O+10",
  "fortitude": "–2O",
  "reflexos": "4O+10",
  "vontade": "–2O",
  "presenca": "DT 15 · 2d8 mental · NEX 30%+ é imune",
  "resistencias": "Balístico, corte e perfuração 5,",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "9m | 6",
  "atributos": {
   "AGI": "4",
   "FOR": "1",
   "INT": "0",
   "PRE": "0",
   "VIG": "0"
  },
  "ataques": [
   {
    "nome": "Ataque",
    "tipo": "Corpo a corpo",
    "teste": "4O+10",
    "dano": "2d12 Energia"
   }
  ],
  "elemento": "Energia"
 },
 {
  "pagina": 269,
  "nome": "Sukkalgir",
  "vd": "160",
  "defesa": "34",
  "pv": "220",
  "percepcao": "3O+10",
  "iniciativa": "3O+10",
  "fortitude": "2O+5",
  "reflexos": "3O+10",
  "vontade": "3O+15",
  "presenca": "DT 25 · 4d8 mental · NEX 55%+ é imune",
  "resistencias": "Impacto e Energia 10",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "Voo 18m | 12",
  "atributos": {
   "AGI": "3",
   "FOR": "2",
   "INT": "3",
   "PRE": "3",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Ataque",
    "tipo": "Corpo a corpo",
    "teste": "3O+15",
    "dano": "2d12 mental"
   }
  ],
  "elemento": "Energia"
 },
 {
  "pagina": 271,
  "nome": "Telopsia",
  "vd": "340",
  "defesa": "48",
  "pv": "560",
  "percepcao": "5O+25",
  "iniciativa": "4O+20",
  "fortitude": "2O+15",
  "reflexos": "4O+20",
  "vontade": "5O+25",
  "presenca": "DT 40 · 10d6 mental · NEX 99%+ é imune",
  "resistencias": "Balístico, corte, perfuração e",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "4",
   "FOR": "2",
   "INT": "3",
   "PRE": "5",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 273,
  "nome": "Tempestuoso",
  "vd": "360",
  "defesa": "56",
  "pv": "950",
  "percepcao": "5O+20",
  "iniciativa": "5O+25",
  "fortitude": "4O+20",
  "reflexos": "5O+30",
  "vontade": "5O+25",
  "presenca": "DT 40 · 8d8 mental",
  "resistencias": "Balístico, corte, perfuração e",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "24m | 12",
  "atributos": {
   "AGI": "5",
   "FOR": "4",
   "INT": "2",
   "PRE": "5",
   "VIG": "4"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 274,
  "nome": "Viajante",
  "vd": "200",
  "defesa": "34",
  "pv": "360",
  "percepcao": "4O+15",
  "iniciativa": "4O+15",
  "fortitude": "2O+10",
  "reflexos": "4O+15",
  "vontade": "4O+15",
  "presenca": "DT 20 · 6d6 mental · NEX 60%+ é imune",
  "resistencias": "Balístico, corte e perfuração 10,",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "9m 6",
  "atributos": {
   "AGI": "4",
   "FOR": "2",
   "INT": "3",
   "PRE": "4",
   "VIG": "2"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 278,
  "nome": "Anfitrião",
  "vd": "",
  "defesa": "59",
  "pv": "1413",
  "percepcao": "6O+25",
  "iniciativa": "7O+35",
  "fortitude": "5O+25",
  "reflexos": "7O+35",
  "vontade": "6O+25",
  "presenca": "DT 45 · 10d8 mental",
  "resistencias": "",
  "vulnerabilidades": "Conhecimento",
  "deslocamento": "12m | 8",
  "atributos": {
   "AGI": "7",
   "FOR": "5",
   "INT": "6",
   "PRE": "6",
   "VIG": "5"
  },
  "ataques": [],
  "elemento": "Energia"
 },
 {
  "pagina": 282,
  "nome": "Degolificada",
  "vd": "",
  "defesa": "45",
  "pv": "850",
  "percepcao": "4O+15",
  "iniciativa": "3O",
  "fortitude": "4O+20",
  "reflexos": "3O+15",
  "vontade": "4O+25",
  "presenca": "DT 40 · 9d6 mental · NEX 95%+ é imune",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "6m | 4",
  "atributos": {
   "AGI": "3",
   "FOR": "5",
   "INT": "3",
   "PRE": "4",
   "VIG": "4"
  },
  "ataques": [],
  "elemento": "Medo"
 },
 {
  "pagina": 284,
  "nome": "Bandido",
  "elemento": "Realidade",
  "vd": "10",
  "defesa": "14",
  "pv": "8",
  "percepcao": "O",
  "iniciativa": "2O+5",
  "fortitude": "O",
  "reflexos": "2O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O AÇÕES",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "1",
   "PRE": "1",
   "VIG": "1"
  },
  "ataques": [
   {
    "nome": "Faca",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "1d4+2 perfuração"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR FACA Corpo a corpo Teste 2O+5 | Dano 1d4+2 perfuração LIVRE O ATAQUE FURTIVO Uma vez por rodada, o bandido causa +1d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando."
 },
 {
  "pagina": 284,
  "nome": "Capanga",
  "elemento": "Realidade",
  "vd": "20",
  "defesa": "13",
  "pv": "17",
  "percepcao": "O+5",
  "iniciativa": "O+5",
  "fortitude": "2O+5",
  "reflexos": "O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O AÇÕES",
  "atributos": {
   "AGI": "1",
   "FOR": "2",
   "INT": "1",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Bastão",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "1d8+7 impacto"
   },
   {
    "nome": "Revólver",
    "tipo": "À distância O CURTO",
    "teste": "O+5",
    "dano": "2d6+5 balístico (crítico 19/x3)"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR BASTÃO Corpo a corpo Teste 2O+5 | Dano 1d8+7 impacto PADRÃO O AGREDIR REVÓLVER À distância O CURTO Teste O+5, crítico 19/x3 | Dano 2d6+5 balístico LIVRE O ATAQUE FURTIVO Uma vez por rodada, o capanga causa +2d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando."
 },
 {
  "pagina": 285,
  "nome": "Soldado de Aluguel",
  "elemento": "Realidade",
  "vd": "40",
  "defesa": "18",
  "pv": "25",
  "percepcao": "O+5",
  "iniciativa": "2O+10",
  "fortitude": "2O+5",
  "reflexos": "2O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O AÇÕES",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "1",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Machete",
    "tipo": "Corpo a corpo",
    "teste": "2O+10",
    "dano": "1d6+9 corte (crítico 19)"
   },
   {
    "nome": "Fuzil de Assalto",
    "tipo": "À distância O MÉDIO",
    "teste": "2O+10",
    "dano": "2d8+9 balístico (crítico 19/x3)"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR MACHETE Corpo a corpo Teste 2O+10, crítico 19 | Dano 1d6+9 corte PADRÃO O AGREDIR FUZIL DE ASSALTO À distância O MÉDIO Teste 2O+10, crítico 19/x3 | Dano 2d8+9 balístico COMPLETA O ATAQUE EM MOVIMENTO O soldado de aluguel pode percorrer seu deslocamento e atacar em qualquer ponto durante o movimento."
 },
 {
  "pagina": 285,
  "nome": "Assassino",
  "elemento": "Realidade",
  "vd": "80",
  "defesa": "26",
  "pv": "90",
  "percepcao": "3O+10",
  "iniciativa": "4O+15",
  "fortitude": "2O+5",
  "reflexos": "4O+10",
  "vontade": "3O+10",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O",
  "atributos": {
   "AGI": "4",
   "FOR": "2",
   "INT": "3",
   "PRE": "3",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Faca (2 ataques)",
    "tipo": "",
    "teste": "4O+17",
    "dano": "1d4+11 corte (crítico 19)"
   },
   {
    "nome": "Pistola",
    "tipo": "À distância x2 O CURTO",
    "teste": "4O+15",
    "dano": "1d12+14 balístico (crítico 16/x4)"
   }
  ],
  "habilidades": "EVASÃO Quando sofre um ataque que permite um teste de Reflexos para reduzir o dano à metade, o assassino não sofre dano algum se passar. AÇÕES PADRÃO O AGREDIR FACA Corpo a corpo x2 Teste 4O+17, crítico 19 | Dano 1d4+11 corte PADRÃO O AGREDIR PISTOLA À distância x2 O CURTO Teste 4O+15, crítico 16/x4 | Dano 1d12+14 balístico LIVRE O ATAQUE FURTIVO Uma vez por rodada, o assassino causa +4d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando. LIVRE O MÃO NA BOCA Quando faz um ataque corpo a corpo furtivo contra uma pessoa desprevenida, o assassino pode fazer um teste de agarrar (teste 2O+15). Se agarrar a pessoa, ela não poderá falar enquanto estiver agarrada. MOVIMENTO O ASSASSINAR O assassino analisa um ser em alcance curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ele tem seus dados de dano extras dessa habilidade dobrados."
 },
 {
  "pagina": 285,
  "nome": "Comandante Mercenário",
  "elemento": "Realidade",
  "vd": "120",
  "defesa": "29",
  "pv": "145",
  "percepcao": "2O+10",
  "iniciativa": "3O+15",
  "fortitude": "3O+10",
  "reflexos": "3O+10",
  "vontade": "2O+5",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "6m | 4O",
  "atributos": {
   "AGI": "3",
   "FOR": "3",
   "INT": "2",
   "PRE": "2",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Machete (2 ataques)",
    "tipo": "",
    "teste": "3O+17",
    "dano": "1d6+15 corte (crítico 19)"
   },
   {
    "nome": "Metralhadora",
    "tipo": "À distância x2 O MÉDIO",
    "teste": "2O+17",
    "dano": "3d12+15 balístico (crítico 19/x3)"
   }
  ],
  "habilidades": "SADISMO Se o comandante mercenário causar dano em um inimigo, o próximo ataque dele recebe +O no teste de ataque e, se acertar, causa mais um dado de dano do mesmo tipo. AÇÕES PADRÃO O AGREDIR MACHETE Corpo a corpo x2 Teste 3O+17, crítico 19 | Dano 1d6+15 corte PADRÃO O AGREDIR METRALHADORA À distância x2 O MÉDIO Teste 2O+17, crítico 19/x3 | Dano 3d12+15 balístico COMPLETA O ATAQUE EM MOVIMENTO O chefe mercenário pode percorrer seu deslocamento e atacar em qualquer ponto durante o movimento. Ele pode fazer seus dois ataques corpo a corpo ou à distância. MOVIMENTO O ORDENS O chefe mercenário grita ordens para seus aliados em alcance médio. Eles recebem + O em testes de perícia e causam mais um dado de dano do mesmo tipo até o fim da cena. CULTISTAS Seguidores das entidades, cultistas podem se esconder nas mais variadas camadas da sociedade. De trabalhadores humildes a políticos e empresários poderosos, o apelo do paranormal pode seduzir qualquer um, tornando-o uma ameaça à Realidade."
 },
 {
  "pagina": 286,
  "nome": "Iniciado",
  "elemento": "Realidade",
  "vd": "20",
  "defesa": "16",
  "pv": "15",
  "percepcao": "2O+5",
  "iniciativa": "O",
  "fortitude": "O",
  "reflexos": "O",
  "vontade": "2O+5",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O",
  "atributos": {
   "AGI": "1",
   "FOR": "1",
   "INT": "2",
   "PRE": "2",
   "VIG": "1"
  },
  "ataques": [
   {
    "nome": "Faca",
    "tipo": "Corpo a corpo",
    "teste": "O",
    "dano": "1d4+1 corte (crítico 19)"
   }
  ],
  "habilidades": "CONJURADOR Escolha dois rituais de 1º círculo de um elemento. O iniciado pode conjurar esses rituais sem pagar seu custo de PE, até um limite de 3 PE por conjuração, usando a ação apropriada para cada ritual. A DT para resistir aos seus rituais é 15. AÇÕES PADRÃO O AGREDIR FACA Corpo a corpo Teste O, crítico 19 | Dano 1d4+1 corte"
 },
 {
  "pagina": 286,
  "nome": "Investido",
  "elemento": "Realidade",
  "vd": "40",
  "defesa": "17",
  "pv": "35",
  "percepcao": "2O+5",
  "iniciativa": "2O+5",
  "fortitude": "O",
  "reflexos": "2O",
  "vontade": "2O+5",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O",
  "atributos": {
   "AGI": "2",
   "FOR": "1",
   "INT": "2",
   "PRE": "2",
   "VIG": "1"
  },
  "ataques": [
   {
    "nome": "Faca",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "1d4+1 corte (crítico 19)"
   },
   {
    "nome": "Revólver",
    "tipo": "À distância O CURTO",
    "teste": "2O",
    "dano": "2d6 balístico (crítico 19/x3)"
   }
  ],
  "habilidades": "CIAS Enganação 2O+10, Ocultismo 2O+10 CONJURADOR Escolha dois rituais de 1º círculo e dois rituais de 2º círculo de até dois elementos. O cultista pode conjurar esses rituais sem pagar seu custo de PE, até um limite de 5 PE por conjuração, usando a ação apropriada para cada ritual. A DT para resistir aos seus rituais é 17. AÇÕES PADRÃO O AGREDIR FACA Corpo a corpo Teste 2O+5, crítico 19 | Dano 1d4+1 corte PADRÃO O AGREDIR REVÓLVER À distância O CURTO Teste 2O, crítico 19/x3 | Dano 2d6 balístico"
 },
 {
  "pagina": 286,
  "nome": "Líder de Culto",
  "elemento": "Realidade",
  "vd": "140",
  "defesa": "27",
  "pv": "150",
  "percepcao": "3O+10",
  "iniciativa": "2O+10",
  "fortitude": "2O+10",
  "reflexos": "2O+5",
  "vontade": "3O+15",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O",
  "atributos": {
   "AGI": "2",
   "FOR": "1",
   "INT": "3",
   "PRE": "3",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Faca",
    "tipo": "Corpo a corpo",
    "teste": "2O+10",
    "dano": "1d4+1 corte (crítico 19)"
   },
   {
    "nome": "Revólver",
    "tipo": "À distância O CURTO",
    "teste": "2O+5",
    "dano": "2d6 balístico (crítico 19/x3)"
   }
  ],
  "habilidades": "CIAS Enganação 3O+15, Ocultismo 3O+15 CONJURADOR Escolha dois rituais de 1º círculo, dois rituais de 2º círculo e dois rituais de 3º círculo de até dois elementos. O cultista pode conjurar esses rituais sem pagar seu custo de PE, até um limite de 10 PE por conjuração, usando a ação apropriada para cada ritual. A DT para resistir aos seus rituais é 25. AÇÕES PADRÃO O AGREDIR FACA Corpo a corpo Teste 2O+10, crítico 19 | Dano 1d4+1 corte PADRÃO O AGREDIR REVÓLVER À distância O CURTO Teste 2O+5, crítico 19/x3 | Dano 2d6 balístico POLICIAIS Agentes da Ordem podem se ver frente a frente com as forças da lei, sejam policiais corruptos ou mesmo controlados pelas entidades."
 },
 {
  "pagina": 287,
  "nome": "Policial",
  "elemento": "Realidade",
  "vd": "20",
  "defesa": "19",
  "pv": "15",
  "percepcao": "O+5",
  "iniciativa": "2O+5",
  "fortitude": "2O+5",
  "reflexos": "2O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "1",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Bastão",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "1d8+7 impacto"
   },
   {
    "nome": "Pistola",
    "tipo": "À distância O CURTO",
    "teste": "2O+5",
    "dano": "1d12+5 balístico (crítico 18)"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR BASTÃO Corpo a corpo Teste 2O+5 | Dano 1d8+7 impacto PADRÃO O AGREDIR PISTOLA À distância O CURTO Teste 2O+5, crítico 18 | Dano 1d12+5 balístico"
 },
 {
  "pagina": 287,
  "nome": "Policial de Elite",
  "elemento": "Realidade",
  "vd": "60",
  "defesa": "27",
  "pv": "40",
  "percepcao": "O+10",
  "iniciativa": "3O+15",
  "fortitude": "3O+10",
  "reflexos": "3O+10",
  "vontade": "O+10",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "6m | 4O",
  "atributos": {
   "AGI": "3",
   "FOR": "3",
   "INT": "1",
   "PRE": "1",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Bastão (2 ataques)",
    "tipo": "",
    "teste": "3O+10",
    "dano": "1d8+13 impacto"
   },
   {
    "nome": "Fuzil de Assalto",
    "tipo": "À distância O MÉDIO",
    "teste": "3O+10",
    "dano": "2d8+13 balístico (crítico 17/x3)"
   }
  ],
  "habilidades": "FORTIFICAÇÃO Graças ao seu equipamento, o policial de elite tem 50% de chance de ignorar o dano adicional de um acerto crítico ou ataque furtivo. AÇÕES PADRÃO O AGREDIR BASTÃO Corpo a corpo x2 Teste 3O+10 | Dano 1d8+13 impacto PADRÃO O AGREDIR FUZIL DE ASSALTO À distância O MÉDIO Teste 3O+10, crítico 17/x3 | Dano 2d8+13 balístico PADRÃO O LANÇA-GRANADAS Uma vez por cena, o policial de elite dispara uma granada explosiva em alcance médio. Cada ser a 6m do ponto de impacto sofre 8d6 pontos de dano de impacto (Reflexos DT 19 reduz à metade). COMPLETA O EMPURRAR E ATIRAR O policial de elite empurra um personagem adjacente 3m para longe de si (Fortitude DT 19 evita) e em seguida atira com seu fuzil de assalto a curta distância. Se tiver conseguido empurrar o personagem, o policial de elite recebe +O neste ataque e, se acertar, +2d8 na rolagem de dano."
 },
 {
  "pagina": 287,
  "nome": "Chefe de Polícia",
  "elemento": "Realidade",
  "vd": "100",
  "defesa": "25",
  "pv": "105",
  "percepcao": "3O+15",
  "iniciativa": "2O+10",
  "fortitude": "3O+10",
  "reflexos": "2O+10",
  "vontade": "3O+15",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O AÇÕES",
  "atributos": {
   "AGI": "2",
   "FOR": "3",
   "INT": "2",
   "PRE": "3",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Bastão (2 ataques)",
    "tipo": "",
    "teste": "3O+15",
    "dano": "1d8+8 impacto"
   },
   {
    "nome": "Espingarda",
    "tipo": "À distância x2 O CURTO",
    "teste": "2O+17",
    "dano": "4d6+12 (crítico x3)"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR BASTÃO Corpo a corpo x2 Teste 3O+15 | Dano 1d8+8 impacto PADRÃO O AGREDIR ESPINGARDA À distância x2 O CURTO Teste 2O+17, crítico x3 | Dano 4d6+12 balístico REAÇÃO O TEIMOSO Uma vez por cena, o chefe de polícia pode ignorar um efeito que exija teste de resistência ou reduzir um dano recém sofrido a metade. ANIMAIS"
 },
 {
  "pagina": 288,
  "nome": "Cão de Guarda",
  "elemento": "Realidade",
  "vd": "10",
  "defesa": "14",
  "pv": "12",
  "percepcao": "O+10",
  "iniciativa": "2O+5",
  "fortitude": "2O+5",
  "reflexos": "2O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "12m | 8O AÇÕES",
  "atributos": {
   "AGI": "2",
   "FOR": "2",
   "INT": "0",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "1d6+2 corte"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR MORDIDA Corpo a corpo Teste 2O+5 | Dano 1d6+2 corte LIVRE O DERRUBAR Se o cão de guarda acerta um ataque de mordida, pode fazer a manobra derrubar (bônus OO+5)."
 },
 {
  "pagina": 288,
  "nome": "Enxame de Abelhas",
  "elemento": "Realidade",
  "vd": "10",
  "defesa": "15",
  "pv": "10",
  "percepcao": "O+5",
  "iniciativa": "O+5",
  "fortitude": "–2O",
  "reflexos": "O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "3m | 2O, voo 9m | 6O",
  "atributos": {
   "AGI": "1",
   "FOR": "0",
   "INT": "0",
   "PRE": "1",
   "VIG": "0"
  },
  "ataques": [],
  "habilidades": "ENXAME Um enxame é uma aglomeração de seres que agem em conjunto. Em termos de regras, pode entrar no espaço ocupado por um ser. No fim do seu turno, o enxame causa 2d6 pontos de dano de perfuração a qualquer ser em seu espaço, automaticamente. Um enxame é imune a manobras de combate e efeitos que afetam apenas um ser e não causam dano, e sofre apenas metade do dano de ataques com armas. Porém, sofre 50% a mais de dano por efeitos de área. ZUMBIDO NAUSEANTE Um ser que sofra dano do enxame de abelhas fica enjoado por 1 rodada (Fortitude DT 15 evita)."
 },
 {
  "pagina": 288,
  "nome": "Enxame de Ratos",
  "elemento": "Realidade",
  "vd": "10",
  "defesa": "13",
  "pv": "15",
  "percepcao": "O+5",
  "iniciativa": "O+5",
  "fortitude": "O+5",
  "reflexos": "O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "9m | 6O, escalar/nadar 6m | 4O",
  "atributos": {
   "AGI": "1",
   "FOR": "0",
   "INT": "0",
   "PRE": "1",
   "VIG": "1"
  },
  "ataques": [],
  "habilidades": "ENXAME Um enxame é uma aglomeração de seres que agem em conjunto. Em termos de regras, pode entrar no espaço ocupado por um ser. No fim do seu turno, o enxame causa 2d6 pontos de dano de perfuração a qualquer ser em seu espaço, automaticamente. Um enxame é imune a manobras de combate e efeitos que afetam apenas um ser e não causam dano, e sofre apenas metade do dano de ataques com armas. Porém, sofre 50% a mais de dano por efeitos de área. DOENÇA Um ser que sofra dano do enxame de ratos contrai a doença febre hemorrágica (Fortitude DT 15 evita)."
 },
 {
  "pagina": 289,
  "nome": "Jacaré",
  "elemento": "Realidade",
  "vd": "40",
  "defesa": "16",
  "pv": "40",
  "percepcao": "O+5",
  "iniciativa": "O+5",
  "fortitude": "2O+5",
  "reflexos": "O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "6m | 4O, nadar 9m | 6O",
  "atributos": {
   "AGI": "1",
   "FOR": "3",
   "INT": "0",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "3O+5",
    "dano": "1d8+8 corte"
   },
   {
    "nome": "Cauda",
    "tipo": "Corpo a corpo",
    "teste": "3O+5",
    "dano": "1d12 impacto"
   }
  ],
  "habilidades": "GIRO DA MORTE Se o jacaré estiver agarrando um ser dentro da água e fizer a manobra agarrar novamente para causar dano, ele causa +2d8 pontos de dano. AÇÕES PADRÃO O AGREDIR MORDIDA Corpo a corpo Teste 3O+5 | Dano 1d8+8 corte CAUDA Corpo a corpo Teste 3O+5 | Dano 1d12impacto LIVRE O AGARRÃO Se o jacaré acertar um ataque de mordida em um ser Médio ou menor, pode tentar agarrar o alvo (teste 3O+7)."
 },
 {
  "pagina": 289,
  "nome": "Javaporco",
  "elemento": "Realidade",
  "vd": "20",
  "defesa": "14",
  "pv": "35",
  "percepcao": "O+5",
  "iniciativa": "O+5",
  "fortitude": "3O+5",
  "reflexos": "O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "12m | 8O",
  "atributos": {
   "AGI": "1",
   "FOR": "2",
   "INT": "0",
   "PRE": "1",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "2O+5",
    "dano": "1d8+4 corte"
   }
  ],
  "habilidades": "FEROCIDADE Se o javaporco sofrer dano, recebe + O em testes de ataque e causa um dado de dano adicional em todas as rolagens de dano até o final da cena. AÇÕES PADRÃO O AGREDIR MORDIDA Corpo a corpo Teste 2O+5 | Dano 1d8+4 corte REAÇÃO O MORDIDA FINAL Quando é reduzido a 0 PV, o javaporco faz um ataque de mordida contra um oponente aleatório em seu alcance antes de morrer."
 },
 {
  "pagina": 289,
  "nome": "Onça-Pintada",
  "elemento": "Realidade",
  "vd": "40",
  "defesa": "16",
  "pv": "55",
  "percepcao": "O+10",
  "iniciativa": "3O+10",
  "fortitude": "2O+5",
  "reflexos": "3O+5",
  "vontade": "O+5",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "12m | 8O, escalar/nadar 6m | 4O AÇÕES",
  "atributos": {
   "AGI": "3",
   "FOR": "3",
   "INT": "0",
   "PRE": "1",
   "VIG": "2"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "3O+10",
    "dano": "1d8+5 corte"
   },
   {
    "nome": "Garras (2 ataques)",
    "tipo": "",
    "teste": "3O+10",
    "dano": "1d6+5 corte (crítico 19)"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR MORDIDA Corpo a corpo Teste 3O+10 | Dano 1d8+5 corte GARRAS Corpo a corpo x2 Teste 3O+10, crítico 19 | Dano 1d6+5 corte LIVRE O AGARRÃO Se a onça acertar um ataque de mordida em um ser Médio ou menor, ela pode tentar agarrar o alvo (teste 3O+7). COMPLETA O BOTE A onça faz uma investida e ataca com sua mordida e suas garras. Os três ataques recebem o bônus de + O da investida, mas devem ser feitos contra o mesmo alvo."
 },
 {
  "pagina": 289,
  "nome": "Sucuri",
  "elemento": "Realidade",
  "vd": "40",
  "defesa": "16",
  "pv": "68",
  "percepcao": "O+5",
  "iniciativa": "2O+5",
  "fortitude": "3O+5",
  "reflexos": "2O+5",
  "vontade": "O",
  "presenca": "",
  "resistencias": "",
  "vulnerabilidades": "",
  "deslocamento": "6m | 4O, escalar/nadar 9m | 6O AÇÕES",
  "atributos": {
   "AGI": "2",
   "FOR": "3",
   "INT": "0",
   "PRE": "1",
   "VIG": "3"
  },
  "ataques": [
   {
    "nome": "Mordida",
    "tipo": "Corpo a corpo",
    "teste": "3O+10",
    "dano": "1d6+8 corte"
   }
  ],
  "habilidades": "AÇÕES PADRÃO O AGREDIR MORDIDA Corpo a corpo Teste 3O+10 | Dano 1d6+8 corte LIVRE O AGARRÃO Se a sucuri acertar um ataque de mordida em um ser Médio ou menor, ela pode tentar agarrar o alvo (teste 3O+12). LIVRE O CONSTRIÇÃO No início de cada um dos seus turnos, a sucuri causa 2d6+8 pontos de dano de impacto em qualquer ser que esteja agarrando."
 }
];
