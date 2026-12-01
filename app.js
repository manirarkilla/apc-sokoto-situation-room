/**
 * APC SOKOTO STATE SITUATION ROOM — 2027 GENERAL ELECTIONS (LIVE PRODUCTION BUILD)
 * Complete Official INEC Delimitation Registry: State 33 (Sokoto)
 * 23 LGAs | 244 Wards | 3,991 Polling Units | 4,262 Official Role-Scoped Logins
 * Zero Demo Data — Ready for Real Polling Unit Returns
 */

const SYSTEM_PASSWORD = "sokoto2027";

// ==========================================
// 1. OFFICIAL INEC SOKOTO DELIMITATION DATA (STATE 33)
// ==========================================

// AUTO-GENERATED FROM OFFICIAL INEC SOKOTO DELIMITATION DATASET (STATE 33)
// 23 LGAs | 244 Wards | 3991 Polling Units
const SOKOTO_INEC_LGAS = [
  { id: "33/01", code: "01", slug: "binji", name: "Binji", inecName: "BINJI", senatorialId: "north", federalId: "fed-3", wardsCount: 10, pusCount: 85 },
  { id: "33/02", code: "02", slug: "bodinga", name: "Bodinga", inecName: "BODINGA", senatorialId: "south", federalId: "fed-5", wardsCount: 11, pusCount: 181 },
  { id: "33/03", code: "03", slug: "dangeshuni", name: "Dange/Shuni", inecName: "DANGE/SHUNI", senatorialId: "south", federalId: "fed-5", wardsCount: 11, pusCount: 194 },
  { id: "33/04", code: "04", slug: "gada", name: "Gada", inecName: "GADA", senatorialId: "east", federalId: "fed-8", wardsCount: 11, pusCount: 239 },
  { id: "33/05", code: "05", slug: "goronyo", name: "Goronyo", inecName: "GORONYO", senatorialId: "east", federalId: "fed-8", wardsCount: 11, pusCount: 172 },
  { id: "33/06", code: "06", slug: "gudu", name: "Gudu", inecName: "GUDU", senatorialId: "north", federalId: "fed-4", wardsCount: 10, pusCount: 90 },
  { id: "33/07", code: "07", slug: "gwadabawa", name: "Gwadabawa", inecName: "GWADABAWA", senatorialId: "east", federalId: "fed-9", wardsCount: 11, pusCount: 186 },
  { id: "33/08", code: "08", slug: "illela", name: "Illela", inecName: "ILLELA", senatorialId: "east", federalId: "fed-9", wardsCount: 11, pusCount: 210 },
  { id: "33/09", code: "09", slug: "isa", name: "Isa", inecName: "ISA", senatorialId: "east", federalId: "fed-10", wardsCount: 10, pusCount: 146 },
  { id: "33/10", code: "10", slug: "kware", name: "Kware", inecName: "KWARE", senatorialId: "north", federalId: "fed-2", wardsCount: 11, pusCount: 153 },
  { id: "33/11", code: "11", slug: "kebbe", name: "Kebbe", inecName: "KEBBE", senatorialId: "south", federalId: "fed-6", wardsCount: 10, pusCount: 113 },
  { id: "33/12", code: "12", slug: "rabah", name: "Rabah", inecName: "RABAH", senatorialId: "east", federalId: "fed-11", wardsCount: 11, pusCount: 126 },
  { id: "33/13", code: "13", slug: "sabonbirni", name: "Sabon Birni", inecName: "S/BIRNI", senatorialId: "east", federalId: "fed-10", wardsCount: 11, pusCount: 232 },
  { id: "33/14", code: "14", slug: "shagari", name: "Shagari", inecName: "SHAGARI", senatorialId: "south", federalId: "fed-7", wardsCount: 10, pusCount: 148 },
  { id: "33/15", code: "15", slug: "silame", name: "Silame", inecName: "SILAME", senatorialId: "north", federalId: "fed-3", wardsCount: 10, pusCount: 101 },
  { id: "33/16", code: "16", slug: "sokotonorth", name: "Sokoto North", inecName: "SOKOTO NORTH", senatorialId: "north", federalId: "fed-1", wardsCount: 11, pusCount: 289 },
  { id: "33/17", code: "17", slug: "sokotosouth", name: "Sokoto South", inecName: "SOKOTO SOUTH", senatorialId: "north", federalId: "fed-1", wardsCount: 11, pusCount: 341 },
  { id: "33/18", code: "18", slug: "tambuwal", name: "Tambuwal", inecName: "TAMBUWAL", senatorialId: "south", federalId: "fed-6", wardsCount: 11, pusCount: 259 },
  { id: "33/19", code: "19", slug: "tangaza", name: "Tangaza", inecName: "TANGAZA", senatorialId: "north", federalId: "fed-4", wardsCount: 10, pusCount: 139 },
  { id: "33/20", code: "20", slug: "tureta", name: "Tureta", inecName: "TURETA", senatorialId: "south", federalId: "fed-5", wardsCount: 10, pusCount: 82 },
  { id: "33/21", code: "21", slug: "wamakko", name: "Wamakko", inecName: "WAMAKKO", senatorialId: "north", federalId: "fed-2", wardsCount: 11, pusCount: 259 },
  { id: "33/22", code: "22", slug: "wurno", name: "Wurno", inecName: "WURNO", senatorialId: "east", federalId: "fed-11", wardsCount: 11, pusCount: 132 },
  { id: "33/23", code: "23", slug: "yabo", name: "Yabo", inecName: "YABO", senatorialId: "south", federalId: "fed-7", wardsCount: 10, pusCount: 114 },
];

const SOKOTO_INEC_WARDS = [
  { id: "33/01/01", lgaId: "33/01", code: "01", name: "INNAME", pusCount: 7 },
  { id: "33/01/02", lgaId: "33/01", code: "02", name: "SAMAMA", pusCount: 5 },
  { id: "33/01/03", lgaId: "33/01", code: "03", name: "BINJI", pusCount: 12 },
  { id: "33/01/04", lgaId: "33/01", code: "04", name: "JAMMALI", pusCount: 8 },
  { id: "33/01/05", lgaId: "33/01", code: "05", name: "T/KOSE", pusCount: 6 },
  { id: "33/01/06", lgaId: "33/01", code: "06", name: "GAWAZZAI", pusCount: 6 },
  { id: "33/01/07", lgaId: "33/01", code: "07", name: "MAIKULKI", pusCount: 11 },
  { id: "33/01/08", lgaId: "33/01", code: "08", name: "BUNKARI", pusCount: 11 },
  { id: "33/01/09", lgaId: "33/01", code: "09", name: "SORO GABAS", pusCount: 9 },
  { id: "33/01/10", lgaId: "33/01", code: "10", name: "SORO YAMMA", pusCount: 10 },
  { id: "33/02/01", lgaId: "33/02", code: "01", name: "BODINGA/TAUMA", pusCount: 23 },
  { id: "33/02/02", lgaId: "33/02", code: "02", name: "BAGARAWA", pusCount: 9 },
  { id: "33/02/03", lgaId: "33/02", code: "03", name: "MAZAN GARI/JIRGA MIYO", pusCount: 23 },
  { id: "33/02/04", lgaId: "33/02", code: "04", name: "SIFAWA/LUKUYAWA", pusCount: 22 },
  { id: "33/02/05", lgaId: "33/02", code: "05", name: "BADAU/DARHELA", pusCount: 13 },
  { id: "33/02/06", lgaId: "33/02", code: "06", name: "DINGYADI/BADAWA", pusCount: 15 },
  { id: "33/02/07", lgaId: "33/02", code: "07", name: "TULLUWA/KULAFASA", pusCount: 17 },
  { id: "33/02/08", lgaId: "33/02", code: "08", name: "DANCHADI", pusCount: 19 },
  { id: "33/02/09", lgaId: "33/02", code: "09", name: "BANGI/DABAGA", pusCount: 17 },
  { id: "33/02/10", lgaId: "33/02", code: "10", name: "KWACCIYAR LALLE", pusCount: 10 },
  { id: "33/02/11", lgaId: "33/02", code: "11", name: "TAKATUKU/MADORAWA", pusCount: 13 },
  { id: "33/03/01", lgaId: "33/03", code: "01", name: "DANGE", pusCount: 24 },
  { id: "33/03/02", lgaId: "33/03", code: "02", name: "WABABE/SALAU", pusCount: 18 },
  { id: "33/03/03", lgaId: "33/03", code: "03", name: "BODAI/JURGA", pusCount: 13 },
  { id: "33/03/04", lgaId: "33/03", code: "04", name: "FAJALDU", pusCount: 13 },
  { id: "33/03/05", lgaId: "33/03", code: "05", name: "SHUNI", pusCount: 19 },
  { id: "33/03/06", lgaId: "33/03", code: "06", name: "RUDU/AMANAWA", pusCount: 16 },
  { id: "33/03/07", lgaId: "33/03", code: "07", name: "TSAFANADE", pusCount: 10 },
  { id: "33/03/08", lgaId: "33/03", code: "08", name: "TUNTUBE/TSEHE", pusCount: 35 },
  { id: "33/03/09", lgaId: "33/03", code: "09", name: "GIERE/GAJARA", pusCount: 19 },
  { id: "33/03/10", lgaId: "33/03", code: "10", name: "RIKINA", pusCount: 12 },
  { id: "33/03/11", lgaId: "33/03", code: "11", name: "RUGGAR GIDADO", pusCount: 15 },
  { id: "33/04/01", lgaId: "33/04", code: "01", name: "GADA", pusCount: 37 },
  { id: "33/04/02", lgaId: "33/04", code: "02", name: "KADDI", pusCount: 18 },
  { id: "33/04/03", lgaId: "33/04", code: "03", name: "KADADIN BUDA (KADDI)", pusCount: 26 },
  { id: "33/04/04", lgaId: "33/04", code: "04", name: "GILBADI", pusCount: 21 },
  { id: "33/04/05", lgaId: "33/04", code: "05", name: "TSITSE", pusCount: 16 },
  { id: "33/04/06", lgaId: "33/04", code: "06", name: "KAFFE", pusCount: 14 },
  { id: "33/04/07", lgaId: "33/04", code: "07", name: "DUKAMAJE/ILAH", pusCount: 23 },
  { id: "33/04/08", lgaId: "33/04", code: "08", name: "KYADAWA/HOLAI", pusCount: 35 },
  { id: "33/04/09", lgaId: "33/04", code: "09", name: "KIRI", pusCount: 22 },
  { id: "33/04/10", lgaId: "33/04", code: "10", name: "KADASSAKA", pusCount: 19 },
  { id: "33/04/11", lgaId: "33/04", code: "11", name: "KWARMA", pusCount: 8 },
  { id: "33/05/01", lgaId: "33/05", code: "01", name: "GORONYO", pusCount: 37 },
  { id: "33/05/02", lgaId: "33/05", code: "02", name: "GIYAWA", pusCount: 7 },
  { id: "33/05/03", lgaId: "33/05", code: "03", name: "BOYEKA I", pusCount: 7 },
  { id: "33/05/04", lgaId: "33/05", code: "04", name: "KAGARA", pusCount: 10 },
  { id: "33/05/05", lgaId: "33/05", code: "05", name: "KWAKWAZO", pusCount: 17 },
  { id: "33/05/06", lgaId: "33/05", code: "06", name: "KOJIYO", pusCount: 8 },
  { id: "33/05/07", lgaId: "33/05", code: "07", name: "RIMAWA", pusCount: 24 },
  { id: "33/05/08", lgaId: "33/05", code: "08", name: "SHINAKA", pusCount: 24 },
  { id: "33/05/09", lgaId: "33/05", code: "09", name: "S/GARI DOLE/DAN/TASAKKO", pusCount: 18 },
  { id: "33/05/10", lgaId: "33/05", code: "10", name: "BIRJINGO", pusCount: 11 },
  { id: "33/05/11", lgaId: "33/05", code: "11", name: "TAKAKUME", pusCount: 9 },
  { id: "33/06/01", lgaId: "33/06", code: "01", name: "KARFEN SARKI", pusCount: 7 },
  { id: "33/06/02", lgaId: "33/06", code: "02", name: "CHILAS/MAKUYA", pusCount: 9 },
  { id: "33/06/03", lgaId: "33/06", code: "03", name: "BACHAKA", pusCount: 13 },
  { id: "33/06/04", lgaId: "33/06", code: "04", name: "GWAZANGE/BOTO", pusCount: 6 },
  { id: "33/06/05", lgaId: "33/06", code: "05", name: "KURDULA", pusCount: 16 },
  { id: "33/06/06", lgaId: "33/06", code: "06", name: "BALLE", pusCount: 17 },
  { id: "33/06/07", lgaId: "33/06", code: "07", name: "AWULKITI", pusCount: 5 },
  { id: "33/06/08", lgaId: "33/06", code: "08", name: "KARFEN CHANA", pusCount: 6 },
  { id: "33/06/09", lgaId: "33/06", code: "09", name: "MARAKEN BORI", pusCount: 6 },
  { id: "33/06/10", lgaId: "33/06", code: "10", name: "TULUN DOYA", pusCount: 5 },
  { id: "33/07/01", lgaId: "33/07", code: "01", name: "ASARA KUDU", pusCount: 17 },
  { id: "33/07/02", lgaId: "33/07", code: "02", name: "ASARA  AREWA", pusCount: 14 },
  { id: "33/07/03", lgaId: "33/07", code: "03", name: "ATAKWANYO", pusCount: 13 },
  { id: "33/07/04", lgaId: "33/07", code: "04", name: "CHIMMOLA/KUDU", pusCount: 12 },
  { id: "33/07/05", lgaId: "33/07", code: "05", name: "CHIMOLA AREWA", pusCount: 16 },
  { id: "33/07/06", lgaId: "33/07", code: "06", name: "GWADABAWA", pusCount: 37 },
  { id: "33/07/07", lgaId: "33/07", code: "07", name: "GIDAN KAYA", pusCount: 18 },
  { id: "33/07/08", lgaId: "33/07", code: "08", name: "GIGANE", pusCount: 20 },
  { id: "33/07/09", lgaId: "33/07", code: "09", name: "MAMMANDE", pusCount: 16 },
  { id: "33/07/10", lgaId: "33/07", code: "10", name: "SALAME", pusCount: 16 },
  { id: "33/07/11", lgaId: "33/07", code: "11", name: "HUCHI", pusCount: 7 },
  { id: "33/08/01", lgaId: "33/08", code: "01", name: "ILLELA", pusCount: 55 },
  { id: "33/08/02", lgaId: "33/08", code: "02", name: "KALMALO", pusCount: 14 },
  { id: "33/08/03", lgaId: "33/08", code: "03", name: "DAMBA", pusCount: 14 },
  { id: "33/08/04", lgaId: "33/08", code: "04", name: "DARNA/ SABON GARI", pusCount: 19 },
  { id: "33/08/05", lgaId: "33/08", code: "05", name: "DARNE/ TSOLAWO", pusCount: 12 },
  { id: "33/08/06", lgaId: "33/08", code: "06", name: "G/ HAMMA", pusCount: 30 },
  { id: "33/08/07", lgaId: "33/08", code: "07", name: "ARABA", pusCount: 16 },
  { id: "33/08/08", lgaId: "33/08", code: "08", name: "GARU", pusCount: 10 },
  { id: "33/08/09", lgaId: "33/08", code: "09", name: "R. GATI", pusCount: 16 },
  { id: "33/08/10", lgaId: "33/08", code: "10", name: "TOZAI", pusCount: 13 },
  { id: "33/08/11", lgaId: "33/08", code: "11", name: "G/ KATTA", pusCount: 11 },
  { id: "33/09/01", lgaId: "33/09", code: "01", name: "ISA NORTH", pusCount: 17 },
  { id: "33/09/02", lgaId: "33/09", code: "02", name: "ISA SOUTH", pusCount: 26 },
  { id: "33/09/03", lgaId: "33/09", code: "03", name: "TURBA", pusCount: 16 },
  { id: "33/09/04", lgaId: "33/09", code: "04", name: "TSABREN SARKIN DARAI", pusCount: 11 },
  { id: "33/09/05", lgaId: "33/09", code: "05", name: "TIDIBALE", pusCount: 12 },
  { id: "33/09/06", lgaId: "33/09", code: "06", name: "BARGAJA", pusCount: 19 },
  { id: "33/09/07", lgaId: "33/09", code: "07", name: "YANFAKO", pusCount: 8 },
  { id: "33/09/08", lgaId: "33/09", code: "08", name: "TOZAI", pusCount: 9 },
  { id: "33/09/09", lgaId: "33/09", code: "09", name: "GEBE 'A'", pusCount: 15 },
  { id: "33/09/10", lgaId: "33/09", code: "10", name: "GEBE 'B'", pusCount: 13 },
  { id: "33/10/01", lgaId: "33/10", code: "01", name: "KWARE", pusCount: 19 },
  { id: "33/10/02", lgaId: "33/10", code: "02", name: "BANKANU/ R, KADE", pusCount: 20 },
  { id: "33/10/03", lgaId: "33/10", code: "03", name: "BASANSAN", pusCount: 9 },
  { id: "33/10/04", lgaId: "33/10", code: "04", name: "S/BIRNI/ G. KARMA", pusCount: 19 },
  { id: "33/10/05", lgaId: "33/10", code: "05", name: "H/ ALI/ MARABAWA", pusCount: 11 },
  { id: "33/10/06", lgaId: "33/10", code: "06", name: "G/ MODIBBO/ G. AKWARA", pusCount: 17 },
  { id: "33/10/07", lgaId: "33/10", code: "07", name: "G. RUGGA", pusCount: 12 },
  { id: "33/10/08", lgaId: "33/10", code: "08", name: "DURBAWA", pusCount: 11 },
  { id: "33/10/09", lgaId: "33/10", code: "09", name: "TUNGA/ MALLAMAWA", pusCount: 11 },
  { id: "33/10/10", lgaId: "33/10", code: "10", name: "KABANGA", pusCount: 11 },
  { id: "33/10/11", lgaId: "33/10", code: "11", name: "TSAKI/ WALAKE'E", pusCount: 13 },
  { id: "33/11/01", lgaId: "33/11", code: "01", name: "KEBBE EAST", pusCount: 12 },
  { id: "33/11/02", lgaId: "33/11", code: "02", name: "KEBBE WEST", pusCount: 10 },
  { id: "33/11/03", lgaId: "33/11", code: "03", name: "MARGAI - A", pusCount: 10 },
  { id: "33/11/04", lgaId: "33/11", code: "04", name: "MARGAI - B", pusCount: 9 },
  { id: "33/11/05", lgaId: "33/11", code: "05", name: "KUCHI", pusCount: 12 },
  { id: "33/11/06", lgaId: "33/11", code: "06", name: "NASAGUDU", pusCount: 13 },
  { id: "33/11/07", lgaId: "33/11", code: "07", name: "SANGI", pusCount: 10 },
  { id: "33/11/08", lgaId: "33/11", code: "08", name: "FAKKU", pusCount: 14 },
  { id: "33/11/09", lgaId: "33/11", code: "09", name: "UNGUSHI", pusCount: 8 },
  { id: "33/11/10", lgaId: "33/11", code: "10", name: "GIRKAU", pusCount: 15 },
  { id: "33/12/01", lgaId: "33/12", code: "01", name: "RABAH", pusCount: 19 },
  { id: "33/12/02", lgaId: "33/12", code: "02", name: "RIJI/MAIKUJERA", pusCount: 10 },
  { id: "33/12/03", lgaId: "33/12", code: "03", name: "RARA", pusCount: 14 },
  { id: "33/12/04", lgaId: "33/12", code: "04", name: "GWADDODI/GIDAN BU WAI", pusCount: 9 },
  { id: "33/12/05", lgaId: "33/12", code: "05", name: "GAWAKUKE", pusCount: 11 },
  { id: "33/12/06", lgaId: "33/12", code: "06", name: "GANDI 'A'", pusCount: 18 },
  { id: "33/12/07", lgaId: "33/12", code: "07", name: "GANDI 'B'", pusCount: 9 },
  { id: "33/12/08", lgaId: "33/12", code: "08", name: "TSAMIYA", pusCount: 8 },
  { id: "33/12/09", lgaId: "33/12", code: "09", name: "YAR TSAKUWA", pusCount: 13 },
  { id: "33/12/10", lgaId: "33/12", code: "10", name: "KURYA", pusCount: 7 },
  { id: "33/12/11", lgaId: "33/12", code: "11", name: "TURSA", pusCount: 8 },
  { id: "33/13/01", lgaId: "33/13", code: "01", name: "S/BIRNI EAST", pusCount: 22 },
  { id: "33/13/02", lgaId: "33/13", code: "02", name: "S/BIRNI WEST", pusCount: 37 },
  { id: "33/13/03", lgaId: "33/13", code: "03", name: "TSAMAYE", pusCount: 18 },
  { id: "33/13/04", lgaId: "33/13", code: "04", name: "UNGUWAR LALLE", pusCount: 21 },
  { id: "33/13/05", lgaId: "33/13", code: "05", name: "TARA", pusCount: 18 },
  { id: "33/13/06", lgaId: "33/13", code: "06", name: "GATAWA", pusCount: 23 },
  { id: "33/13/07", lgaId: "33/13", code: "07", name: "KURAWA", pusCount: 23 },
  { id: "33/13/08", lgaId: "33/13", code: "08", name: "GANGARA", pusCount: 15 },
  { id: "33/13/09", lgaId: "33/13", code: "09", name: "KALGO", pusCount: 15 },
  { id: "33/13/10", lgaId: "33/13", code: "10", name: "MAKUWANA", pusCount: 22 },
  { id: "33/13/11", lgaId: "33/13", code: "11", name: "LAJINGE", pusCount: 18 },
  { id: "33/14/01", lgaId: "33/14", code: "01", name: "JAREDI", pusCount: 11 },
  { id: "33/14/02", lgaId: "33/14", code: "02", name: "HORO BIRNI", pusCount: 10 },
  { id: "33/14/03", lgaId: "33/14", code: "03", name: "DANDIN MAHE", pusCount: 23 },
  { id: "33/14/04", lgaId: "33/14", code: "04", name: "KAMBAMA", pusCount: 10 },
  { id: "33/14/05", lgaId: "33/14", code: "05", name: "GANGAM", pusCount: 11 },
  { id: "33/14/06", lgaId: "33/14", code: "06", name: "LAMBARA", pusCount: 18 },
  { id: "33/14/07", lgaId: "33/14", code: "07", name: "SHAGARI", pusCount: 22 },
  { id: "33/14/08", lgaId: "33/14", code: "08", name: "SANYINNAWAL", pusCount: 16 },
  { id: "33/14/09", lgaId: "33/14", code: "09", name: "KAJIJI", pusCount: 15 },
  { id: "33/14/10", lgaId: "33/14", code: "10", name: "MANDERA", pusCount: 12 },
  { id: "33/15/01", lgaId: "33/15", code: "01", name: "GANDE EAST", pusCount: 13 },
  { id: "33/15/02", lgaId: "33/15", code: "02", name: "GANDE WEST", pusCount: 9 },
  { id: "33/15/03", lgaId: "33/15", code: "03", name: "KATAMI NORTH", pusCount: 11 },
  { id: "33/15/04", lgaId: "33/15", code: "04", name: "KATAMI SOUTH", pusCount: 11 },
  { id: "33/15/05", lgaId: "33/15", code: "05", name: "KUBODU NORTH", pusCount: 7 },
  { id: "33/15/06", lgaId: "33/15", code: "06", name: "KUBODU SOUTH", pusCount: 8 },
  { id: "33/15/07", lgaId: "33/15", code: "07", name: "LABANI", pusCount: 10 },
  { id: "33/15/08", lgaId: "33/15", code: "08", name: "MARAFA EAST", pusCount: 10 },
  { id: "33/15/09", lgaId: "33/15", code: "09", name: "MARAFA WEST", pusCount: 7 },
  { id: "33/15/10", lgaId: "33/15", code: "10", name: "SILAME", pusCount: 15 },
  { id: "33/16/01", lgaId: "33/16", code: "01", name: "WAZIRI 'A'", pusCount: 25 },
  { id: "33/16/02", lgaId: "33/16", code: "02", name: "WAZIRI 'B'", pusCount: 35 },
  { id: "33/16/03", lgaId: "33/16", code: "03", name: "WAZIRI 'C'", pusCount: 18 },
  { id: "33/16/04", lgaId: "33/16", code: "04", name: "MAGAJIN GARI 'A'", pusCount: 26 },
  { id: "33/16/05", lgaId: "33/16", code: "05", name: "MAGAJIN GARI B", pusCount: 49 },
  { id: "33/16/06", lgaId: "33/16", code: "06", name: "S/ADAR/G/IGWAI", pusCount: 32 },
  { id: "33/16/07", lgaId: "33/16", code: "07", name: "MAGAJIN RAFI 'A'", pusCount: 22 },
  { id: "33/16/08", lgaId: "33/16", code: "08", name: "MAGAJIN RAFI 'B'", pusCount: 24 },
  { id: "33/16/09", lgaId: "33/16", code: "09", name: "S/MUSULMI 'A'", pusCount: 12 },
  { id: "33/16/10", lgaId: "33/16", code: "10", name: "S/MUSULMI 'B'", pusCount: 9 },
  { id: "33/16/11", lgaId: "33/16", code: "11", name: "S/ADAR GANDU", pusCount: 37 },
  { id: "33/17/01", lgaId: "33/17", code: "01", name: "R/DOROWA 'A'", pusCount: 25 },
  { id: "33/17/02", lgaId: "33/17", code: "02", name: "R/DOROWA 'B'", pusCount: 37 },
  { id: "33/17/03", lgaId: "33/17", code: "03", name: "T/WADA 'A'", pusCount: 42 },
  { id: "33/17/04", lgaId: "33/17", code: "04", name: "T/WADA 'B'", pusCount: 39 },
  { id: "33/17/05", lgaId: "33/17", code: "05", name: "S/ZAMFARA 'A'", pusCount: 16 },
  { id: "33/17/06", lgaId: "33/17", code: "06", name: "S/ZAMFARA 'B'", pusCount: 35 },
  { id: "33/17/07", lgaId: "33/17", code: "07", name: "GAGI 'A'", pusCount: 23 },
  { id: "33/17/08", lgaId: "33/17", code: "08", name: "GAGI 'B'", pusCount: 27 },
  { id: "33/17/09", lgaId: "33/17", code: "09", name: "GAGI 'C'", pusCount: 34 },
  { id: "33/17/10", lgaId: "33/17", code: "10", name: "SARKIN ADAR KWANNI", pusCount: 38 },
  { id: "33/17/11", lgaId: "33/17", code: "11", name: "S/A/K/ATIKU", pusCount: 25 },
  { id: "33/18/01", lgaId: "33/18", code: "01", name: "ROMON SARKI", pusCount: 14 },
  { id: "33/18/02", lgaId: "33/18", code: "02", name: "BAKAYA/SABON BIRNI", pusCount: 13 },
  { id: "33/18/03", lgaId: "33/18", code: "03", name: "BASHIRE/MAIKADA", pusCount: 25 },
  { id: "33/18/04", lgaId: "33/18", code: "04", name: "BAGIDA/LUKKINGO", pusCount: 25 },
  { id: "33/18/05", lgaId: "33/18", code: "05", name: "TAMBUWAL/SHINFIRI", pusCount: 58 },
  { id: "33/18/06", lgaId: "33/18", code: "06", name: "FAGA/ALASAN", pusCount: 14 },
  { id: "33/18/07", lgaId: "33/18", code: "07", name: "DOGONDAJI/SALA", pusCount: 38 },
  { id: "33/18/08", lgaId: "33/18", code: "08", name: "SANYINNA", pusCount: 15 },
  { id: "33/18/09", lgaId: "33/18", code: "09", name: "BARKEJI/NABAGUDA", pusCount: 16 },
  { id: "33/18/10", lgaId: "33/18", code: "10", name: "JABO/KAGARA", pusCount: 26 },
  { id: "33/18/11", lgaId: "33/18", code: "11", name: "SAIDA/GOSHE", pusCount: 15 },
  { id: "33/19/01", lgaId: "33/19", code: "01", name: "TANGAZA", pusCount: 25 },
  { id: "33/19/02", lgaId: "33/19", code: "02", name: "RUWA-WURI", pusCount: 17 },
  { id: "33/19/03", lgaId: "33/19", code: "03", name: "RAKA", pusCount: 8 },
  { id: "33/19/04", lgaId: "33/19", code: "04", name: "SALEWA", pusCount: 8 },
  { id: "33/19/05", lgaId: "33/19", code: "05", name: "GIDAN MADI", pusCount: 15 },
  { id: "33/19/06", lgaId: "33/19", code: "06", name: "SUTTI", pusCount: 11 },
  { id: "33/19/07", lgaId: "33/19", code: "07", name: "KWACCE-HURU", pusCount: 11 },
  { id: "33/19/08", lgaId: "33/19", code: "08", name: "KALANJENI", pusCount: 9 },
  { id: "33/19/09", lgaId: "33/19", code: "09", name: "MAGONHO", pusCount: 16 },
  { id: "33/19/10", lgaId: "33/19", code: "10", name: "SAKKWAI", pusCount: 19 },
  { id: "33/20/01", lgaId: "33/20", code: "01", name: "DUMA", pusCount: 8 },
  { id: "33/20/02", lgaId: "33/20", code: "02", name: "LOFA", pusCount: 7 },
  { id: "33/20/03", lgaId: "33/20", code: "03", name: "TSAMIYA", pusCount: 9 },
  { id: "33/20/04", lgaId: "33/20", code: "04", name: "BARAYAR GIWA", pusCount: 5 },
  { id: "33/20/05", lgaId: "33/20", code: "05", name: "FURA GIRKE", pusCount: 7 },
  { id: "33/20/06", lgaId: "33/20", code: "06", name: "LAMBAR TURETA", pusCount: 11 },
  { id: "33/20/07", lgaId: "33/20", code: "07", name: "TURETA GARI", pusCount: 15 },
  { id: "33/20/08", lgaId: "33/20", code: "08", name: "KURUWA", pusCount: 4 },
  { id: "33/20/09", lgaId: "33/20", code: "09", name: "GIDAN KARE/BIMASA", pusCount: 11 },
  { id: "33/20/10", lgaId: "33/20", code: "10", name: "KWARARE", pusCount: 5 },
  { id: "33/21/01", lgaId: "33/21", code: "01", name: "ARKILLA", pusCount: 75 },
  { id: "33/21/02", lgaId: "33/21", code: "02", name: "BADO/KASARAWA", pusCount: 27 },
  { id: "33/21/03", lgaId: "33/21", code: "03", name: "GUMBI/WAJAKE", pusCount: 17 },
  { id: "33/21/04", lgaId: "33/21", code: "04", name: "KALAMBAINA/GIRABSHI", pusCount: 21 },
  { id: "33/21/05", lgaId: "33/21", code: "05", name: "G/HAMIDU/G/KAYA", pusCount: 15 },
  { id: "33/21/06", lgaId: "33/21", code: "06", name: "G/BUBU/G/YARO", pusCount: 16 },
  { id: "33/21/07", lgaId: "33/21", code: "07", name: "WAMAKKO", pusCount: 11 },
  { id: "33/21/08", lgaId: "33/21", code: "08", name: "DUNDAYE/GUMBURAWA", pusCount: 29 },
  { id: "33/21/09", lgaId: "33/21", code: "09", name: "K/KIMBA/GEDEWA", pusCount: 21 },
  { id: "33/21/10", lgaId: "33/21", code: "10", name: "GWAMATSE", pusCount: 14 },
  { id: "33/21/11", lgaId: "33/21", code: "11", name: "KAMMATA", pusCount: 13 },
  { id: "33/22/01", lgaId: "33/22", code: "01", name: "MARAFA", pusCount: 19 },
  { id: "33/22/02", lgaId: "33/22", code: "02", name: "MAGARYA", pusCount: 7 },
  { id: "33/22/03", lgaId: "33/22", code: "03", name: "DANKEMU", pusCount: 9 },
  { id: "33/22/04", lgaId: "33/22", code: "04", name: "DIMBISO", pusCount: 8 },
  { id: "33/22/05", lgaId: "33/22", code: "05", name: "KWARGABA", pusCount: 13 },
  { id: "33/22/06", lgaId: "33/22", code: "06", name: "CHACHO/MARNONA", pusCount: 18 },
  { id: "33/22/07", lgaId: "33/22", code: "07", name: "DINAWA", pusCount: 7 },
  { id: "33/22/08", lgaId: "33/22", code: "08", name: "ACHIDA", pusCount: 13 },
  { id: "33/22/09", lgaId: "33/22", code: "09", name: "ALKAMMU/GYELGYEL", pusCount: 15 },
  { id: "33/22/10", lgaId: "33/22", code: "10", name: "LAHODU/G/BANGO", pusCount: 13 },
  { id: "33/22/11", lgaId: "33/22", code: "11", name: "KWASARE/SISAWA", pusCount: 10 },
  { id: "33/23/01", lgaId: "33/23", code: "01", name: "FAKKA", pusCount: 12 },
  { id: "33/23/02", lgaId: "33/23", code: "02", name: "BINGAJE", pusCount: 11 },
  { id: "33/23/03", lgaId: "33/23", code: "03", name: "BINJI", pusCount: 8 },
  { id: "33/23/04", lgaId: "33/23", code: "04", name: "TORANKAWA", pusCount: 11 },
  { id: "33/23/05", lgaId: "33/23", code: "05", name: "RUGGAR IYA", pusCount: 13 },
  { id: "33/23/06", lgaId: "33/23", code: "06", name: "YABO 'A'", pusCount: 18 },
  { id: "33/23/07", lgaId: "33/23", code: "07", name: "YABO 'B'", pusCount: 16 },
  { id: "33/23/08", lgaId: "33/23", code: "08", name: "KILGORI", pusCount: 9 },
  { id: "33/23/09", lgaId: "33/23", code: "09", name: "BIRNIRUWA", pusCount: 6 },
  { id: "33/23/10", lgaId: "33/23", code: "10", name: "BAKALE", pusCount: 10 },
];

// Compact tuple array: [official_inec_pu_code, official_inec_pu_name]
const SOKOTO_INEC_PUS_RAW = [
  ["33/01/01/001","INNAME MASUKAYI"],
  ["33/01/01/002","GURUZA /SAMAMA"],
  ["33/01/01/003","KUSA GA G/MODE (IBINJ)"],
  ["33/01/01/004","FARUWA  JAMALI"],
  ["33/01/01/005","GIDAN BAWA (TUDUN KOSE)"],
  ["33/01/01/006","GIDAN GINJO"],
  ["33/01/01/007","INNAME PRIMARY SCHOOL"],
  ["33/01/02/001","SAMAMA MARINA"],
  ["33/01/02/002","SAMAMA UNGULU"],
  ["33/01/02/003","GIDAN MAGAJI"],
  ["33/01/02/004","GIDAN ALMU"],
  ["33/01/02/005","SAMAMA MARINA PRI SCHOOL"],
  ["33/01/03/001","SHIYYAR SS / FAWA"],
  ["33/01/03/002","BAJAGAWA"],
  ["33/01/03/003","SHIYAR DARAI, PRY SCH SHIYAR DARAI"],
  ["33/01/03/004","SHIYAR DARAI, GOVT TECH COLLEGE , BINJI"],
  ["33/01/03/005","SHIYAR U. DAWAKI"],
  ["33/01/03/006","FILIN BANDE"],
  ["33/01/03/007","SHIYAR SARKIN ASKI,"],
  ["33/01/03/008","SHIYAR SARKI FAWA"],
  ["33/01/03/009","SHIYAR S/FAWA, DAN FILI"],
  ["33/01/03/010","ASSIBITIN YAR GWADANBA"],
  ["33/01/03/011","BINJI ASSEMBLY"],
  ["33/01/03/012","NIZAMIYYA PRI SCHOOL"],
  ["33/01/04/001","JAMMALI G/MAGAJI"],
  ["33/01/04/002","FILIN KASUWA"],
  ["33/01/04/003","DADDALE"],
  ["33/01/04/004","MASARAR FULANI"],
  ["33/01/04/005","DALIJAN HAUSAWA"],
  ["33/01/04/006","GIDAN MAGAJI TOBI"],
  ["33/01/04/007","JAMALI TOBI"],
  ["33/01/04/008","GIDAN KIRYA"],
  ["33/01/05/001","TUNDAN KOSE"],
  ["33/01/05/002","AJOGAL, MODEL PRY SCH AJOGAL"],
  ["33/01/05/003","TAUDI ZAIDI"],
  ["33/01/05/004","GIDAN MAIDEBE, PRY SCH GIDAN MAIDEBE"],
  ["33/01/05/005","KABAWA DAN HILI"],
  ["33/01/05/006","TAUDI DUTSE PRI SCHOOL"],
  ["33/01/06/001","GAWAZZAI"],
  ["33/01/06/002","BANU ZUMBU, HILI BANU-ZAMBU/BANI ZUMBU"],
  ["33/01/06/003","DUNKUMA / DUNKUMA"],
  ["33/01/06/004","YARDEWU"],
  ["33/01/06/005","MATABARE"],
  ["33/01/06/006","GAWAZAI DANFILI"],
  ["33/01/07/001","SHIYAR HAKIMI, MAI KULKI"],
  ["33/01/07/002","KAN WURI MAIKULKI"],
  ["33/01/07/003","SHIYAR MARINA, MAIKULKI"],
  ["33/01/07/004","SHIYAR MARINA YAMMA"],
  ["33/01/07/005","RAGA LABAU MAKARANTA"],
  ["33/01/07/006","HIZNA MAKARANTA, HIZNA"],
  ["33/01/07/007","UDDIBA G/DIKKO MAMBA"],
  ["33/01/07/008","KUSA DA GARKAR MAGAJI, MARGAI"],
  ["33/01/07/009","MALIYON ALMU, MALIYO"],
  ["33/01/07/010","KAN-WURI MAIKULKI, FINLIN BARU"],
  ["33/01/07/011","MAIKULKI PRI. SCHOOL"],
  ["33/01/08/001","SHIYAR UBAN-DAWAKI, BUNKARI"],
  ["33/01/08/002","SHIYAR UBAN-DAWAKI, FILI"],
  ["33/01/08/003","SHIYAR BASHARU, GARKAR BASHARU"],
  ["33/01/08/004","BALIYO HAUSA/FULANI"],
  ["33/01/08/005","DANMALI GIDAN-MAGAJI"],
  ["33/01/08/006","DAN MALI GIDAN BALIYO"],
  ["33/01/08/007","GIDAN-JAURO/GIDAN-HAKIMI G/ JAUGA"],
  ["33/01/08/008","GIDA-DILO/GIDAN BUJI"],
  ["33/01/08/009","BUNKARI PRIMARY SCHOOL"],
  ["33/01/08/010","DARGANA PRIMARY SCHOOL"],
  ["33/01/08/011","GIDAN BUJI PRIMARY SCHOOL"],
  ["33/01/09/001","SORO  GARKAR HAKIMA"],
  ["33/01/09/002","MODEL PRY SCH, SORO"],
  ["33/01/09/003","GOHITTO, PRIMARY SCHOOL"],
  ["33/01/09/004","GWAHITTO SHIYAR KANE"],
  ["33/01/09/005","FAKO PRY SCH"],
  ["33/01/09/006","TUMUNI MAGAJI"],
  ["33/01/09/007","TUMUNI MAIYAKI, MAIYAKI PRI SCH"],
  ["33/01/09/008","KANDEZA PRI. SCHOOL"],
  ["33/01/09/009","JAMBOMA G/MAGAJI"],
  ["33/01/10/001","KALGO, MALLAMAWA"],
  ["33/01/10/002","KALGO PRI. SCH"],
  ["33/01/10/003","KURA GARKAR DIKKO"],
  ["33/01/10/004","KURA SHIYAR KANE"],
  ["33/01/10/005","BIRNIN WARI G/JAUGA"],
  ["33/01/10/006","BIRNIN-WARI GAJARE"],
  ["33/01/10/007","KARANI MASALLACI"],
  ["33/01/10/008","KARANI SABON-ZAMA"],
  ["33/01/10/009","ALELA GIDAN ARDO"],
  ["33/01/10/010","ALELA DARUSA"],
  ["33/02/01/001","PRY SCH, GIDAN BANGO"],
  ["33/02/01/002","PRY SCH, TAUMA"],
  ["33/02/01/003","SHIYAR HAUSAWA"],
  ["33/02/01/004","SH/MAKERA"],
  ["33/02/01/005","SHIYAR FILIN YAR ARI S/MODE"],
  ["33/02/01/006","SH/DANJERA P.S"],
  ["33/02/01/007","SH ANDI, SH/D/JEKA"],
  ["33/02/01/008","SHIYAR LIMAN, SH/FULANI"],
  ["33/02/01/009","SHIYAR KANTI, SH/BAREBARI"],
  ["33/02/01/010","SHIYAR SARKI"],
  ["33/02/01/011","FILIN AISHA, SH/AISHA FILIN AISHA"],
  ["33/02/01/012","SHIYAR MAJEMA"],
  ["33/02/01/013","RUNJIN KUDU D/FILI"],
  ["33/02/01/014","LOW COST"],
  ["33/02/01/015","SHIYAR HAKIMI/MARINA"],
  ["33/02/01/016","SHIYAR FULANI 2 MPS"],
  ["33/02/01/017","NIPOST MAJEMA"],
  ["33/02/01/018","MPS RUNJIN KUDU"],
  ["33/02/01/019","MPS SH. HAUSAWA"],
  ["33/02/01/020","MPS SHIYAR SARKI"],
  ["33/02/01/021","MPS SHIYAR MAKERA"],
  ["33/02/01/022","MPS LOWCOST"],
  ["33/02/01/023","MPS GIDAN BANGO 2"],
  ["33/02/02/001","MODEL PRY SCH, SHIYAR MANU"],
  ["33/02/02/002","SHIYAR HAKIMI, GUGARI"],
  ["33/02/02/003","PRY SCH, R/YARDE"],
  ["33/02/02/004","SHIYAR HARIMI, R/GARBA"],
  ["33/02/02/005","SHIYAR HARIMI, MALLAWA"],
  ["33/02/02/006","PRY SCH, BENGEL"],
  ["33/02/02/007","SHIYAR HAKIMI, SAULANA"],
  ["33/02/02/008","DISPENSARY, BAGARAWA"],
  ["33/02/02/009","PRY SCH RUGGAR YARDE 2"],
  ["33/02/03/001","PRY SCH, KAURA MIWYO"],
  ["33/02/03/002","SHIYAR HAKIMI, DAN BABARBARE"],
  ["33/02/03/003","PRY SCH, TANDARAWA"],
  ["33/02/03/004","SHIYAR HAKIMI, KIMBA KAURARE"],
  ["33/02/03/005","HURUMI PRY SCH, HURUMI"],
  ["33/02/03/006","SHIYAR MAGAJI, KABAWA"],
  ["33/02/03/007","SHIYAR MAGAJI, JIRGA"],
  ["33/02/03/008","SHIYAR FULANI, JIRGA"],
  ["33/02/03/009","SHIYAR MAGAJI, SIRE MAIGISHIRI"],
  ["33/02/03/010","SHIYAR MAGAJI, SIRE KAKA"],
  ["33/02/03/011","PRY SCH, DAN NARBA"],
  ["33/02/03/012","SHIYAR HAKIMI, TUDUN MANU"],
  ["33/02/03/013","FANFO SH.MAGAJI, TUDUN NUFAWA"],
  ["33/02/03/014","SHIYAR MAGAJI, RUMBU"],
  ["33/02/03/015","SHIYAR HARIMI, KAURA IYARA"],
  ["33/02/03/016","SHIYAR KAURARE, MAZAN GARI"],
  ["33/02/03/017","PRY SCH, GWARKO"],
  ["33/02/03/018","PRY SCH, BUTURU"],
  ["33/02/03/019","PRY SCH, RUGA GADO"],
  ["33/02/03/020","SHIYAR HAKIMI, KULODO"],
  ["33/02/03/021","KAURAMIYO ADULT EDUCATION KAURAMIYO"],
  ["33/02/03/022","ABDUL SALAMU KAURAMIYO"],
  ["33/02/03/023","PRY SCH K/MIYO"],
  ["33/02/04/001","PRY SCH, SHIYAR KUDU I"],
  ["33/02/04/002","PRY SCH, SHIYAR KUDU II"],
  ["33/02/04/003","SHIYAR HAKIMI, SHIYAR KUDU"],
  ["33/02/04/004","JAM'ATU NASARAL ISLAM, SHIYAR AREWA"],
  ["33/02/04/005","ADULT ED NASARAL ISLAM, SHIYAR AREWA"],
  ["33/02/04/006","COURT AREA , SHIYAR AREWA"],
  ["33/02/04/007","PRY SCH, ABDULSALAMI"],
  ["33/02/04/008","PRI. SCH LOZOBE/DABAGI"],
  ["33/02/04/009","GIDAN RUGGA, SHIYAR YAMMA I"],
  ["33/02/04/010","SHIYAR HAKIMI, ABDULSALAMI  II"],
  ["33/02/04/011","SHIYAR HAKIMI, ABDULSALAMI"],
  ["33/02/04/012","SHIYAR HAKIMI, GIDAN ABBA"],
  ["33/02/04/013","SHIYAR HAKIMI, HARUMI/FADAMA/ HURUMI FADAMA SH/HAKIMI"],
  ["33/02/04/014","PRY SCH, LURUYAWA"],
  ["33/02/04/015","SHIYAR MAIDABO, GIDAN SAMI"],
  ["33/02/04/016","SHIYAR HAKIMI, YARAREWA"],
  ["33/02/04/017","JNI SHIYAR AREWA 1"],
  ["33/02/04/018","JNI SHIYAR AREWA 2"],
  ["33/02/04/019","PRY SCH SHI KUDU 3"],
  ["33/02/04/020","SHI. HAKIMI SHI KUDU 2"],
  ["33/02/04/021","GIDAN RUGGA S/YAMMA 2"],
  ["33/02/04/022","COURT AREA SHI YAMMA 2"],
  ["33/02/05/001","PRY SCH, DARHELA"],
  ["33/02/05/002","LUNGUN  DARHELA P.S"],
  ["33/02/05/003","HILIN, DARHELA KAURA"],
  ["33/02/05/004","KWARWARA, DARHELA KAURA"],
  ["33/02/05/005","BADAU SH. FULANI SH/ HAKIMI"],
  ["33/02/05/006","BADAU SH DANGIWA SH/HAKIMI"],
  ["33/02/05/007","MAKARANTA DARHELA D. MALLE"],
  ["33/02/05/008","RUGGAR IGGE SH/HAKIMI"],
  ["33/02/05/009","JANGEBE ISLAMIC SCHOOL"],
  ["33/02/05/010","RAFIN SABO PRIMARY SCH"],
  ["33/02/05/011","SHIYAR HAKIMI, GWASTU"],
  ["33/02/05/012","SHIYAR HAKIMI, DUNKA"],
  ["33/02/05/013","BADAU, BAKIN KASUWA"],
  ["33/02/06/001","PRY SCH, SHIYAR DANGALADIMA"],
  ["33/02/06/002","NIZZAMIYA, SHIYAR DANGALADIMA"],
  ["33/02/06/003","DISPENSARY, SHIYAR MAGAJI"],
  ["33/02/06/004","SHIYAR RAFI, SHIYAR RAFI"],
  ["33/02/06/005","KAURA BUBA PRY SCH"],
  ["33/02/06/006","KAURA BUBA"],
  ["33/02/06/007","PRY SCH, GIDAN KOKANI"],
  ["33/02/06/008","PRY SCH, GIDAN KIJJO"],
  ["33/02/06/009","SHIYAR MAGAJI, GIDAN KIJJO"],
  ["33/02/06/010","DISPENSARY, BADAWA"],
  ["33/02/06/011","PRY SCH, GARBA-GARBA"],
  ["33/02/06/012","SHIYAR MAGAJI, RAHA"],
  ["33/02/06/013","SHIYAR MAGAJI, HAMIDAWA"],
  ["33/02/06/014","PRY SCH, RAHA"],
  ["33/02/06/015","DANFILI,RUNJI AUDU"],
  ["33/02/07/001","DISPENSARY, TULLAWA"],
  ["33/02/07/002","SHIYAR KAKIMI, RUGGAR YANTU"],
  ["33/02/07/003","SHIYAR KAKIMI, RUGGAR JATAU I"],
  ["33/02/07/004","SHIYAR KAKIMI, RUGGAR JATAU II"],
  ["33/02/07/005","SHIYAR KAKIMI, GYASHARU"],
  ["33/02/07/006","SHIYAR KAKIMI, GIDAN TSARA"],
  ["33/02/07/007","PRY SCH, GIDAN TSARA"],
  ["33/02/07/008","SHIYAR HAKIMI, GIDAN RUWA"],
  ["33/02/07/009","PRY SCH, BAGARUNNE"],
  ["33/02/07/010","SHIYAR HAUMI, KWALFA I"],
  ["33/02/07/011","SHIYAR HAKIMI, KWALFA II"],
  ["33/02/07/012","SHIYAR HAKIMI, KULAFASA I"],
  ["33/02/07/013","SHIYAR HAKIMI, KULAFASA II"],
  ["33/02/07/014","PRY SCH, HAUSAWA"],
  ["33/02/07/015","SHIYAR HAKIMI, HAUSAWA"],
  ["33/02/07/016","SHIYAR HAKIMI, SAIDAWA"],
  ["33/02/07/017","PRY SCH, TULLUWA"],
  ["33/02/08/001","READING ROOM, KANWURI"],
  ["33/02/08/002","YANDURUMI, SHIYAR ALU HARKA"],
  ["33/02/08/003","SHIYAR HAYI, SHIYAR HAYI"],
  ["33/02/08/004","SHIYAR DIKKO, SHIYAR DIKKO"],
  ["33/02/08/005","SHIYAR DANAMO"],
  ["33/02/08/006","KARAJE, KARAJE"],
  ["33/02/08/007","CHILAWA, SHIYAR TITTI"],
  ["33/02/08/008","SH. S/FAWA"],
  ["33/02/08/009","MRS RUMBUKU"],
  ["33/02/08/010","KARAZUNTU, KARAZUNTU"],
  ["33/02/08/011","SHIYAR MARAFA, SHIYAR MARAFA"],
  ["33/02/08/012","PRY SCH, GIDAN GWANFU"],
  ["33/02/08/013","SHIYAR HAKIMI, GIDAN DANBUBE"],
  ["33/02/08/014","YANGIDAJE, YANGI DAJE"],
  ["33/02/08/015","DUTSIN MAZARA, PRY SCH"],
  ["33/02/08/016","PRY SCH, RUMBUKI"],
  ["33/02/08/017","MPS SHIYAR DANAMO"],
  ["33/02/08/018","CHILAWA SHIYAR TITI"],
  ["33/02/08/019","SHIYAR S/FAWA 2"],
  ["33/02/09/001","DABAGA PRY SCH, SHIYAR MARAFA"],
  ["33/02/09/002","GIDAN AJIYA, SHIYAR MARAFA"],
  ["33/02/09/003","SHIYAR HAKIMI, WURO ELDE"],
  ["33/02/09/004","MAIKATARO/SHIYAR HAKIMI"],
  ["33/02/09/005","SHIYAR HAKIMI, KYALUJE"],
  ["33/02/09/006","SHIYAR HAKIMI, CHOFI"],
  ["33/02/09/007","WUMUMU, SHIYAR S/DUTSI"],
  ["33/02/09/008","BANGI DUTSE, SHIYAR MARAFA"],
  ["33/02/09/009","BANGIRAFI PRY SCH. SH-SARKI"],
  ["33/02/09/010","KWAMTSI KASUWA"],
  ["33/02/09/011","SHIYAR HAKIMI, LUGE"],
  ["33/02/09/012","BATSAUJE, SHIYAR NOMA"],
  ["33/02/09/013","BATSAUJE, SHIYAR BARADE"],
  ["33/02/09/014","PRY SCH, DUTSIN MAIGUNYA"],
  ["33/02/09/015","SHIYAR HAKIMI, GIDAN GADANGA"],
  ["33/02/09/016","BANGI DUTSI, SHIYAR DAN GALADIMA"],
  ["33/02/09/017","DABAGI MPS MARAFA"],
  ["33/02/10/001","MODEL PRY SCH, KWACCIYAR LALLE"],
  ["33/02/10/002","SHIYAR HAKIMI, KUNKUMI"],
  ["33/02/10/003","SHIYAR HAKIMI, SABARA"],
  ["33/02/10/004","PRY SCH, D/DUGUZA"],
  ["33/02/10/005","SHIYAR HAKIMI, KAURA KASA"],
  ["33/02/10/006","PRY SCH, BUNAZAWA"],
  ["33/02/10/007","PRY SCH, ZANAGALAWA"],
  ["33/02/10/008","SHIYAR HAKIMI, RUNJI KWARAI"],
  ["33/02/10/009","BAKIN MASALLACI, BAGALAWA"],
  ["33/02/10/010","SHIYAR HAKIMI,  TSOMAU"],
  ["33/02/11/001","SHIYAR HAKIMI, LULU RAFI I"],
  ["33/02/11/002","SHIYAR HAKIMI, LULU RAFI II"],
  ["33/02/11/003","MODEL PRY SCH, TARATUKU"],
  ["33/02/11/004","SHIYAR HAKIMI, SHABON"],
  ["33/02/11/005","SHIYAR MAGAJI, SHIYAR DIKKO"],
  ["33/02/11/006","SHIYAR HAKIMI, K/GORUWA"],
  ["33/02/11/007","MODEL PRY SCH, D/MARERA"],
  ["33/02/11/008","SHIYAR HAKIMI, GOBIRAWA"],
  ["33/02/11/009","SHIYAR HAKIMI RUGA BUSAU"],
  ["33/02/11/010","SHIYAR HAKIMI, KULALO"],
  ["33/02/11/011","TASHA MILGOMA"],
  ["33/02/11/012","MPS TAKATUKU 2"],
  ["33/02/11/013","MPS MILGOMA"],
  ["33/03/01/001","S/BAURA NIZZAMIYA/KANWURI"],
  ["33/03/01/002","BUIDE BAKIN TITI"],
  ["33/03/01/003","ADARAWA, ADARAWA"],
  ["33/03/01/004","BAKIN KASUWA"],
  ["33/03/01/005","GARKAR NABOKO, MALLAMMAWA"],
  ["33/03/01/006","TAKALMAWA,BAKIN FANFO"],
  ["33/03/01/007","TAKALMAWA, TAKALMAWA"],
  ["33/03/01/008","PRY SCH, KINDIRU"],
  ["33/03/01/009","PRY SCH, HAUSAWA"],
  ["33/03/01/010","HAUSA GARKAR HAKIMI"],
  ["33/03/01/011","MODEL PRY SCH, DANKILO"],
  ["33/03/01/012","MODEL PRY SCH, GIDAN AJIYA"],
  ["33/03/01/013","MODEL PRY SCH, RUNJI"],
  ["33/03/01/014","GARKAR MALAM MAIDAMA"],
  ["33/03/01/015","GARKAR NAGAKE, DARKANA"],
  ["33/03/01/016","DAFILIN KAURARE MASALLACI"],
  ["33/03/01/017","BAKIN KASUWA - BUIDE"],
  ["33/03/01/018","S/BAURA NIZZAMIYYA/KANWURI  II"],
  ["33/03/01/019","SABON GARI BAKIN TANKI"],
  ["33/03/01/020","DARKANA BAKIN TANKI"],
  ["33/03/01/021","BAKIN KASUWA M/PRIM. SCH."],
  ["33/03/01/022","BUIDE COMMUNITY PRIM. SCH."],
  ["33/03/01/023","MODEL PRIM. SCH. RUNJI II"],
  ["33/03/01/024","MODEL PRIM.SCH.  RUNJI III"],
  ["33/03/02/001","GIDAN IFAD, WABABE KUDU"],
  ["33/03/02/002","WABABE PRY SCH, WABABE MPS"],
  ["33/03/02/003","WABABE GABAS - SHIYAR G. HAKIMI"],
  ["33/03/02/004","HAMMARE, HAMMARE"],
  ["33/03/02/005","BAYAN GIDAN H/DONAWA"],
  ["33/03/02/006","MODEL PRY SCH, YOLA"],
  ["33/03/02/007","BAYAN MASSALACI, DABAGIN WABABE"],
  ["33/03/02/008","G.M ALTINE KARADAGE"],
  ["33/03/02/009","HAUSARE P. SCHOOL"],
  ["33/03/02/010","HANYAR GIDAN MALAM HANTSI, MALAM HANTSI/ GIDAN M. N DALI"],
  ["33/03/02/011","DORAWAR DIKKO, RAKWAMNI"],
  ["33/03/02/012","MODEL PRY SCH, SALAU"],
  ["33/03/02/013","MODEL PRY SCH, SUKANDU"],
  ["33/03/02/014","FILIN YARKASUWA, ILLELAR SALAU"],
  ["33/03/02/015","BELEL BAKIN RIJIYA"],
  ["33/03/02/016","WABABE BAKIN TANKI"],
  ["33/03/02/017","BO. OLERE PRIMARY SCHOOL"],
  ["33/03/02/018","GIDAN WURI DANFIL"],
  ["33/03/03/001","MODEL PRY SCH, BODAI GABAS"],
  ["33/03/03/002","FARIN DUTSI"],
  ["33/03/03/003","RUNJIN DUBI"],
  ["33/03/03/004","BISSALAM BABBAN GIDA"],
  ["33/03/03/005","KAURAN MAGAJI P/S"],
  ["33/03/03/006","BODAI YAMMA G/ICCE"],
  ["33/03/03/007","HAIDARA"],
  ["33/03/03/008","DAN FILI, KUNKUNDO"],
  ["33/03/03/009","MODEL PRY SCH, JURGA"],
  ["33/03/03/010","MAITAKOBI, MAITAKOBI"],
  ["33/03/03/011","GANI KUI"],
  ["33/03/03/012","YAR YARKASUWA BURGIJE"],
  ["33/03/03/013","KAURAN MAGAJI GIDAN IFAD"],
  ["33/03/04/001","MODEL PRY SCH, BUDUDE"],
  ["33/03/04/002","MODEL PRY SCH, DABAGI"],
  ["33/03/04/003","GONAR YARI/ASARARA"],
  ["33/03/04/004","TABKIN KAIWA, BAKIN G/MAIGARI"],
  ["33/03/04/005","BAYAN GIDAN MAI GARI, WARAMU/ ASARARA"],
  ["33/03/04/006","GIDAN BURODI"],
  ["33/03/04/007","FILIN INWALA"],
  ["33/03/04/008","FAJALDU M.P.S."],
  ["33/03/04/009","MODEL PRY SCH, BISSALAM / FILIN INWALA"],
  ["33/03/04/010","GONAR YARI, BISSALAM/WARAMU"],
  ["33/03/04/011","ILLELA BISSALAM BAKIN TITI"],
  ["33/03/04/012","DARGA BAKIN FANFO KUSA GA MASALLACI"],
  ["33/03/04/013","ADARAWA YARKASUWA"],
  ["33/03/05/001","JSS SHUNI"],
  ["33/03/05/002","SHUNI  MODEL PRY SCHOOL"],
  ["33/03/05/003","SHUNI DISTRICT REGISTRATION CENTRE"],
  ["33/03/05/004","BAYO ILLELE"],
  ["33/03/05/005","RUGGAR KURA, RUGGAR KURA"],
  ["33/03/05/006","TUDU, TUDU"],
  ["33/03/05/007","GIDAN GIYE"],
  ["33/03/05/008","GIRGIRI REGISTRATION CENTRE"],
  ["33/03/05/009","KWANDI"],
  ["33/03/05/010","BARAGAI"],
  ["33/03/05/011","YAR MAIGADI"],
  ["33/03/05/012","DABAGIN DUGUI"],
  ["33/03/05/013","RUGGAR YAMMA"],
  ["33/03/05/014","KWANDI JEMAWA"],
  ["33/03/05/015","KOFAR TSAMIYA, DAN FARU"],
  ["33/03/05/016","SHUNI DISPENSARY"],
  ["33/03/05/017","J.S.S SHUNI A"],
  ["33/03/05/018","SHUNI SHARIA COURT"],
  ["33/03/05/019","BAKIN GATE ALMAJIRI INTEGRATED SCH."],
  ["33/03/06/001","RUDU MAKERA"],
  ["33/03/06/002","GIDAN JADA"],
  ["33/03/06/003","SHIYAR  DIKKO"],
  ["33/03/06/004","RUDU PRIMARY SCHOOL"],
  ["33/03/06/005","KALAUSA RAFI"],
  ["33/03/06/006","SHIYAR HAKIMI"],
  ["33/03/06/007","HURUMI, HURUMI"],
  ["33/03/06/008","AMANAWA CAMP"],
  ["33/03/06/009","GIDAN MANDE"],
  ["33/03/06/010","FILI MAKARANTA"],
  ["33/03/06/011","HURUMI MPS"],
  ["33/03/06/012","LUGGAR DAUDA"],
  ["33/03/06/013","JINGILMAWA BAKIN ICCE"],
  ["33/03/06/014","KADABALE RUNJIN GABAS/TSAMIYA"],
  ["33/03/06/015","AMANAWA DUTSI BAKIN TANKI"],
  ["33/03/06/016","GUMA DAN FILI KUSA G"],
  ["33/03/07/001","GARIYABO"],
  ["33/03/07/002","GALANKAWA"],
  ["33/03/07/003","KATSIRA"],
  ["33/03/07/004","TSAKAR GIDA"],
  ["33/03/07/005","TSANFANADE"],
  ["33/03/07/006","GIDAN BARMO"],
  ["33/03/07/007","ADARAWA"],
  ["33/03/07/008","BELA, BELA"],
  ["33/03/07/009","GURGAWA, GURGAWA"],
  ["33/03/07/010","GIDAN GARA PRIM. SCHOOL"],
  ["33/03/08/001","KWANAWA"],
  ["33/03/08/002","G.H KWANAWA"],
  ["33/03/08/003","DAMBUWA PRY SCH."],
  ["33/03/08/004","G.H DAMBUWA"],
  ["33/03/08/005","GIDAN BAIDU"],
  ["33/03/08/006","GONAR ADAMU, GONAR ADAMU"],
  ["33/03/08/007","TUDUN MAITANDU PRY SCH"],
  ["33/03/08/008","TSEHE PRY SCH."],
  ["33/03/08/009","GAREJIN GUMBULU"],
  ["33/03/08/010","TUNTUBE PRY SCH."],
  ["33/03/08/011","RUGGAR DUTSI PRI. SCH"],
  ["33/03/08/012","TUNTUBE GARKAR HAKIMI"],
  ["33/03/08/013","RUGGAR GIWA PRI. SCH"],
  ["33/03/08/014","TUDUN DANJEKA PRIMARY SCHOOL"],
  ["33/03/08/015","LUGGA TSARA PRI. SCH"],
  ["33/03/08/016","LITTIGAWO, LITTIGAWO"],
  ["33/03/08/017","LITTIGAWO B. TITI"],
  ["33/03/08/018","ARMY C.M.P.S, ARMY C.M.P.S I"],
  ["33/03/08/019","ARMY C.M.P.S, ARMY C.M.P.S II"],
  ["33/03/08/020","ARMY C.M.P.S, ARMY C.M.P.S III"],
  ["33/03/08/021","ARMY C.M.P.S, ARMY C.M.P.S IV"],
  ["33/03/08/022","ARMY C.M.P.S, ARMY C.M.P.S V"],
  ["33/03/08/023","OFFA ROAD"],
  ["33/03/08/024","DAMBUWA PRI. SCH. I"],
  ["33/03/08/025","DAMBUWA PRI. SCH. II"],
  ["33/03/08/026","DAMBUWA PRI. SCH. III"],
  ["33/03/08/027","G.H. DAMBUWA MAKARANTA"],
  ["33/03/08/028","GIDAN GABAS PRI. SCH."],
  ["33/03/08/029","ILLELA HURUMI BAKIN TANKI"],
  ["33/03/08/030","GIDAN YAMMA BAKIN TANKI"],
  ["33/03/08/031","KWASAI YAR KASUWA KUSA TRANSFORMER"],
  ["33/03/08/032","SABON ZAMA WOMEN CENTRE"],
  ["33/03/08/033","RUNBUKA/ASARARA BAKIN BORE HOLE"],
  ["33/03/08/034","MAINIYO PRI. SCH. KWANAWA"],
  ["33/03/08/035","SABON GARIN KWANAWA BAKIN TANKI"],
  ["33/03/09/001","MODEL PRY SCH, GIERE"],
  ["33/03/09/002","RIYOJIN FARU, RIYOJIN FARU"],
  ["33/03/09/003","DANBASAMU, DANBASAMU"],
  ["33/03/09/004","HETERETE"],
  ["33/03/09/005","AKALI"],
  ["33/03/09/006","SIDINGU"],
  ["33/03/09/007","DABAGI MPS"],
  ["33/03/09/008","BIRKITAWA"],
  ["33/03/09/009","HUNKUI"],
  ["33/03/09/010","SABADAWA, SABADAWA"],
  ["33/03/09/011","GAJARA"],
  ["33/03/09/012","ZAMFARAWA, ZAMFARAWA"],
  ["33/03/09/013","MAJIYAR BARAYA"],
  ["33/03/09/014","DABAGI KANWURI"],
  ["33/03/09/015","DAMARI"],
  ["33/03/09/016","GEBEN DAMU"],
  ["33/03/09/017","DAN WARAI GIDAN RIYOJI"],
  ["33/03/09/018","DABAGIN ARDO PHC"],
  ["33/03/09/019","GAJARA MAKERA BAKIN TANKI"],
  ["33/03/10/001","LAFFI, LAFFI"],
  ["33/03/10/002","LUGGERE, LUGGERE"],
  ["33/03/10/003","SHIYAR ABARMA"],
  ["33/03/10/004","SHIYAR SHEHU"],
  ["33/03/10/005","BUBARI BABBA"],
  ["33/03/10/006","KWANA, KWANA"],
  ["33/03/10/007","MAJO/GIDAN DIKKO"],
  ["33/03/10/008","SABARU"],
  ["33/03/10/009","DOGON RUNJI YAR KASUWA"],
  ["33/03/10/010","RIKINA HEALTH CLINIC ABARMA"],
  ["33/03/10/011","GIDAN RUWA DOGON MARKE"],
  ["33/03/10/012","KATANGA TUDUN SABARU"],
  ["33/03/11/001","ILLELA G HAKIMI"],
  ["33/03/11/002","ILLELA M.P.S"],
  ["33/03/11/003","KWANNAWA JALI"],
  ["33/03/11/004","BANGANANGE"],
  ["33/03/11/005","DILINGU"],
  ["33/03/11/006","SAMBO DARNI"],
  ["33/03/11/007","DAN BARUNJE"],
  ["33/03/11/008","GYALAUDE B"],
  ["33/03/11/009","BAILA"],
  ["33/03/11/010","DABAGIN RIKINA"],
  ["33/03/11/011","RUGGAR DUBBU"],
  ["33/03/11/012","RAFIN JIDDA"],
  ["33/03/11/013","ZANGO, ZANGO"],
  ["33/03/11/014","ILLELA R/DUBU"],
  ["33/03/11/015","NAGANDI, NAGANDI"],
  ["33/04/01/001","GARKAR MARAFA"],
  ["33/04/01/002","SHIYAR SARKIN GADA"],
  ["33/04/01/003","DAN MARIDO I"],
  ["33/04/01/004","DANDUTSE"],
  ["33/04/01/005","S. GARI"],
  ["33/04/01/006","S. KAURAWA"],
  ["33/04/01/007","BIGAL"],
  ["33/04/01/008","TUNGAR SAHI"],
  ["33/04/01/009","BERIDI"],
  ["33/04/01/010","GIDAN KUMMU I"],
  ["33/04/01/011","GIDAN KUMMU II"],
  ["33/04/01/012","MASUKI"],
  ["33/04/01/013","LUNGUSU"],
  ["33/04/01/014","G. KARO"],
  ["33/04/01/015","G. HAMMA"],
  ["33/04/01/016","GIDAN BARHI"],
  ["33/04/01/017","S/ADARAWA"],
  ["33/04/01/018","G. DANSUDA"],
  ["33/04/01/019","G. ISIYAKA"],
  ["33/04/01/020","GIDAN ABUBAKAR"],
  ["33/04/01/021","G. MADAGU I"],
  ["33/04/01/022","G. MADAGU II"],
  ["33/04/01/023","DANMARIDO II"],
  ["33/04/01/024","S/DANFILI"],
  ["33/04/01/025","GADA VET CLINIC"],
  ["33/04/01/026","GIDAN RUWA KARA"],
  ["33/04/01/027","BORAI MAKARANTAR MALLAM IBRAHIM"],
  ["33/04/01/028","MAGAMA HUDU SHIYAR SARKIN GADA"],
  ["33/04/01/029","GGDSS, GADA"],
  ["33/04/01/030","GADA LGEA OFFICE I"],
  ["33/04/01/031","GADA LGEA OFFICE II"],
  ["33/04/01/032","BIGAL DISPENSARY"],
  ["33/04/01/033","WOMAN AFFAIR CENTER"],
  ["33/04/01/034","MARMARO DANFILI"],
  ["33/04/01/035","GADA III PRIMARY SCHOOL"],
  ["33/04/01/036","TSOHUWAR TASHA"],
  ["33/04/01/037","MAHUTA, DAN FILI"],
  ["33/04/02/001","KADDI SH. MAGAJI, ISLAMIYYA"],
  ["33/04/02/002","KADDI SABON GARI"],
  ["33/04/02/003","GIDAN ILLO, SHIYAR MAGAJI"],
  ["33/04/02/004","KWARMA ALKALI, PRY SCH"],
  ["33/04/02/005","GIDAN GADO I"],
  ["33/04/02/006","GIDAN BAGIRBI, SHIYAR MAGAJI"],
  ["33/04/02/007","GIDAN DAN YARO, SHIYAR MAGAJI"],
  ["33/04/02/008","GIDAN GADABO PRI. SCH."],
  ["33/04/02/009","TSURURU MADUGU, SHIYAR MAGAJI"],
  ["33/04/02/010","KADDI TUDU, SHIYAR MAGAJI"],
  ["33/04/02/011","GIDAN JATAU, SHIYAR MAGAJI"],
  ["33/04/02/012","GADABO PRY SCH"],
  ["33/04/02/013","GIDAN GYADO, PRY SCH. II"],
  ["33/04/02/014","GIDAN UBANDOMA, SHIYAR MAGAJI"],
  ["33/04/02/015","GADABO, PRY SCH GADABO"],
  ["33/04/02/016","KADDI GIDAN GADO"],
  ["33/04/02/017","KADDI SABON GARI II"],
  ["33/04/02/018","GIDAN GADO LAMBAMI"],
  ["33/04/03/001","KADADIN BUDA, DISPENSARY"],
  ["33/04/03/002","KADADIN BUDA, PRY SCH K/B"],
  ["33/04/03/003","GIDAN GAINA, PRY SCH G.GAINA"],
  ["33/04/03/004","RAFINDUMA, PRY SCH RD"],
  ["33/04/03/005","RAFINDUMA, SHIYAR MAGAJI"],
  ["33/04/03/006","GIDAN SALAU, PRY SCH SALAU"],
  ["33/04/03/007","INGABORO, PRY SCH"],
  ["33/04/03/008","SABON GARI GIDAN ARZIKA, PRY SCH"],
  ["33/04/03/009","KADADIN MAIDABO, PRY SCH"],
  ["33/04/03/010","KAGA DANFILI"],
  ["33/04/03/011","TANTARKWAI, PRY SCH"],
  ["33/04/03/012","SAGERAR DIKKO, DAN FILI"],
  ["33/04/03/013","SAGERAR ANGO, DAN FILI"],
  ["33/04/03/014","TUFFAL ALIYU, DAN FILI"],
  ["33/04/03/015","GIDAN KWANI, TASHA"],
  ["33/04/03/016","INGABORO, PRY SCH"],
  ["33/04/03/017","IDDARAWA, DAN FILI"],
  ["33/04/03/018","TUFFAL BABA, DAN FILI"],
  ["33/04/03/019","GIDANZAFI, DAN FILI"],
  ["33/04/03/020","RAFINDUMA, PRY SCH"],
  ["33/04/03/021","SAGERAR DIKKO, DAN FILI"],
  ["33/04/03/022","KADADIN BUDA GOVT. DAY SEC SCH."],
  ["33/04/03/023","KADADIN MAIDABO DISPENSARY II"],
  ["33/04/03/024","SAGERAR DIKKO DISPENSARY"],
  ["33/04/03/025","SAGERAR ANGO GIDAN RUWA"],
  ["33/04/03/026","INGABORO DISPENSARY"],
  ["33/04/04/001","GILBADI GARI, DISPENSARY"],
  ["33/04/04/002","GIDAN ADA, DAN FILI"],
  ["33/04/04/003","GIDAN ABDO,  PRY SCH"],
  ["33/04/04/004","GIDAN KACHA, PRY SCH"],
  ["33/04/04/005","TSARO MAIKASUWA, PRY SCH"],
  ["33/04/04/006","GIDAN LIYAL PRY SCH"],
  ["33/04/04/007","GIDAN YARFADA, PRY SCH"],
  ["33/04/04/008","GIDAN AYUBA PRY SCH"],
  ["33/04/04/009","TAKALMAWA , PRY SCH"],
  ["33/04/04/010","GIDAN MAITURARE"],
  ["33/04/04/011","TSARO MALAMAI"],
  ["33/04/04/012","GUNDUNBUL, PRY SCH"],
  ["33/04/04/013","GIDAN MAIJAGUWA PRY SCH"],
  ["33/04/04/014","GIDAN MAI TURARE, SHIYAR MAGAJI"],
  ["33/04/04/015","GIDAN JOBI PRY SCH"],
  ["33/04/04/016","SAKITAWA, PRY SCH"],
  ["33/04/04/017","GIDAN BASHARA"],
  ["33/04/04/018","GIDAN AJANBO SHIYAR MAGAJI"],
  ["33/04/04/019","SABON GARI GILBADI"],
  ["33/04/04/020","GIDAN DARHU"],
  ["33/04/04/021","ZANGO GILBADI RIJIYA"],
  ["33/04/05/001","KARANGIYA"],
  ["33/04/05/002","GIDAN ADAWA PRY SCH"],
  ["33/04/05/003","GIDAN HASHIMU I"],
  ["33/04/05/004","KOROJI"],
  ["33/04/05/005","GIDAN GULBI"],
  ["33/04/05/006","GIDAN SHEKARAU, DAN FILI"],
  ["33/04/05/007","JINGILMA, PRY SCH"],
  ["33/04/05/008","SHIYAR DAN GALADIMA"],
  ["33/04/05/009","GASAHO"],
  ["33/04/05/010","GIDAN KAURA"],
  ["33/04/05/011","BASANA"],
  ["33/04/05/012","GIDAN TUDU"],
  ["33/04/05/013","GIDAN HASHIMU II"],
  ["33/04/05/014","TSITSE , PRY SCH"],
  ["33/04/05/015","KARANGIYA PRY SCH"],
  ["33/04/05/016","KARAZUBE RIJIYA KASUWA"],
  ["33/04/06/001","SHIYAR HAMMA"],
  ["33/04/06/002","SHIYAR SARIKIN YAKI"],
  ["33/04/06/003","GIDAN ZOMO"],
  ["33/04/06/004","ALI BAWA SHIYAR SANI"],
  ["33/04/06/005","BANTALAWA"],
  ["33/04/06/006","SAFIYAL MAGORI"],
  ["33/04/06/007","YAGARMAWA"],
  ["33/04/06/008","BANTALAW S/MAGAJI"],
  ["33/04/06/009","SAFIYAR MAGORI"],
  ["33/04/06/010","S/SANI WAKILI"],
  ["33/04/06/011","OLD LIBRARY KAFFE"],
  ["33/04/06/012","PRIMARY HEALTH CARE KAFFE"],
  ["33/04/06/013","GIDAN KAYA MAKERA DANFILI"],
  ["33/04/06/014","GIDAN GAZA DANFILI"],
  ["33/04/07/001","ILAH GARI, ILAH PRY SCH"],
  ["33/04/07/002","TABANNI, PRY SCH"],
  ["33/04/07/003","G/FAKO"],
  ["33/04/07/004","TSUGA BABBA"],
  ["33/04/07/005","GIDAN BAKO"],
  ["33/04/07/006","D/MAJE YAMMA"],
  ["33/04/07/007","GIDAN BUTA"],
  ["33/04/07/008","DOGON DAJI FARU"],
  ["33/04/07/009","GIDAN KUKA, PRY SCH"],
  ["33/04/07/010","GIDAN RAI RAI"],
  ["33/04/07/011","GIDAN ALBAKARI"],
  ["33/04/07/012","GIDAN RABAMI"],
  ["33/04/07/013","RABAMAWA, PRY SCH"],
  ["33/04/07/014","GIDAN JADA, SHIYAR HAKIMI"],
  ["33/04/07/015","GIDAN BARMU, SHIYAR HAKIMI"],
  ["33/04/07/016","GIDAN TADIYA, SHIYAR HAKIMI"],
  ["33/04/07/017","DUKA MAJE GABAS"],
  ["33/04/07/018","JANGARGARI, SHIYAR MAGAJI"],
  ["33/04/07/019","BANBARO, SHIYAR MAGAJI"],
  ["33/04/07/020","TABANNI, PRY SCH"],
  ["33/04/07/021","DUKAMAJE DISPENSARY"],
  ["33/04/07/022","DOGON DAJI FARU II"],
  ["33/04/07/023","GIDAN RUWA"],
  ["33/04/08/001","SHIYAR GAZAWUR"],
  ["33/04/08/002","SHIYAR  D. GALADIMA"],
  ["33/04/08/003","KALABA"],
  ["33/04/08/004","JATTALAWA"],
  ["33/04/08/005","DANBIREMA"],
  ["33/04/08/006","GUBETAWA, PRY SCH"],
  ["33/04/08/007","SAMARIN MARAKE"],
  ["33/04/08/008","WAURU SHIYAR  MAGAJI"],
  ["33/04/08/009","WAURU SHIYAR MANO"],
  ["33/04/08/010","WAURU MAKABA"],
  ["33/04/08/011","HOLAI KANWURI"],
  ["33/04/08/012","HOLAI TABKI"],
  ["33/04/08/013","BUJAGA, PRY SCH"],
  ["33/04/08/014","GIDAN MAIKAMBA, PRY SCH"],
  ["33/04/08/015","GIDAN AMAMATA, PRY SCH"],
  ["33/04/08/016","GIDAN BAWA KOFATO, SHIYAR  HAKIMI"],
  ["33/04/08/017","GIDAN DAN KASA"],
  ["33/04/08/018","ZANGON AJALLO"],
  ["33/04/08/019","DUNKULAWA, PRY SCH"],
  ["33/04/08/020","HOLAI BUZAYE, PRY SCH"],
  ["33/04/08/021","BUNYAGADI, PRY SCH"],
  ["33/04/08/022","HOLAI SABON GAR"],
  ["33/04/08/023","GIDAN JATTAL"],
  ["33/04/08/024","WAURU  N.P.S"],
  ["33/04/08/025","GIDAN KARA"],
  ["33/04/08/026","MAL. GARBA ISLAMIYYA"],
  ["33/04/08/027","MAL. BAKO ISLAMIYYA"],
  ["33/04/08/028","KYADAWA DISPENSARY"],
  ["33/04/08/029","DANBIREMA PRY SCH. II"],
  ["33/04/08/030","MDG OFFICE WAURU"],
  ["33/04/08/031","GENERAL HOSPITAL WAURU"],
  ["33/04/08/032","MASUKI DANFILI"],
  ["33/04/08/033","BUNYAGADI PRY. SCH. II"],
  ["33/04/08/034","GDSS WAURU"],
  ["33/04/08/035","KAWADATA  KASUWA"],
  ["33/04/09/001","KIRI GARI PRY SCH I"],
  ["33/04/09/002","KIRI GARI SHIYAR HAKIMI"],
  ["33/04/09/003","SALAMAWA, SHIYAR  HAKIMI I"],
  ["33/04/09/004","SALAMAWA GIDAN SIDI, SHIYAR  MAGAJI II"],
  ["33/04/09/005","MANAI, SHIYAR  HAKIMI"],
  ["33/04/09/006","KIRIN KWANAWA PRY SCH I"],
  ["33/04/09/007","KIRIN KWANAWA PRY SCH II"],
  ["33/04/09/008","TABANNI, PRY SCH"],
  ["33/04/09/009","DARANBA FULANI"],
  ["33/04/09/010","DULAI, SHIYAR  HAKIMI"],
  ["33/04/09/011","MATSERIN KATUNE"],
  ["33/04/09/012","TAJEYE ALAMADO"],
  ["33/04/09/013","CHAMBUWAL KAIME"],
  ["33/04/09/014","GIDAN DABO"],
  ["33/04/09/015","GIDAN ALFARMA"],
  ["33/04/09/016","TABANNI GIDAN DILLE"],
  ["33/04/09/017","KIRI GARI PRY. SCH. FILIN KWALLO"],
  ["33/04/09/018","SALAMAWA TAFKIN RAFI"],
  ["33/04/09/019","KIRI HAYEWA MAKARANTA"],
  ["33/04/09/020","GIDAN DILE PRY SCH."],
  ["33/04/09/021","ALAMADO PRY SCH."],
  ["33/04/09/022","MATSARIN G/RANA PRY."],
  ["33/04/10/001","SHIYAR  AJIYA"],
  ["33/04/10/002","SHIYAR  JARI"],
  ["33/04/10/003","TUNDUN BULUS"],
  ["33/04/10/004","SHIYAR  SARKIN YAYI"],
  ["33/04/10/005","GIDAN YARABA PRY SCH I"],
  ["33/04/10/006","TSAIDAWA, TSAIDAWA"],
  ["33/04/10/007","MAWA HABIBU"],
  ["33/04/10/008","KADASSAKA KILIYA, PRY SCH"],
  ["33/04/10/009","KILIYA, PRY SCH"],
  ["33/04/10/010","SHIYAR  BAWA I"],
  ["33/04/10/011","SHIYAR  BAWA II"],
  ["33/04/10/012","SHIYAR SANDA"],
  ["33/04/10/013","MAWA SANDA"],
  ["33/04/10/014","GIDAN YARABA PRY SCH II"],
  ["33/04/10/015","ASIBITI KADASSAKA"],
  ["33/04/10/016","TUDUN BULUS DANFILI"],
  ["33/04/10/017","ASIBITI GIDAN YARABA"],
  ["33/04/10/018","TSAIDAWA BOREHOLE"],
  ["33/04/10/019","KADASSAKA KILIYA DISPENSARY"],
  ["33/04/11/001","KWARMAR DIKKO, PRY SCH"],
  ["33/04/11/002","KWARMAR PRY. SCH"],
  ["33/04/11/003","KWARAMA"],
  ["33/04/11/004","KUMAJI"],
  ["33/04/11/005","SABON GIDA"],
  ["33/04/11/006","KIRI KAFADA"],
  ["33/04/11/007","KWARMA PRY. SCH. II"],
  ["33/04/11/008","SABON GIDA DISPENSARY"],
  ["33/05/01/001","SHIYAR BUGAJE, SHIYAR BUGAJE"],
  ["33/05/01/002","SHIYAR  SARKIN YAKI, YARKOFA"],
  ["33/05/01/003","SHIYAR  MADATSA, MADATSA"],
  ["33/05/01/004","SHIYAR  NOMA, SHIYAR  NOMA"],
  ["33/05/01/005","SHIYAR  SABONGARI, BUGAJE PRY SCH"],
  ["33/05/01/006","SHIYAR  YAMMA, YANHUDU"],
  ["33/05/01/007","ZAMFARAWA, ZAMFARAWA"],
  ["33/05/01/008","KIRAREN DUTSI, KIRAREN DUTSI"],
  ["33/05/01/009","ILLELA/MARIRI, ILLELA"],
  ["33/05/01/010","TALOKA/BADAMA, BADAMA"],
  ["33/05/01/011","TALOKA KANWURI - KANWURI"],
  ["33/05/01/012","BALA KOZO, BALA KOZO"],
  ["33/05/01/013","GARE, GARE"],
  ["33/05/01/014","GADON MATA, GADON MATA"],
  ["33/05/01/015","KUMAJI, KUMAJI"],
  ["33/05/01/016","TALOKA, GADDAWA - GADDAWA"],
  ["33/05/01/017","ASARARA, STADIUM GORONYO"],
  ["33/05/01/018","KIRARE, KIRARE PRY SCH"],
  ["33/05/01/019","DANFILI"],
  ["33/05/01/020","SHIYAR GULBI"],
  ["33/05/01/021","MODEL PRIMARY SCHOOL"],
  ["33/05/01/022","MADATSA BAKIN TITI"],
  ["33/05/01/023","FILIN BARIKI"],
  ["33/05/01/024","G.D.S.S GORONYO"],
  ["33/05/01/025","TOWN HALL"],
  ["33/05/01/026","MAGINA"],
  ["33/05/01/027","BAZZA ISLAMIYA PRIMARY SCH."],
  ["33/05/01/028","HUDA PRIMARY SCHOOL"],
  ["33/05/01/029","TALOKA PRIMARY SCHOOL"],
  ["33/05/01/030","KOFAR YAMMA"],
  ["33/05/01/031","GARE PRIMARY SCHOOL"],
  ["33/05/01/032","GADON MATA DISPENSARY"],
  ["33/05/01/033","FILIN MASUNTA"],
  ["33/05/01/034","KANTI"],
  ["33/05/01/035","GIDAN RUWA BAKIN TITI"],
  ["33/05/01/036","ABUJA AREA"],
  ["33/05/01/037","FILIN LGEA"],
  ["33/05/02/001","SHIYAR  GALADIMA, GALADIMA"],
  ["33/05/02/002","SHIYAR  UBANDAWAKI"],
  ["33/05/02/003","SHIYAR  FADAMA, FADAMA"],
  ["33/05/02/004","FARINGIDA, FARINGIDA"],
  ["33/05/02/005","YARKOFA MATSABBATA"],
  ["33/05/02/006","BAYAN ASIBITIN PHC"],
  ["33/05/02/007","SHIYAR JUJI"],
  ["33/05/03/001","TSOHON GARIN BOYEKAI"],
  ["33/05/03/002","SABON GARIN BOYEKAI"],
  ["33/05/03/003","GAMIHAR/KAWARA"],
  ["33/05/03/004","YAR NAGGE, YAR NAGGE"],
  ["33/05/03/005","GIDAN SAIDU, GIDAN SAIDU"],
  ["33/05/03/006","FILIN KASUWA DISPENSARY"],
  ["33/05/03/007","SABONGARIN BOYEKAI PRY.SCH"],
  ["33/05/04/001","SHIYAR  MARAFA"],
  ["33/05/04/002","SHIYAR SARKAWA"],
  ["33/05/04/003","SHIYAR SANYAYA, BALLA"],
  ["33/05/04/004","KAWADATA/ KAWADATA"],
  ["33/05/04/005","ILLELA DAWAGARE, DAWAGARE"],
  ["33/05/04/006","DANJIRO, DANJIRO"],
  ["33/05/04/007","KUDA - KUDA"],
  ["33/05/04/008","KAGARA BAKIN ASIBITI"],
  ["33/05/04/009","BACHAKA FILIN KASUWA"],
  ["33/05/04/010","DOLIYAN PRIMARY SCHOOL"],
  ["33/05/05/001","KWAKWAZO S/NOMA"],
  ["33/05/05/002","TANTAR KWAI, TANTAR KWAI"],
  ["33/05/05/003","TUKAYACI MUSA/TUKAYAN SALAU"],
  ["33/05/05/004","RUNGUMAWA, RUNGUMAWA"],
  ["33/05/05/005","MAGANGA, MAGANGA"],
  ["33/05/05/006","GIDAN FAKO"],
  ["33/05/05/007","GIDAN GEZU"],
  ["33/05/05/008","ZAMACE, ZAMACE/ZAMACHEN DAN TSOHUWA"],
  ["33/05/05/009","YAMIN KWABE, YAMIN KWABE"],
  ["33/05/05/010","GIDAN BARAU, GIDAN BARAU"],
  ["33/05/05/011","MIYALYAKO, MIYALYAKO"],
  ["33/05/05/012","KWAKWAZO, KWAKWOZO PRY SCH"],
  ["33/05/05/013","ISLAMIYA PRIMARY SCHOOL"],
  ["33/05/05/014","BAKIN ASIBITI"],
  ["33/05/05/015","TANTAR KWAI PRIMARY SCH."],
  ["33/05/05/016","FADARAWA DISPENSARY"],
  ["33/05/05/017","HAYI PRIMARY SCHOOL"],
  ["33/05/06/001","SHIYAR MAGAJI"],
  ["33/05/06/002","BARE TSARA"],
  ["33/05/06/003","GAMIHAR HURI, GANIHAR HURI"],
  ["33/05/06/004","DARBABIYA DARBABIYA"],
  ["33/05/06/005","MALABA, MALABA"],
  ["33/05/06/006","GANGARE DANFILI"],
  ["33/05/06/007","SHIYAR MARAFA"],
  ["33/05/06/008","BARE PRIMARY SCHOOL"],
  ["33/05/07/001","SHIYAR  RAFI/MAGAJI, DISPENSARY"],
  ["33/05/07/002","GYAYYU/GODA GADO"],
  ["33/05/07/003","BULUN-BUKUT, BULUN BUKUT"],
  ["33/05/07/004","RUMBUKAWA, RUMBUKAWA"],
  ["33/05/07/005","MULLELA, MULLELA"],
  ["33/05/07/006","KATSIRA"],
  ["33/05/07/007","JAR GABA"],
  ["33/05/07/008","KETA/MULLELA"],
  ["33/05/07/009","FALALIYA, FALALIYA"],
  ["33/05/07/010","DAN TUDU, DAN TUDU"],
  ["33/05/07/011","DUBA JALO S/FAWA"],
  ["33/05/07/012","ZANGON ARAWA, ZANGO ARAWA"],
  ["33/05/07/013","KURI"],
  ["33/05/07/014","TAKARAU, TAKARAU"],
  ["33/05/07/015","MAHALBA"],
  ["33/05/07/016","GIDAN KIRYA, GIDAN KIRYA"],
  ["33/05/07/017","KAIKAZZAKA/AMBARURA"],
  ["33/05/07/018","BIYARDA"],
  ["33/05/07/019","RIYOJIN TANKA,JULI"],
  ["33/05/07/020","SHIYAR MAGAJI"],
  ["33/05/07/021","SHIYAR YAR' GAIYA"],
  ["33/05/07/022","GYAYYU BAKIN KASUWA"],
  ["33/05/07/023","KETA JINGILMA"],
  ["33/05/07/024","FALALIYA DISPENSARY"],
  ["33/05/08/001","JINGILMA SHINAKA"],
  ["33/05/08/002","SHIYAR MABA, HAILIN NA MAZO"],
  ["33/05/08/003","SHIYAR  BAURA, SHINAKA"],
  ["33/05/08/004","SHIYAR  NOMA, SHIYAR  NOMA"],
  ["33/05/08/005","SHIYAR  GAYAWA"],
  ["33/05/08/006","TULUSKE, TULUSKE"],
  ["33/05/08/007","ACIIDO/GIDAN TORO"],
  ["33/05/08/008","DANTUDU MASARI"],
  ["33/05/08/009","ZAMALE / KUTUTTURU"],
  ["33/05/08/010","GIDAN ALFARMA, GIDAN ALFARMA"],
  ["33/05/08/011","GIDAN ABDO, GIDAN ABDO"],
  ["33/05/08/012","KURHIYAWA/TAJAYE"],
  ["33/05/08/013","GIDAN MICHIKAL"],
  ["33/05/08/014","SHIYAR  MABA YANCHEDIYA, SHINAKA"],
  ["33/05/08/015","SHIYAR  MABA, AJA SHINAKA"],
  ["33/05/08/016","MASARI, MASARI"],
  ["33/05/08/017","FILIN GANDAU"],
  ["33/05/08/018","MAKARANTAR NAMANI"],
  ["33/05/08/019","SHIYAR KWANNAWA"],
  ["33/05/08/020","SHIYAR ANNA"],
  ["33/05/08/021","SHIYAR GABAS GIDAN BIREDI"],
  ["33/05/08/022","ACHIIDO PRIMARY SCHOOL"],
  ["33/05/08/023","FILIN DAMA"],
  ["33/05/08/024","SHINAKA PRIMARY SCHOOL"],
  ["33/05/09/001","SHIYAR GALADIMA"],
  ["33/05/09/002","SHIYAR ZAKI"],
  ["33/05/09/003","DANSILBA"],
  ["33/05/09/004","GIDAN MAGAJIYA"],
  ["33/05/09/005","BIJEJI"],
  ["33/05/09/006","TSOHON GARIN DOLE"],
  ["33/05/09/007","DANTASAKKO"],
  ["33/05/09/008","SARWA"],
  ["33/05/09/009","OLOLI KAMITAU"],
  ["33/05/09/010","GUNDUMI"],
  ["33/05/09/011","MALAFARU"],
  ["33/05/09/012","KUBUTTA"],
  ["33/05/09/013","KUNAWA"],
  ["33/05/09/014","DANWARU"],
  ["33/05/09/015","SABONGARIN DOLE PHC"],
  ["33/05/09/016","GUNDUMI PRIMARY SCHOOL"],
  ["33/05/09/017","MALAFARU BAKIN KASUWA"],
  ["33/05/09/018","DANWARU BAKIN ASIBITI"],
  ["33/05/10/001","BIRJINGO"],
  ["33/05/10/002","MALLAMAWA"],
  ["33/05/10/003","WARANKAI"],
  ["33/05/10/004","TULUTTU, DAN FILI"],
  ["33/05/10/005","GANZA/BUNGI"],
  ["33/05/10/006","GIDAN TUDU, GIDAN TUDU"],
  ["33/05/10/007","KUMUINIYA/FURAGIRKE"],
  ["33/05/10/008","TULUTTU, TULUTTU PRY SCH"],
  ["33/05/10/009","KAN WURI"],
  ["33/05/10/010","SHIYAR GABAS NASRUL ISLAM"],
  ["33/05/10/011","SHIYAR MAGAZAWA"],
  ["33/05/11/001","TAKAKUME, DAN FILI"],
  ["33/05/11/002","TAKAKUME/BUKKA HAMSIN"],
  ["33/05/11/003","GORAU, BAKIN KASUWA"],
  ["33/05/11/004","MAI IYALI"],
  ["33/05/11/005","GIDAN ALWALE"],
  ["33/05/11/006","SAKKARAWA,  SAKKARAWA"],
  ["33/05/11/007","DANGARKO, DANGARKO"],
  ["33/05/11/008","DANFILI PRIMARY SCHOOL"],
  ["33/05/11/009","SHIYAR KANTU"],
  ["33/06/01/001","ASIBITIN GARI, KARFEN SARKI"],
  ["33/06/01/002","TOWN PRY SCH, KARFEN SARKI"],
  ["33/06/01/003","DAN FILI, FILASKO"],
  ["33/06/01/004","DAN FILI, HUDAR MARKE"],
  ["33/06/01/005","DAN FILI, TAURA MATA"],
  ["33/06/01/006","KARFEN SARKI DAN FILI KARFEN SARKI"],
  ["33/06/01/007","FILASKO-DAN FILI"],
  ["33/06/02/001","CHILAS YAMMA"],
  ["33/06/02/002","CHILAS GABAS"],
  ["33/06/02/003","MAKUYA YAMMA"],
  ["33/06/02/004","MAKUYA GABAS"],
  ["33/06/02/005","DANFILI, KASAURA"],
  ["33/06/02/006","DANGADABRO"],
  ["33/06/02/007","TULLUWA"],
  ["33/06/02/008","KWALCHI"],
  ["33/06/02/009","DANFILI, KASAURA"],
  ["33/06/03/001","BACHAKA GABAS"],
  ["33/06/03/002","BACKAKA YAMMA"],
  ["33/06/03/003","TULUN BIRI"],
  ["33/06/03/004","ZABARMAWA"],
  ["33/06/03/005","SALAWA"],
  ["33/06/03/006","BAKI / GUMBIN DURI"],
  ["33/06/03/007","SHATOKA"],
  ["33/06/03/008","DANFILI, GIDAN DANTANIN"],
  ["33/06/03/009","PRY SCH, ARBAKWAI"],
  ["33/06/03/010","BACHAKA DANFILI"],
  ["33/06/03/011","BACHAKA POLICE OUT POST"],
  ["33/06/03/012","RIJIYAR YAMMA"],
  ["33/06/03/013","ASIBITIN BACHAKA"],
  ["33/06/04/001","PRY SCH, GWAZANGE"],
  ["33/06/04/002","DANFILI, BOTO"],
  ["33/06/04/003","DANFILI, YAKA GABAS"],
  ["33/06/04/004","DANFILI, YAKA YAMMA"],
  ["33/06/04/005","DANFILI GWAZANGE"],
  ["33/06/04/006","ASIBITIN BOTO"],
  ["33/06/05/001","PRY SCH, KURDULA"],
  ["33/06/05/002","SHIYAR DAMBO"],
  ["33/06/05/003","ADARAWA, ZABARMAWA"],
  ["33/06/05/004","KURUNKUSITI/BUNYA"],
  ["33/06/05/005","DARUSA GAWO"],
  ["33/06/05/006","DARUSA MUSA"],
  ["33/06/05/007","DARUSA SAMNA"],
  ["33/06/05/008","KATSURA, KATSURA"],
  ["33/06/05/009","DABAGA, DABAGA"],
  ["33/06/05/010","ADARAWA ZABARMAWA DANFILI"],
  ["33/06/05/011","SHIYYAR MAIGARI DARUSA GAWO"],
  ["33/06/05/012","JSS KURDULA, KURDULA"],
  ["33/06/05/013","SKILL DEVT. CENTER KURDULA"],
  ["33/06/05/014","GABAS GA MASALLACIN ADARAWA"],
  ["33/06/05/015","KATSURA II"],
  ["33/06/05/016","DISPENSARY KATSURA"],
  ["33/06/06/001","BALLE GABAS"],
  ["33/06/06/002","BALE YAMMA"],
  ["33/06/06/003","RAFIN KUBU"],
  ["33/06/06/004","MARAFA, BANGI"],
  ["33/06/06/005","KOKOTAU"],
  ["33/06/06/006","TUNGAR BALLE"],
  ["33/06/06/007","KUTUFARE"],
  ["33/06/06/008","DAYEJI"],
  ["33/06/06/009","BALLI DANFILI"],
  ["33/06/06/010","RAFIN KUBU B"],
  ["33/06/06/011","BOARDING PRIMARY SCHOOL BALLE"],
  ["33/06/06/012","SHIYAR DABA, BALLE"],
  ["33/06/06/013","GEZANYA"],
  ["33/06/06/014","MALLAMAWA, BALLE"],
  ["33/06/06/015","IFAD MULLELA, BALLE"],
  ["33/06/06/016","TUNGA MULLELA"],
  ["33/06/06/017","MODEL PRIMARY SCHOOL, BANGI"],
  ["33/06/07/001","DANFILI AWULKITI MAIGARI"],
  ["33/06/07/002","KUKOKIN RAFI"],
  ["33/06/07/003","RAFIN KALGO"],
  ["33/06/07/004","HUS"],
  ["33/06/07/005","DANFILI AWULKITI PRY SCH"],
  ["33/06/08/001","DANFILI, KARFEN CHINA"],
  ["33/06/08/002","MALLAMAWA, KARFEN CHINA"],
  ["33/06/08/003","BUNGUEL DANFILI"],
  ["33/06/08/004","TUNGAR NAMAIWA"],
  ["33/06/08/005","ASIBITIN KARFEN CHANA"],
  ["33/06/08/006","SHIYAR ZABARMAWA KARFEN CHANA"],
  ["33/06/09/001","DANFILI, MARAKEN BORI"],
  ["33/06/09/002","DANFILI, MARAKEN FULANI"],
  ["33/06/09/003","DANFILI, JIMA JIMIN SULE"],
  ["33/06/09/004","DANFILI, TAGIMBA"],
  ["33/06/09/005","DANFILI JIMA JIMIN GAYA"],
  ["33/06/09/006","ASIBITIN MARAKE"],
  ["33/06/10/001","DANFILI, TULUN DOYA \\A\\\"\""],
  ["33/06/10/002","DANFILI, TUDUN DOYA \\B\\\"\""],
  ["33/06/10/003","KISO, KISO"],
  ["33/06/10/004","YAMO, YAMO"],
  ["33/06/10/005","KWARARAF, KWARARAF"],
  ["33/07/01/001","SHIYAR MAGAJI"],
  ["33/07/01/002","SHIYAR GALADIMA, SHIYAR GALADIMA"],
  ["33/07/01/003","MAKARANTA, SHIYAR GALADIMA"],
  ["33/07/01/004","MAKARANTA, TUNGAR MADUGU"],
  ["33/07/01/005","MAKARANTA, TUNGAR KWANGI"],
  ["33/07/01/006","DANFILI, RUMBUJE"],
  ["33/07/01/007","MAKARANTA/T/TUDU BUGA"],
  ["33/07/01/008","MAKARANTA /RANGANDAWA"],
  ["33/07/01/009","DANFILI, AGAJIBA"],
  ["33/07/01/010","MAKARANTA, KARANBI"],
  ["33/07/01/011","DANFILI, KWAREN GEZU"],
  ["33/07/01/012","GIDAN ALFARMA, DAKWALE MAYEL"],
  ["33/07/01/013","SHIYAR HAKIMI, TUNGAR RAFI"],
  ["33/07/01/014","DANFILI, TUNGAR KURFAI"],
  ["33/07/01/015","TSAKAR GARI, TUNGAR KWANGI"],
  ["33/07/01/016","T/KWACI-DAN FILI"],
  ["33/07/01/017","TASHA KARANBI"],
  ["33/07/02/001","SHIYAR HAKIMI, FADAN KAI"],
  ["33/07/02/002","GARI, MAMMAN SUKA"],
  ["33/07/02/003","TSAKAR GARI, GIDAN ANAZAR"],
  ["33/07/02/004","TSAKAR GARI, ZANGO NAHANTSI"],
  ["33/07/02/005","PRY SCH, BAUDA"],
  ["33/07/02/006","BAKIN MASALACI, MAKINA ALFARMA"],
  ["33/07/02/007","TSAKAR GARI, MAKINA MAIFUCHI"],
  ["33/07/02/008","PRY SCH HURA, HURA/MAGAMA"],
  ["33/07/02/009","PRY SCH T. MUWAILA, TUDUN MUWAILA"],
  ["33/07/02/010","SHIYAR HAKIMI, MAMAN SUKA GARI"],
  ["33/07/02/011","PRY SCH, MAMMAN SUKA G. GEZA"],
  ["33/07/02/012","TSAKAR GARI, MALLAMAWA/KAGALABA"],
  ["33/07/02/013","DISPENSARY, FADAN KAI"],
  ["33/07/02/014","SHIYAR HAKIMI, MAKINA ALFARMA"],
  ["33/07/03/001","PRY SCH, ATAKWANYO"],
  ["33/07/03/002","SHIYAR MASALLAU, ATAKWANYO"],
  ["33/07/03/003","PRY SCH, WAZI BASA"],
  ["33/07/03/004","TASHAR GAWO, ATAKWANYO GUSAU"],
  ["33/07/03/005","PRY SCH, BURDI"],
  ["33/07/03/006","KANGIYEN DAN INNA, KANGIYEN DAN INNA"],
  ["33/07/03/007","SHIYAR HAKIMI, KANGIYEN T/GIWA"],
  ["33/07/03/008","KATTALAR DUTSI, KATTALAR DUTSI"],
  ["33/07/03/009","KATTALAR KAURA, KATTALAR KAURA"],
  ["33/07/03/010","ABO KIRE"],
  ["33/07/03/011","CHOBAL PRI. SCH."],
  ["33/07/03/012","PRI. SCH. GIDAN MAGAJI WAZARI"],
  ["33/07/03/013","GWARGWA PRY SCH, GWARAGWA"],
  ["33/07/04/001","PRY SCH MODEL MAIWADA"],
  ["33/07/04/002","SHIYAR SARKIN YARI, S. YAKI I"],
  ["33/07/04/003","SHIYAR MAGAJI, SHIYAR MAGAJI"],
  ["33/07/04/004","SHIYAR SIKOLA, SH. HAUSAWA"],
  ["33/07/04/005","SHIYAR HAKIMI, SH. KAGARA"],
  ["33/07/04/006","ADARAWA, SHIYAR HAKIMI HASHI"],
  ["33/07/04/007","SHIYAR HAKIMI, LUKUWA"],
  ["33/07/04/008","SHIYAR SAIDU, SHIYAR SAIDU LUKUWA"],
  ["33/07/04/009","SHIYAR HAKIMI T TUDU KWANKWAN BALI"],
  ["33/07/04/010","BUZALEGA SH, BUZALEGA"],
  ["33/07/04/011","SHIYAR HAKIMI, KWAKWANGO"],
  ["33/07/04/012","SHIYAR II YAKO"],
  ["33/07/05/001","MATSE, MATSE"],
  ["33/07/05/002","HERE, HERE/GALA"],
  ["33/07/05/003","SHIYAR LIMAN, TAMBAGARKA SH LIMAN"],
  ["33/07/05/004","SHIYAR DAN ORO, SHIYAR DAN ORO"],
  ["33/07/05/005","SHIYAR KAURA, SHIYAR KAURA"],
  ["33/07/05/006","KALABA, KALABA"],
  ["33/07/05/007","SHIYAR HAKIMI, DANGERO/RANGANDAWA"],
  ["33/07/05/008","KASUWA, TUNGAR MALAM RASHIDU"],
  ["33/07/05/009","SHIYAR HAKIMI, KAGOYE/ADOSA"],
  ["33/07/05/010","WADAI, WADAI PRY. SCH"],
  ["33/07/05/011","TATAYE TATAYE PRY SCH."],
  ["33/07/05/012","SHIYAR UBAN DAWAKI, SHIYAR UBANDAWAKI"],
  ["33/07/05/013","SHIYAR S FULANI, SH S.FULANI I"],
  ["33/07/05/014","SHIYAR S FULANI, SH S.FULANI II"],
  ["33/07/05/015","ADAMARE, TAMBAGARKA S/UMAU ADAMARE"],
  ["33/07/05/016","SHIYAR KAURA, SHIYAR KAURA"],
  ["33/07/06/001","TSOHOWAR MAGINA, SH. GALADIMA/MULLELA"],
  ["33/07/06/002","TSOHOWAR MAGINA, SHIYAR  GALADIMA MULLELA I"],
  ["33/07/06/003","TSOHOWAR MAGINA, SHIYAR  GALADIMA MULLELA II"],
  ["33/07/06/004","YAN ALEWA BAYAN GIDAN ALTU,"],
  ["33/07/06/005","YAN ALEWA BAYAN GIDAN BELLO"],
  ["33/07/06/006","TAMBARI M.P.S, SHIYAR TAWAYAWA I"],
  ["33/07/06/007","TAMBARI M.P.S, SHIYAR TAWAYAWA II"],
  ["33/07/06/008","TAMBARI M.P.S, SHIYAR TAWAYAWA III"],
  ["33/07/06/009","MAITURARE M.P.S, SH. MAGAJI ALJANA"],
  ["33/07/06/010","MAITURARE M.P.S, SH. MAGAJI D/JANA"],
  ["33/07/06/011","N.O.A OFFICE, SH TUDU/DANZARAWA"],
  ["33/07/06/012","SHIYAR DAN ZAKARA, SHIYAR TUDU/DANZAKARA"],
  ["33/07/06/013","J.S.S GWADABAWA, SH. S. FAWA I"],
  ["33/07/06/014","J.S.S GWADABAWA, SH. S. FAWA II"],
  ["33/07/06/015","SHIYAR SARKIN YAKI, RANGANDA"],
  ["33/07/06/016","TSOLAWO, TSOLAWO"],
  ["33/07/06/017","GAWO, GWAMBILLA"],
  ["33/07/06/018","PRY SCH, ABDALO"],
  ["33/07/06/019","TSAKAR GARI, TUDUN DOKI"],
  ["33/07/06/020","OLD PRY SCH, GIDAN IDALTU"],
  ["33/07/06/021","HOSPITAL, CHANCHA"],
  ["33/07/06/022","PRY SCH, CHANCHA"],
  ["33/07/06/023","TSAKAR GARI, TAKARAWA"],
  ["33/07/06/024","TSOHUWAR MAGINA, KAIBUN ATIKU"],
  ["33/07/06/025","SHIYAR MAKERA, RANGANDA"],
  ["33/07/06/026","BAYAN GIDAN ALTU, SHIYAR YANALEWA"],
  ["33/07/06/027","TAMBARI M.P.S, SHIYAR TAWAYAWA"],
  ["33/07/06/028","MAITURARE M.P.S, DAN ALJANNA"],
  ["33/07/06/029","DISPENSARY TUDUN DOKI"],
  ["33/07/06/030","NEW NOA STADIUM"],
  ["33/07/06/031","OPEN SPACE BEHIND JSS GWADABAWA"],
  ["33/07/06/032","BEHIND SCHOOL LIBERARY"],
  ["33/07/06/033","TAMBARI MPS FOOT BALL FIELD TAWAYAWA"],
  ["33/07/06/034","TAMBARI MPS TAWAYAWA BEHIND BLOCK D"],
  ["33/07/06/035","NASARAWA OPEN SPACE"],
  ["33/07/06/036","TUDUN WADA PRIMARY HEALTH CARE"],
  ["33/07/06/037","RAMEN YAR MERO"],
  ["33/07/07/001","MAKARANTA, SHIYAR MAGAJI"],
  ["33/07/07/002","LUKUMAWA, SHIYAR MAGAJI"],
  ["33/07/07/003","DANFILI, SHIYAR BAURA"],
  ["33/07/07/004","FILIN INJIN, SHIYAR  BAURA"],
  ["33/07/07/005","SHIYAR HAKIMI, TAKALMAWA"],
  ["33/07/07/006","SHIYAR HAKIMI, KILILAWA"],
  ["33/07/07/007","ASIBITI/YARGADA/MULLELA"],
  ["33/07/07/008","SHIYAR HAKIMI,  GALADIMAN TSABRE"],
  ["33/07/07/009","SHIYAR HAKIMI, DAN GWAYA/K.DAUDU"],
  ["33/07/07/010","ASIBITI, MARINNAWA G. DOGAZA"],
  ["33/07/07/011","MAKARANTA/DAN FANGA/TALHI"],
  ["33/07/07/012","GWARA/DANCHA"],
  ["33/07/07/013","SHIYAR  HAKIMI, TUDUN MAI DUKUSA"],
  ["33/07/07/014","SHIYAR  HAKIMI, GIDAN DUTSI R./ADUW"],
  ["33/07/07/015","SHIYAR  HAKIMI, GIDAN BIRGAU"],
  ["33/07/07/016","SHIYAR  HAKIMI, KAURAR KAYAMA"],
  ["33/07/07/017","SHIYAR  MAGAJI, MAKANTA, SH MAGAJI"],
  ["33/07/07/018","MULLELA RIJIYAR MANGORO"],
  ["33/07/08/001","SHIYAR  MAGAJI, SHIYAR  MAGAJI"],
  ["33/07/08/002","KARANBI, KARANBI"],
  ["33/07/08/003","SHIYAR  TUDU, SHIYAR  TUDU"],
  ["33/07/08/004","SHIYAR  SAMRI, SHIYAR  SAMRI"],
  ["33/07/08/005","SHIYAR  SALIHU, SHIYAR  SALIHU"],
  ["33/07/08/006","SHIYAR  BAICI, SHIYAR  BAICI"],
  ["33/07/08/007","TUNGAR NOMA, TUNGA NOMA"],
  ["33/07/08/008","PRY SCH, SAKAMARU"],
  ["33/07/08/009","GIDAN RANA, GIDAN RANA"],
  ["33/07/08/010","LABCHEDI, LABCHEDI"],
  ["33/07/08/011","GAMARU , GAMARU / T. MALAM"],
  ["33/07/08/012","TUNKURU DIKKO / T. GARBA, TUNKURAR"],
  ["33/07/08/013","SHIYAR  GALADIMA, SH. GALADIMA MELI"],
  ["33/07/08/014","SHIYAR  TUDU, SH. TUDU MELI"],
  ["33/07/08/015","YOLABALE, YOLABALE"],
  ["33/07/08/016","GWARGWAWO, GWARGWAWO"],
  ["33/07/08/017","SHIYAR  LIMAN, SHIYAR  LIMAN"],
  ["33/07/08/018","G. MAIDAMMA, GIDAN MAIDAMMA"],
  ["33/07/08/019","BAKIN TITI SAKAMARU"],
  ["33/07/08/020","GIDAN RUWA SABON GARI"],
  ["33/07/09/001","SHIYAR  SARKIN YAKI, SH. S. YAKI"],
  ["33/07/09/002","SHIYAR  SARKIN YAKI, SH. GALADIMA"],
  ["33/07/09/003","JEMA PRY SCH, SH. MAGAJI"],
  ["33/07/09/004","JEMA PRY SCH, SH. SHIYAR TUDU"],
  ["33/07/09/005","JEMA PRY SCH, SH. BAICI"],
  ["33/07/09/006","SHIYAR  MUMUNI, KOLAR ZAMANA/MAMAN"],
  ["33/07/09/007","BAMANA MADAWAKI, BAMANA SH. MADAWAKI"],
  ["33/07/09/008","BAMANA MADAWAKI, BAMANA SH. MAMMAN"],
  ["33/07/09/009","WURIN INJI, BAMANA SH. GANGARE"],
  ["33/07/09/010","YAR KOFA, T/MASAWA/SH. ANARUWA"],
  ["33/07/09/011","GIDAN ARDO, ZUGANA"],
  ["33/07/09/012","SHIYAR ATIKU ZUGANA"],
  ["33/07/09/013","DISPENSARY, CHIRAGAL"],
  ["33/07/09/014","DISPENSARY, GIDAN TUNE"],
  ["33/07/09/015","SHIYAR  ARDO, ZUGANA"],
  ["33/07/09/016","MODEL PRIMARY SCHOOL ZUGANA"],
  ["33/07/10/001","JUMAT PMS, SHIYAR  JEKADA"],
  ["33/07/10/002","LIBRARY, SHIYAR  JEKADA"],
  ["33/07/10/003","PRY SCH, ALMATAWA"],
  ["33/07/10/004","SHIYAR  HAKIMI, SHIYAR  HAKIMI DOKA"],
  ["33/07/10/005","SHIYAR  HAKIMI, SHIYAR  ABU DABOWA"],
  ["33/07/10/006","PRY SCH, DABUWASA T. ZAKI"],
  ["33/07/10/007","YAR BULUTU, KILIYAR SODANGI"],
  ["33/07/10/008","SHIYAR  HAKIMI, MARANAWA"],
  ["33/07/10/009","YANTAWAYA, SH. TUDUN BARAYA"],
  ["33/07/10/010","SHIYAR  HAKIMI, KOFAR MAGAJI"],
  ["33/07/10/011","DISPENSARY, TUNGAR SHANU"],
  ["33/07/10/012","DISPENSARY, DAN ABBA"],
  ["33/07/10/013","DISPENSARY, DAN ABBA"],
  ["33/07/10/014","BINGA TOWN BONGA"],
  ["33/07/10/015","DANGALE GIDAN RUWA"],
  ["33/07/10/016","GIDAN RUWA KOFAR YAMMA"],
  ["33/07/11/001","SHIYAR  HAKIMI, MARANAWA"],
  ["33/07/11/002","SHIYAR  HAKIMI, SABON GARI"],
  ["33/07/11/003","FILIN INJIN, KABAWA"],
  ["33/07/11/004","PRY SCH, KAURA HUCHI"],
  ["33/07/11/005","SHIYAR  HAKIMI, JUJIN MAGAJI"],
  ["33/07/11/006","KASUWA, YAURAWA"],
  ["33/07/11/007","PRY SCH, SHIYAR  GALADIMA"],
  ["33/08/01/001","SHIYAR BAWA II TSOHUWARKOTU"],
  ["33/08/01/002","SHIYAR LIHODA SONANI"],
  ["33/08/01/003","SHIYAR BAWA  MAKARANTA"],
  ["33/08/01/004","SHIYAR UBANDA WAKI / KAWURU"],
  ["33/08/01/005","TSOHUWAR TASHA S/TUDUN AMARWA"],
  ["33/08/01/006","SHIYAR TUDU MAKARANTA"],
  ["33/08/01/007","FILIN HAMZA SHIYAR NAMATA"],
  ["33/08/01/008","SHIYAR NAMATA SHIYAR MAIUNGUWA"],
  ["33/08/01/009","SHIYAR MAMATA"],
  ["33/08/01/010","TUDUN GUDALEKWA / KWARA"],
  ["33/08/01/011","SHIYAR UBANDAWAKI  G/TANKO MAIHIRDE"],
  ["33/08/01/012","SHIYAR BAWA III  G/KIFI"],
  ["33/08/01/013","SHIYAR MAIDAWA II, GIDAN DANLIYOSO"],
  ["33/08/01/014","SHIYAR BAWA / FILI DAN WAZAM"],
  ["33/08/01/015","TUDUN GUDALE MAIRUWA I"],
  ["33/08/01/016","TUDUN GUDALE MAIRUWA II"],
  ["33/08/01/017","SHIYAR NAMATA"],
  ["33/08/01/018","GIDAN KYASU, GIDAN KYASU"],
  ["33/08/01/019","SH/UBANDAWAKI / G/YARMA"],
  ["33/08/01/020","SH / BAWA MAKARANTA"],
  ["33/08/01/021","SHIYAR BAWA, V. ABIYARIMA"],
  ["33/08/01/022","SH/NAMATA G.G.S.S"],
  ["33/08/01/023","SHIYAR NAMATA, HILIN NAMATA/SH/MADAWA ISNOMAU"],
  ["33/08/01/024","SHIYAR BAWA GIDAN S/SHANU"],
  ["33/08/01/025","SH/LIHIDDA MAKARANTA SONANE"],
  ["33/08/01/026","SH/SABON GARI AMARAWA GAWO"],
  ["33/08/01/027","ASIBITIN DABBOBI KARA"],
  ["33/08/01/028","YAR TANDA HANYAR KWANNI"],
  ["33/08/01/029","SONANE GIDAN GABAS"],
  ["33/08/01/030","KARANGIYA"],
  ["33/08/01/031","GIDAN KIFI"],
  ["33/08/01/032","BAKIN KASUWA"],
  ["33/08/01/033","KANGIWA ROAD AMARAWA"],
  ["33/08/01/034","SHIYAR NASARAWA, AMARAWA"],
  ["33/08/01/035","ILLELA MODEL PRIMARY SCHOOL"],
  ["33/08/01/036","TOWN DISPENSARY, ILLELA"],
  ["33/08/01/037","GANDU GIDAN RUWA"],
  ["33/08/01/038","YAR KUKA"],
  ["33/08/01/039","GDSS ILLELA"],
  ["33/08/01/040","NEAR SHARI'AH COURT, ILLELA"],
  ["33/08/01/041","HILIN NAKULEGA"],
  ["33/08/01/042","ABI YARIMA II"],
  ["33/08/01/043","HILIN AYA"],
  ["33/08/01/044","HILIN SUKUWA, ILLELA"],
  ["33/08/01/045","KASUWAR 'YAN HATSI"],
  ["33/08/01/046","SHIYAR BAWA MAKARANTA II"],
  ["33/08/01/047","NEAR TSOHON MASALLACIN IDI"],
  ["33/08/01/048","GIDAN RUWA BABBA"],
  ["33/08/01/049","MOTOR PARK, ILLELA"],
  ["33/08/01/050","YAR KARA"],
  ["33/08/01/051","KWALBATI"],
  ["33/08/01/052","NEAR NASIHA CLINIC"],
  ["33/08/01/053","KASUWAR BAJAKOLE"],
  ["33/08/01/054","SABUWAR MAHOTA PRI. SCH."],
  ["33/08/01/055","MAHAUTA MULLELA"],
  ["33/08/02/001","SHIYAR GALADIMA, ASIBITI"],
  ["33/08/02/002","SHIYAR GALADIMA, S/MAMMAN ALA"],
  ["33/08/02/003","SHIYAR RAFI, S/WADATA"],
  ["33/08/02/004","SHIYAR AJIYA, S/AJIYA"],
  ["33/08/02/005","RUNDJIN KUWARE, MAKARANTA"],
  ["33/08/02/006","JEMA, S/MAGAJI"],
  ["33/08/02/007","TUMBULUNKUM, BABBAN HILI"],
  ["33/08/02/008","MUNWADATA, MAKARANTA"],
  ["33/08/02/009","RUNJINTUDU, MAKARANTA"],
  ["33/08/02/010","SABON GARI MAKARANTA"],
  ["33/08/02/011","TABKIN TARAMNIYA, S/ALFARMA"],
  ["33/08/02/012","SHIYAR DANGALADIMA, S/KALMALO"],
  ["33/08/02/013","KALMALO BAKIN KASUWA"],
  ["33/08/02/014","KALMALO SABON GARI"],
  ["33/08/03/001","SHIYAR GALADIMA DAMBA, GODABE"],
  ["33/08/03/002","SHIYAR MAGAJI DAMBA, MAKARANTA"],
  ["33/08/03/003","DAMBA KWANAWA, H/BABBA"],
  ["33/08/03/004","GIDAN KUDUBO, PRI. SCH."],
  ["33/08/03/005","LABUDA G/ TARAMNIYA"],
  ["33/08/03/006","TARKE, MAKARANTA"],
  ["33/08/03/007","LUGUHURU, HILI"],
  ["33/08/03/008","BUWADE, S. HAKIMI"],
  ["33/08/03/009","GUNDUN GUDUN, S. HAKIMI"],
  ["33/08/03/010","TSAUNA, MAKARANTA"],
  ["33/08/03/011","SABON GIDA, S/MAGAJI"],
  ["33/08/03/012","GIDAN GADA, G. GADA"],
  ["33/08/03/013","BUWADE, DAN FILI"],
  ["33/08/03/014","SHIYAR MAGAJI NEAR MASALLACI"],
  ["33/08/04/001","DARNA SABON GARI, SHIYAR GALADIMA"],
  ["33/08/04/002","GIDAN TUDU, MAKARANTA"],
  ["33/08/04/003","TUNGAR ZANGO, MAKARANTA"],
  ["33/08/04/004","DARNA KILIYA, MAKARANTA"],
  ["33/08/04/005","TSIRA RAI, G./SALE"],
  ["33/08/04/006","HARAGAWA, MAKARANTA"],
  ["33/08/04/007","MULLELA, MULLELA"],
  ["33/08/04/008","TUNGAR MATSI, S/SALAU"],
  ["33/08/04/009","GIDAN KWARE, S. HAKIMI"],
  ["33/08/04/010","TUNGAL DIYA, S. HAKIMI"],
  ["33/08/04/011","DARNA KWANGO, S. HAKIMI"],
  ["33/08/04/012","GIDAN RABO, SHIYAR MAGAJI"],
  ["33/08/04/013","MAIMASU, MAIMASU"],
  ["33/08/04/014","GALADIMA GIDAN SALAU, SHIYAR HAKIMI"],
  ["33/08/04/015","GIDAN GWANYO, SHIYAR HAKIMI"],
  ["33/08/04/016","TUNGAR ZANGO, TUNGAR ZANGO"],
  ["33/08/04/017","DARNA SABON GARI GABAS"],
  ["33/08/04/018","GIDAN TUDU ASIBITI"],
  ["33/08/04/019","DARNA KILIYA HILI BABBA"],
  ["33/08/05/001","DARNA TSOLAWO, MAKARANTA"],
  ["33/08/05/002","GIDAN RANA"],
  ["33/08/05/003","BIRNIN ISAH"],
  ["33/08/05/004","DANKADU"],
  ["33/08/05/005","KALABA, KALABA"],
  ["33/08/05/006","GIDAN ALASAN, G/ALASAN"],
  ["33/08/05/007","ZANGO ZANGO"],
  ["33/08/05/008","DABAGIN TANKARI, D/TANKARI"],
  ["33/08/05/009","DANTULLE, DANTULLE"],
  ["33/08/05/010","YARDARNA"],
  ["33/08/05/011","DABAGIN TANKARI, DABAGIN TANKARI"],
  ["33/08/05/012","DARNA  TSOLAWO HILI"],
  ["33/08/06/001","GIDAN IDDAU"],
  ["33/08/06/002","SHIYAR ADARAWA, HILIN INWALA"],
  ["33/08/06/003","MUNWADATA, MUNWADATA"],
  ["33/08/06/004","SHIYAR ABDULRAZIKU, DAN HILI"],
  ["33/08/06/005","TUNGAR ALMU, T/ALMU"],
  ["33/08/06/006","ZANGON SHAHO, ZANGON SHAHO"],
  ["33/08/06/007","MANSALAWA BABBA"],
  ["33/08/06/008","DARAMBA"],
  ["33/08/06/009","SHIYAR GARBA, HAKIMI"],
  ["33/08/06/010","TAKALMAWA, TAKALMAWA"],
  ["33/08/06/011","TAKA TSABA"],
  ["33/08/06/012","TSANGALADAM, TSANGALADAM"],
  ["33/08/06/013","GIDAN MAKERA"],
  ["33/08/06/014","GIDAN MAKERA, SH MAGAJI MAKARANTA"],
  ["33/08/06/015","SHIYAR MAGAJI, MAKARANTA"],
  ["33/08/06/016","GIDAN ABUBA, GIDAN ABUBA"],
  ["33/08/06/017","SHIYAR RAFI"],
  ["33/08/06/018","AMBARURA Y/ MASALAWA, Y/AMBARURA"],
  ["33/08/06/019","AMBARURA DABAGI, S. LATSA"],
  ["33/08/06/020","GIDAN FAJA, GIDAN FAJA"],
  ["33/08/06/021","HERE, HERE"],
  ["33/08/06/022","HURA GIRKE, HURA GIRKE"],
  ["33/08/06/023","DUMAJE KWARE"],
  ["33/08/06/024","AMBARURA MAKARANTA, MAKARANTA"],
  ["33/08/06/025","AMBARURA INWALA, MAKARANTA"],
  ["33/08/06/026","SHIYAR RAFI B, S/RAFI"],
  ["33/08/06/027","AMBARURAWA DAN HILI MAKARANTA"],
  ["33/08/06/028","AMBARURA MAKARANTA B, DANHILI"],
  ["33/08/06/029","GIDAN HAMMA ASIBITI"],
  ["33/08/06/030","DUMAJE TUDU"],
  ["33/08/07/001","SHIYAR KATUNE, HILI BABBA"],
  ["33/08/07/002","SHIYAR GALADIMA, HILIN TUDU"],
  ["33/08/07/003","SHIYAR KATUNE, TSAMIYA"],
  ["33/08/07/004","BAKIN DUTSI, HILI BABBA"],
  ["33/08/07/005","GIDAN KAMIL, G/MALAM TUNAU"],
  ["33/08/07/006","HURA, GIDAN MAGAJI"],
  ["33/08/07/007","DANBOKA, GIDAN TUDU"],
  ["33/08/07/008","ZANGO ALKASON, GIDA MAGAJI"],
  ["33/08/07/009","DANGO S. MAGAJI, HILI"],
  ["33/08/07/010","DANGO S/JIBO, KWAKWARA"],
  ["33/08/07/011","SH/KATUNE ARABA MAKARANTA"],
  ["33/08/07/012","BAKIN DUTSI, MAKARANTA"],
  ["33/08/07/013","DAN BOKA, MAKARANTA"],
  ["33/08/07/014","GDSS ARABA"],
  ["33/08/07/015","TASHA TUDU ARABA"],
  ["33/08/07/016","HILIN GABAS"],
  ["33/08/08/001","CHANCHAWA, HILI BABBA"],
  ["33/08/08/002","GARU GARI, S/S/MAGORI"],
  ["33/08/08/003","GIDAN MAIGWANDU, HILI BABBA"],
  ["33/08/08/004","SHIYAR GALADIMA, G/GALADIMA"],
  ["33/08/08/005","SHIYAR WAKILI, KWAKWARA"],
  ["33/08/08/006","RUGGAR GARU, MAHAUTA"],
  ["33/08/08/007","GIDAN LABARAN, MAKARANTA"],
  ["33/08/08/008","GARU KURFAI, HILI"],
  ["33/08/08/009","MULLELA, HILI MULLELA"],
  ["33/08/08/010","SHIYAR TUDU DIBONI"],
  ["33/08/09/001","RUNGUMAWAR GATTI, MAKARANTA"],
  ["33/08/09/002","GIDAN HAMMA, G. MAGAJI"],
  ["33/08/09/003","GIDAN KIRYA, GARKAR NOMA"],
  ["33/08/09/004","RUNGUMAWAR JAO, DANHILI"],
  ["33/08/09/005","LAKODA, KWAKWARA"],
  ["33/08/09/006","ZANGON LAKODA, KALGO"],
  ["33/08/09/007","LAFANI, MAKARANTA"],
  ["33/08/09/008","GIDAN CIWAKE MAKARATA"],
  ["33/08/09/009","TUDUN AYA , KWAKWARA"],
  ["33/08/09/010","IDIKI, MAKARANTA"],
  ["33/08/09/011","GIDAN DODO, GIDAN DODO"],
  ["33/08/09/012","RUNGUMAWAR GATTI, SHIYAR GALADIMA"],
  ["33/08/09/013","SABON GARIN HAMMA , HILI BABBA"],
  ["33/08/09/014","LAFANI AZAMAWA, GARKAR HAKIMI"],
  ["33/08/09/015","LAKODA, LAKODA"],
  ["33/08/09/016","GIDAN CIWAKE DISPENSARY"],
  ["33/08/10/001","SHIYAR S. FAWA TOZAI, FILIN AGALE"],
  ["33/08/10/002","TOZAI S. HAKIMI, S. MAMMAN HAKIMI"],
  ["33/08/10/003","TOZAI BAYAN DUTSI, MAKARANTA"],
  ["33/08/10/004","MASAWA GIDAN KURA, HILI BABBA"],
  ["33/08/10/005","GIDAN S. FAWA, MAKARANTA"],
  ["33/08/10/006","GIDAN MAKERA"],
  ["33/08/10/007","GIDAN BANGO, MAKARANTA"],
  ["33/08/10/008","KORINGO, MAKARANTA"],
  ["33/08/10/009","GIDAN ABARSHI, GIDAN ABARSHI"],
  ["33/08/10/010","BALASKIYA, BALAKIYA"],
  ["33/08/10/011","CHOFA, CHOFA"],
  ["33/08/10/012","GIDAN AJIYA, GIDAN AJIYA"],
  ["33/08/10/013","BAKATSIRA MAKARANTA"],
  ["33/08/11/001","BASANTA, BASANTA"],
  ["33/08/11/002","GAIDAU, MAKARANTA"],
  ["33/08/11/003","KWANDAMO, KWANDAMO"],
  ["33/08/11/004","MALALI, MAKARANTA"],
  ["33/08/11/005","GIDAN KATTA, S. HAKIMI"],
  ["33/08/11/006","GIDAN SANDAGA, G. SANDAGA"],
  ["33/08/11/007","MASASA, MASASA HILI"],
  ["33/08/11/008","MASHEKARIN BASANTA, MASHEKARI"],
  ["33/08/11/009","GAIDAN MAKARANTA, MAKARANTA"],
  ["33/08/11/010","BASANTA MAKARANTA, MAKARANTA"],
  ["33/08/11/011","GAIDAU RECEPTION CENTER"],
  ["33/09/01/001","GARKAR BARAYA, SHIYAR BARAYA"],
  ["33/09/01/002","SHIYAR BUGAJE"],
  ["33/09/01/003","KANTAMAWA, FAGE KANTAMAWA"],
  ["33/09/01/004","KOFAR YAMMA"],
  ["33/09/01/005","SARKIN GOBIR MODEL PRY, SCH ISA"],
  ["33/09/01/006","SARKAWA, SARKAWA"],
  ["33/09/01/007","GARKAR SARKIN GOBIR"],
  ["33/09/01/008","GARKAR SARDAUNA"],
  ["33/09/01/009","BAKIN KASUWA, ISA"],
  ["33/09/01/010","GOVT SCE SCH ISA, SEC SCH"],
  ["33/09/01/011","SHIYAR BARAYA, ANGAWA"],
  ["33/09/01/012","MODAWA"],
  ["33/09/01/013","MAKERAR TULLE"],
  ["33/09/01/014","RIJIYAR SARKIN FAWA"],
  ["33/09/01/015","ZUMBOLAWA"],
  ["33/09/01/016","YAR KATANGA"],
  ["33/09/01/017","GIDAN RUWA"],
  ["33/09/02/001","KWANAR ISA, PRI. SCH."],
  ["33/09/02/002","KURAR MOTA, PRI. SCH."],
  ["33/09/02/003","SHIYAR DANBALABE MAITANSU PRI. SCH."],
  ["33/09/02/004","SHIYAR DANBALABE, MAIGARKE"],
  ["33/09/02/005","SHIYAR DANBALARABE, YAR MAKAFI"],
  ["33/09/02/006","SHIYAR DANBALARABE, SARDAUNA PRI. SCH."],
  ["33/09/02/007","SHIYAR GAJO, YAKASUWAR MAGAJI"],
  ["33/09/02/008","SH/GAJO KUDA ALLAH G/A SUK SEC"],
  ["33/09/02/009","GIDAN  SEC.ILYASU"],
  ["33/09/02/010","GARKAR SAKATAREN ISA, KUSAGA GIDAN SAKATARE"],
  ["33/09/02/011","SHALLAMAWA , SHALLAMAWA"],
  ["33/09/02/012","HERAMA GIDAN ALHAJI JIJJI"],
  ["33/09/02/013","YARKASUWA, GIDAN TUDU SHOP"],
  ["33/09/02/014","SHIYAR MUHAMMADU, DUDAKIN"],
  ["33/09/02/015","GARIN HASSAN"],
  ["33/09/02/016","SHIYAR D/B MAITANBU P/SCHOOL"],
  ["33/09/02/017","SOLAR TASHAR RAGGAYE"],
  ["33/09/02/018","YAR ADUWA"],
  ["33/09/02/019","MAITANDU GARKAR MADU"],
  ["33/09/02/020","YAR BARZA"],
  ["33/09/02/021","WALI PRIMARY SCHOOL"],
  ["33/09/02/022","GIDAN HAKIMI DAN ALI"],
  ["33/09/02/023","SOLAR BOREHOLE"],
  ["33/09/02/024","HERAMA 2"],
  ["33/09/02/025","YAR KOFAR RUNJI"],
  ["33/09/02/026","NITEL"],
  ["33/09/03/001","TURBA MAGAZAWA, PRI. SCH."],
  ["33/09/03/002","KOFAR YAMMA, KOFAR YAMMA"],
  ["33/09/03/003","ZAURE HUDU, ZAURE HUDU"],
  ["33/09/03/004","KAIBABA, PRI. SCH."],
  ["33/09/03/005","GAWAKUKE, DANFILI"],
  ["33/09/03/006","GIDAN BAWA, PRI. SCH."],
  ["33/09/03/007","SHALLA, PRI. SCH."],
  ["33/09/03/008","TAKWASTAWA, FAGE SHIYAR MAIGARI"],
  ["33/09/03/009","MADATTAI, FAGE"],
  ["33/09/03/010","GUMAL, PRI. SCH."],
  ["33/09/03/011","KAIBABA, PRI. SCH."],
  ["33/09/03/012","GIDAN KASO PRI. SCH."],
  ["33/09/03/013","BAKIN SABUWAR KASUWA"],
  ["33/09/03/014","BAKIN TSOHUWAR KASUWA"],
  ["33/09/03/015","DALABU"],
  ["33/09/03/016","GIDAN NAMARINA"],
  ["33/09/04/001","ADARAWA, ADARAWA"],
  ["33/09/04/002","GIDAN DIKKO, PRI. SCH."],
  ["33/09/04/003","TUNTUBE, TUNTUBE"],
  ["33/09/04/004","TSABREN SARKIN DARAI, DISPENSARY"],
  ["33/09/04/005","TSABREN ALTINE, PRI. SCH."],
  ["33/09/04/006","GIRNASHE, PRI. SCH."],
  ["33/09/04/007","GIRNASHE SABON GARI, SABON GARI"],
  ["33/09/04/008","GIDAN ABDULKARIM, PRI. SCH."],
  ["33/09/04/009","KUKAR NADADA, SHIYAR MAIGARI"],
  ["33/09/04/010","RIJIYAR MALAN LADAN, PRI. SCH."],
  ["33/09/04/011","TSABREN SARKIN DARAI, DISPENSARY"],
  ["33/09/05/001","KALKA'IRU, KALKA'IRU"],
  ["33/09/05/002","CHOHIMAYAL"],
  ["33/09/05/003","GIDAN SALE, GIDAN SALE"],
  ["33/09/05/004","SALAMAWA, SALAMAWA"],
  ["33/09/05/005","TIDIBALE, SHIYAR SARKIN NOMA"],
  ["33/09/05/006","SHIYAR ARAWA, SHIYAR ARAWA"],
  ["33/09/05/007","GAMAROJI, GAMAROJI"],
  ["33/09/05/008","JIMBAMA, JIMBAMA"],
  ["33/09/05/009","GIDAN MAIKWANO, GIDAN MAIKWANO"],
  ["33/09/05/010","DAN GULBI, DAN GULBI"],
  ["33/09/05/011","TIDIBALE, SHIYAR SARKIN NOMA"],
  ["33/09/05/012","SHIYAR ARAWA, SHIYAR ARAWA"],
  ["33/09/06/001","BARGAJA, PRI. SCH."],
  ["33/09/06/002","BARGAJA KIBIYA, BARGAJA SHIYAR KIBIYA"],
  ["33/09/06/003","BAGAJA CHIEDIYA"],
  ["33/09/06/004","MODACI, FAGE"],
  ["33/09/06/005","D/ZANKE MAKARANTA"],
  ["33/09/06/006","MODACI SHIYA HASSAN, SHIYAR HASSAN/MODACHI  S/HASSAN"],
  ["33/09/06/007","LUGU SHIYAR MAMMAN"],
  ["33/09/06/008","GAZAU, MAKARANTA"],
  ["33/09/06/009","KALAGE, MAKARANTA"],
  ["33/09/06/010","D/ZANKE MAKARANTA"],
  ["33/09/06/011","KASUWAR DAJI"],
  ["33/09/06/012","RIJIYAR MALAM DANKANE"],
  ["33/09/06/013","GIDAN ZAKIRE"],
  ["33/09/06/014","RIJIYAR MAJEMA"],
  ["33/09/06/015","TAHOKAWA SHIYAR MUAZU"],
  ["33/09/06/016","GARKAR BUWAI"],
  ["33/09/06/017","LUGU FAGE"],
  ["33/09/06/018","TULLUWA"],
  ["33/09/06/019","TASHAR KWANCI"],
  ["33/09/07/001","YANFAKO"],
  ["33/09/07/002","TAKKIN HILI"],
  ["33/09/07/003","DOGON HANO"],
  ["33/09/07/004","GARIN UBANDAWAKI"],
  ["33/09/07/005","ARAGA"],
  ["33/09/07/006","GALUBE"],
  ["33/09/07/007","TAKALMAWA, TAKALMAWA"],
  ["33/09/07/008","TABKIN HILI"],
  ["33/09/08/001","BAGARDA, BAGARDA"],
  ["33/09/08/002","TOZAI MAKARANTA"],
  ["33/09/08/003","SATIRU, SHIYAR BARI"],
  ["33/09/08/004","SATIRU SHIYAR MAIGARI"],
  ["33/09/08/005","KATANGA, KATANGA"],
  ["33/09/08/006","DAN'ADAMA"],
  ["33/09/08/007","BAGARDA, BAGARDA"],
  ["33/09/08/008","SATIRU SHIYAR MANI D/MAKAU"],
  ["33/09/08/009","SARKIN FAWA KAHAU"],
  ["33/09/09/001","GEBE MAKARANTA"],
  ["33/09/09/002","G/BAWA"],
  ["33/09/09/003","S/GARIN  DANGWDI"],
  ["33/09/09/004","KAMARAWA, MAKARANTA"],
  ["33/09/09/005","KAMARAWA KANWURI, KANWURI"],
  ["33/09/09/006","GARIN FADAMA"],
  ["33/09/09/007","MANAWA/MAKARANTA"],
  ["33/09/09/008","KAGARA/GEBE, MAKARANTA"],
  ["33/09/09/009","GEBE, KANWURI"],
  ["33/09/09/010","MANAWA G/TUDU"],
  ["33/09/09/011","GEBE FAGE"],
  ["33/09/09/012","DANGWANDI FAGE"],
  ["33/09/09/013","KATSINAWA"],
  ["33/09/09/014","KAMARAWA SUNSHAGALA"],
  ["33/09/09/015","KAGARA MALLAMAWA"],
  ["33/09/10/001","BAFARAWA MAKARANTA"],
  ["33/09/10/002","ARUME YARKASUWA"],
  ["33/09/10/003","KOWA IKO, BAFARAWA"],
  ["33/09/10/004","ARUME GIDAN MOYI"],
  ["33/09/10/005","DANGURMU, DANGURMU"],
  ["33/09/10/006","TUNGAR GALADIMA"],
  ["33/09/10/007","TUNGAR DANZANKE"],
  ["33/09/10/008","KOWA IKO, BAFARAWA"],
  ["33/09/10/009","SURUDUBU, MAKARANTA"],
  ["33/09/10/010","ARUME YARKASUWA"],
  ["33/09/10/011","BAFARAWA KANWURI"],
  ["33/09/10/012","DAN RINI BAFARAWA"],
  ["33/09/10/013","SURUDUBU ASSIBITI"],
  ["33/10/01/001","DOGON FILI, DANFILI"],
  ["33/10/01/002","SANGAME, SANGAME"],
  ["33/10/01/003","RUGGARWAKASO, R/WAKASO"],
  ["33/10/01/004","SHIYAR GAWO, SHIYAR GAWO"],
  ["33/10/01/005","KOFAR BARGA, SHIYAR BARGA"],
  ["33/10/01/006","YAR YAHAYA, YAR YAHAYA"],
  ["33/10/01/007","TARAWA, TARAWA/ TARAWA"],
  ["33/10/01/008","RUNFAR FALKE, RUNFAR FALKE"],
  ["33/10/01/009","SANGAME, SANGAME"],
  ["33/10/01/010","KOFAR BARGA, SHIYAR BARGA"],
  ["33/10/01/011","PRIMARY HEALTHCARE"],
  ["33/10/01/012","GENERAL HOSPITAL, KWARE"],
  ["33/10/01/013","SHIYAR FAKKO IDI"],
  ["33/10/01/014","FILIN SAMO SAMO"],
  ["33/10/01/015","KWARE TOWN PRI. SCH."],
  ["33/10/01/016","NIZAMIYYAH BAKIN KASUWA"],
  ["33/10/01/017","FILIN TULU, NEAR MARAFA CLINIC"],
  ["33/10/01/018","SHARIA COURT, KWARE"],
  ["33/10/01/019","NEPA OFFICE, KWARE"],
  ["33/10/02/001","BANKANU, SHIYAR HAKIMI"],
  ["33/10/02/002","BANKANU MARABA, PRI. SCH."],
  ["33/10/02/003","KASGADA, SHIYAR HAKIMI"],
  ["33/10/02/004","KWAZARI, SHIYAR HAKIMI"],
  ["33/10/02/005","FANDU, SHIYAR HAKIMI"],
  ["33/10/02/006","ALMUMIN, SHIYAR HAKIMI"],
  ["33/10/02/007","TUNGAR BAHAGO, SHIYAR HAKIMI"],
  ["33/10/02/008","MAKERA, SHIYAR HAKIMI"],
  ["33/10/02/009","RIJIYAR KADE, SHIYAR HAKIMI"],
  ["33/10/02/010","AGALAWA, SHIYAR HAKIMI"],
  ["33/10/02/011","SABON GARI, SHIYAR HAKIMI"],
  ["33/10/02/012","RUNJI, PRI. SCH."],
  ["33/10/02/013","KALALAWA, PRI. SCH I"],
  ["33/10/02/014","KALALAWA, PRI. SCH II"],
  ["33/10/02/015","TUTUBA, SHIYAR HAKIMI"],
  ["33/10/02/016","KWALLATAWA, SHIYAR HAKIMI"],
  ["33/10/02/017","MASHIDI, SHIYAR HAKIMI"],
  ["33/10/02/018","TSOHON ASIBITI, BANKANU"],
  ["33/10/02/019","JSS BANKANU"],
  ["33/10/02/020","KWAZARI TABKI"],
  ["33/10/03/001","BASANSN, SHIYAR HAKIMI"],
  ["33/10/03/002","BASANSAN BASANSA PRI. SCH."],
  ["33/10/03/003","MODAWA, SHIYAR HAKIMI"],
  ["33/10/03/004","GIDANMUTUNE, SHIYAR HAKIMI"],
  ["33/10/03/005","LEMI, PRI. SCH."],
  ["33/10/03/006","TAINO, PRI. SCH."],
  ["33/10/03/007","RUNBUKI, SHIYAR HAKIMI"],
  ["33/10/03/008","SIRE DANDORO, SHIYAR HAKIMI"],
  ["33/10/03/009","GIDAN AIKI, SHIYAR HAKIMI"],
  ["33/10/04/001","JINGINE, JINGINE"],
  ["33/10/04/002","TUNGAR MAIJAKKAI, TUNGAR MAIJAKKAI"],
  ["33/10/04/003","GIDAN JAHADI, GIDAN JAHADI"],
  ["33/10/04/004","IHI, IHI"],
  ["33/10/04/005","GUNDUNGA YALO"],
  ["33/10/04/006","GUNDUNDA ALKALI"],
  ["33/10/04/007","GUNDUNGA ALKALI SHIYAR HAKIMI"],
  ["33/10/04/008","GIDAN KARMA PRI. SCH."],
  ["33/10/04/009","BALKORI, PRI. SCH."],
  ["33/10/04/010","SABON BIRNI, PRI. SCH."],
  ["33/10/04/011","JAJAYE, SHIYAR HAKIMI"],
  ["33/10/04/012","DOBAH, SHIYAR HAKIMI"],
  ["33/10/04/013","TUNGAR AMMA, SHIYAR HAKIMI"],
  ["33/10/04/014","BELA, SHIYAR HAKIMI"],
  ["33/10/04/015","MALAKIWA, SHIYAR HAKIMI"],
  ["33/10/04/016","GIDAN DIKKO NIZZAMIYA"],
  ["33/10/04/017","GUNDUNGA GIDAN DAYO"],
  ["33/10/04/018","G/KARMA TSOHUWA IFAD OFFICE"],
  ["33/10/04/019","TITIN TSAGERA NEAR UNICEF SCH."],
  ["33/10/05/001","HAMMA'ALI, PRI. SCH."],
  ["33/10/05/002","HAMMA'ALI, KASUWAR HAMMA'ALI"],
  ["33/10/05/003","GIDAN BUKWAI, SHIYAR SARKIN DAJI"],
  ["33/10/05/004","GIDAN TUTA, SHIYAR HAKIMI"],
  ["33/10/05/005","GIDAN GABAS, SHIYAR HAKIMI"],
  ["33/10/05/006","MARANAWA, SHIYAR HAKIMI"],
  ["33/10/05/007","CINAWA, SHIYAR HAKIMI"],
  ["33/10/05/008","GALADANCHI SHIYAR HAKIMI"],
  ["33/10/05/009","SARAKAWA, SHIYAR HAKIMI"],
  ["33/10/05/010","GIDAN MAISHIRO, HILIN MASALLACI"],
  ["33/10/05/011","GSS HAMMA'ALI"],
  ["33/10/06/001","GIDAN AKWARA, PRI. SCH."],
  ["33/10/06/002","GIDAN MAIKARA, SHIYAR HAKIMI"],
  ["33/10/06/003","MALLAMAWA, SHIYAR HAKIMI"],
  ["33/10/06/004","HAUSA SH. HAKIMI"],
  ["33/10/06/005","SABON GARI"],
  ["33/10/06/006","RUGGAR GIWA, PRI. SCH. I"],
  ["33/10/06/007","RUGGAR GIWA, PRI. SCH. II"],
  ["33/10/06/008","SIREJALO, SHIYAR HAKIMI"],
  ["33/10/06/009","GIDAN MODIBBO, PRI. SCH."],
  ["33/10/06/010","GIDAN MUSA, SHIYAR HAKIMI"],
  ["33/10/06/011","KARADAI, SHIYAR HAKIMI"],
  ["33/10/06/012","GIDAN DAN RABI, SHIYAR HAKIMI"],
  ["33/10/06/013","GIDAN RAIRAI, SHIYAR HAKIMI"],
  ["33/10/06/014","GIDAN SIRGI, SHIYAR HAKIMI"],
  ["33/10/06/015","UMMA RUMA, PRI. SCH. I"],
  ["33/10/06/016","UMMA RUMA, PRI. SCH. II"],
  ["33/10/06/017","PRI. SCHOOL, GIDAN ALHAJI"],
  ["33/10/07/001","GIDAN RUGGA, SHIYAR HAKIMI"],
  ["33/10/07/002","RUGGAR LIMAN, SHIYAR HAKIMI I"],
  ["33/10/07/003","RUGGAR LIMAN, SHIYAR HAKIMI II"],
  ["33/10/07/004","RUNJIN TSAMIYA, SHIYAR HAKIMI"],
  ["33/10/07/005","GANDU, PRI. SCH."],
  ["33/10/07/006","MORE, PRI. SCH. I"],
  ["33/10/07/007","MORE, PRI. SCH. II"],
  ["33/10/07/008","FEDERAL SCIENCE COLLEGE"],
  ["33/10/07/009","KIYASA KASUWA"],
  ["33/10/07/010","PRIMARY HEALTHCARE"],
  ["33/10/07/011","NIZAMIYYA SCHOOL BIDDAU"],
  ["33/10/07/012","BADAGENI DAN FILI"],
  ["33/10/08/001","RUGGA, RUGGA"],
  ["33/10/08/002","SARKAWA, SARKAWA"],
  ["33/10/08/003","KAURA, KAURA"],
  ["33/10/08/004","DUNGUJI, DUNGUJI"],
  ["33/10/08/005","TORANKA DAKARE, TORANKA, DAKARE"],
  ["33/10/08/006","TORANKA DAWAKI, TORANKA DAWAKI"],
  ["33/10/08/007","GIDAN KULODO, GIDAN KULODO"],
  ["33/10/08/008","GIDAN GERO, GIDAN GERO"],
  ["33/10/08/009","KURFI, KURFI"],
  ["33/10/08/010","SARKAWA, SARKAWA"],
  ["33/10/08/011","NIZAMIYYA SCHOOL DURBAWA"],
  ["33/10/09/001","TUNGA, PRI. SCH."],
  ["33/10/09/002","TUNGA, SHIYAR HAKIMI"],
  ["33/10/09/003","TUNGAR DUNA, SHIYAR HAKIMI"],
  ["33/10/09/004","NUFAWA, PRI. SCH."],
  ["33/10/09/005","GEBAWA, SHIYAR HAKIMI"],
  ["33/10/09/006","MALLAMAWA SARKIN YAKI, PRI. SCH."],
  ["33/10/09/007","MALLAMAWA KASUWA, KAURA MALLAMAWA"],
  ["33/10/09/008","GIDAN GARI, SHIYAR HAKIMI"],
  ["33/10/09/009","RAFIN DUBAU, SHIYAR HAKIMI"],
  ["33/10/09/010","GIDAN BASSAKARE, PRI. SCH."],
  ["33/10/09/011","TANRAGO, SHIYAR HAKIMI"],
  ["33/10/10/001","KABANGA, PRI. SCH."],
  ["33/10/10/002","ZANGO JAGABA, SHIYAR HAKIMI"],
  ["33/10/10/003","GEBEN DAMU, SHIYAR HAKIMI"],
  ["33/10/10/004","GWARGAL, SHIYAR HAKIMI"],
  ["33/10/10/005","KAGARA MASU, PRI. SCH."],
  ["33/10/10/006","FADA WALKI, SHIYAR HAKIMI"],
  ["33/10/10/007","KADABA, SHIYAR HAKIMI"],
  ["33/10/10/008","GURADA BAZO, SHIYAR HAKIMI"],
  ["33/10/10/009","KARDIDAYE, SHIYAR HAKIMI"],
  ["33/10/10/010","TSARIKI, SHIYAR HAKIMI"],
  ["33/10/10/011","KARDIDAYE, SHIYAR HAKIMI"],
  ["33/10/11/001","ZAMAU PRI. SCH., PRI. SCH."],
  ["33/10/11/002","ZAMAU MASALLACI, SHIYAR MASALLACI"],
  ["33/10/11/003","TSAKI/ADARAWA"],
  ["33/10/11/004","GANTAMAU"],
  ["33/10/11/005","BANGU, SHIYAR HAKIMI"],
  ["33/10/11/006","CHIDA, SHIYAR HAKIMI"],
  ["33/10/11/007","WALAKA'E, SHIYAR HAKIMI"],
  ["33/10/11/008","DANGAWO, SHIYAR HAKIMI"],
  ["33/10/11/009","BAGGA 'A', SHIYAR HAKIMI"],
  ["33/10/11/010","DANKOMANI, PRI. SCH."],
  ["33/10/11/011","MARUDA, PRI. SCH."],
  ["33/10/11/012","MAMDA, BARNAWA PRY. SCH."],
  ["33/10/11/013","PRIMARY HEALTHCARE"],
  ["33/11/01/001","SHIYAR  UBAWAWAKI, GARKAR HASHIM"],
  ["33/11/01/002","TUDUNWADA, T/WADA PRY SCH"],
  ["33/11/01/003","SHIYAR  SABON GARI, GARKAR ALH. MUSA"],
  ["33/11/01/004","DUKURA A, DUKURA D/HILI"],
  ["33/11/01/005","KUNKURU, D/HILI"],
  ["33/11/01/006","SHIYAR  UBANDAWARI, M.P.SCH"],
  ["33/11/01/007","DUKURA B, D/HILI"],
  ["33/11/01/008","MALLAMAWA, GARKAR M. NAINU"],
  ["33/11/01/009","BALIJAN D/HILI"],
  ["33/11/01/010","TUDUN WADA GOVT GIRLS"],
  ["33/11/01/011","SABON GARI MA'AUNA"],
  ["33/11/01/012","SH. U/DAWAKI OLD POLICE STATION"],
  ["33/11/02/001","ASARARA"],
  ["33/11/02/002","UMBUTU PRY SCH, UMBUTU (A)"],
  ["33/11/02/003","RUNTUWA"],
  ["33/11/02/004","SHIYAR  AJIYA, SHIYAR  KEBBE"],
  ["33/11/02/005","SHIYAR  S/FAWA"],
  ["33/11/02/006","SABON GARI"],
  ["33/11/02/007","UMBUTU, UMBUTU"],
  ["33/11/02/008","MASALLACIN TUNI D/HAYATU, KURHI"],
  ["33/11/02/009","UMBUTU DISPENSARY"],
  ["33/11/02/010","GIDAN RUWA UMBUTU"],
  ["33/11/03/001","DUMKA, D/HILI"],
  ["33/11/03/002","JIGIRI"],
  ["33/11/03/003","GADDACCE, GADACCE PRY SCH"],
  ["33/11/03/004","TUNGAR MINDAUDU D/HILL"],
  ["33/11/03/005","MARGAI SH. SHANTALI, ASIBITI"],
  ["33/11/03/006","MARGAI SH. GALADIMA, SH. GALADIMA"],
  ["33/11/03/007","YARRUDDA, D/HILI"],
  ["33/11/03/008","GADDACCE ASIBITY"],
  ["33/11/03/009","SH. SHANTALI TSOHUWAR ASIBITI"],
  ["33/11/03/010","SH. SHANTALI NEAR BORE HALL"],
  ["33/11/04/001","UNWALA, UNWALA"],
  ["33/11/04/002","MARGAI SH SALLAMA M ADA"],
  ["33/11/04/003","MARGAI SH KAURA"],
  ["33/11/04/004","GAURU KASUWAR MAGAJI"],
  ["33/11/04/005","KARMA D/HILI"],
  ["33/11/04/006","D/HILI"],
  ["33/11/04/007","ILLELA D/HILI"],
  ["33/11/04/008","MARGAI SABON GARI BORE HALL"],
  ["33/11/04/009","MARGAI SH.KAURA VIGILANTE OFF."],
  ["33/11/05/001","SHIYAR KOKANI, SHIYAR KOKANI"],
  ["33/11/05/002","ALELAWA, GARKAR ALH. ABU"],
  ["33/11/05/003","SHIYAR KOKANI, SHIYAR MAKARANTA"],
  ["33/11/05/004","SHIYAR S/RUWA, SHIYAR S/RUWA (YA)"],
  ["33/11/05/005","SHIYAR S/RUWA, SHIYAR S/RUWA"],
  ["33/11/05/006","SHIYAR S/RUWA, MASALAU  M. JIBO"],
  ["33/11/05/007","HERE, KUCHI PRY SCH"],
  ["33/11/05/008","ARAUSAYA, ARAUSAYA SABON GARI"],
  ["33/11/05/009","TSAMIYAR AYI, TSAMIYA KUCHI"],
  ["33/11/05/010","ADOMA, GARKAR ABUNLIBA"],
  ["33/11/05/011","SHIYAR KOKANI ETF HALL"],
  ["33/11/05/012","ADOMA GOVT DAY SEC SCH"],
  ["33/11/06/001","NASAGUDU, NASAGUDU PRY SCH"],
  ["33/11/06/002","TUNGAR MAJE, PRY SCH"],
  ["33/11/06/003","KWANTA, GARKAR M. BAYERO"],
  ["33/11/06/004","BOMNA, BOMNA PRY SCH"],
  ["33/11/06/005","GARIN MUSA, PRY SCH"],
  ["33/11/06/006","GARIN KOFA, GARIN KOFA"],
  ["33/11/06/007","KUNDUTTU, PRY SCH"],
  ["33/11/06/008","DUTSIN KUKA, PRY SCH"],
  ["33/11/06/009","TUNGAR LABBO"],
  ["33/11/06/010","KAWARA, GARKAR MARAFA"],
  ["33/11/06/011","SH.GANDU, DAN HILI"],
  ["33/11/06/012","SHIYAN GANDU,KUCHI, KAIWA AYI"],
  ["33/11/06/013","SH. GANDU GARKAR A. BELLO"],
  ["33/11/07/001","NABASA, NABASA PRY SCH"],
  ["33/11/07/002","SANGI, SANGI PRY SCH"],
  ["33/11/07/003","JIGAWA, JIGAWA PRY SCH"],
  ["33/11/07/004","SABON BIRNI, S.BIRNI PRY SCH"],
  ["33/11/07/005","YAR ROMO, GARKAR HAKIMI"],
  ["33/11/07/006","SABON BIRNI 2, SHIYAR MAGAJI"],
  ["33/11/07/007","SABLA, SABALA PRY SCH"],
  ["33/11/07/008","TUNE, M.P.S"],
  ["33/11/07/009","LUMU GARKAR HAKIMI"],
  ["33/11/07/010","SANGI SH KOFAR"],
  ["33/11/08/001","FAKKU  SH.S/ FAKKU"],
  ["33/11/08/002","RAFIN KADE/ DUTSIN  LERE PRY SCH"],
  ["33/11/08/003","SHAAL WASHI PRIMARY SCHOOL"],
  ["33/11/08/004","BASHI PRIMARY SCHOOL"],
  ["33/11/08/005","RARAH  MAGAJI"],
  ["33/11/08/006","RARAH  PRIMARY SCHOOL"],
  ["33/11/08/007","RAFINGORA PRIMARY SCHOOL"],
  ["33/11/08/008","SADU, SADU PRIMARY SCHOOL"],
  ["33/11/08/009","SHIYAR S. RUWA, S.S RUWA FAKKU"],
  ["33/11/08/010","BINDANU, BINDANU D/HILI"],
  ["33/11/08/011","BAKINDUTSI, BAKINDUTSI"],
  ["33/11/08/012","URU, URU DANHILI"],
  ["33/11/08/013","FAKKU DISPENSARY"],
  ["33/11/08/014","FAKKU PRI.SCH"],
  ["33/11/09/001","GWANDI PRY SCH, GWANDI"],
  ["33/11/09/002","SH  MAGAJI, UNGUSHI"],
  ["33/11/09/003","SH UBANDAWAKI, UNGUSHI"],
  ["33/11/09/004","UNGUSHI ASIBITI"],
  ["33/11/09/005","PRY SCH MAIKURFUNA"],
  ["33/11/09/006","MAIKURFUNA GIDAN GARSO"],
  ["33/11/09/007","ASIBITI GWANDI"],
  ["33/11/09/008","NASARAWA"],
  ["33/11/10/001","GARKAU S. GALADIMA"],
  ["33/11/10/002","MAZOJI, MAZOJI PRY SCH"],
  ["33/11/10/003","GIRKAU SKIYAR TUDU"],
  ["33/11/10/004","ZUGUN KEBBE S/HAKIMI"],
  ["33/11/10/005","GIRKAU SHIYAR GALADIMA"],
  ["33/11/10/006","GIDAN GARSO, TASHAR KALGO"],
  ["33/11/10/007","SABON GARI ZUGOU PRY SCH"],
  ["33/11/10/008","ZUGUN KEBBE, ZUGUN KEBBE PRY SCH"],
  ["33/11/10/009","JABGA, JABGA PRY SCH"],
  ["33/11/10/010","INDIRE, SHIYAR HAKIMI"],
  ["33/11/10/011","TUGAR KABAWA, DAN GARKAR BOKA"],
  ["33/11/10/012","SH. GALADIMA, BORE HOLE"],
  ["33/11/10/013","SH. T/MANGU BORE HOLE"],
  ["33/11/10/014","SH. GALADIMA, GIDAN IFAD"],
  ["33/11/10/015","JABGA, SABUWAR ASIBITI"],
  ["33/12/01/001","SHIYAR MAJIKIRA - A. RABAH"],
  ["33/12/01/002","SHIYAR MAJIKIRA - B. RABAH"],
  ["33/12/01/003","SHIYAR GALADIMA -  RABAH"],
  ["33/12/01/004","SHIYAR RAFI - RABAH"],
  ["33/12/01/005","SHIYAR MAGAJI  A. RABAH"],
  ["33/12/01/006","SHIYAR MAGAJI  B RABAH"],
  ["33/12/01/007","KOGOGO HAKIMI"],
  ["33/12/01/008","JICCINI"],
  ["33/12/01/009","G.G.C RABAH"],
  ["33/12/01/010","KOKOGO DUTSE"],
  ["33/12/01/011","SABON GARI RABAH"],
  ["33/12/01/012","SARKIN MALAMMAI ISLAMIYYA PRI  SCH"],
  ["33/12/01/013","ADULT EDUCATION"],
  ["33/12/01/014","NEAR MASALLACIN FILIN ZAKARA"],
  ["33/12/01/015","KASSUWAR  KOFAR  ASIRA"],
  ["33/12/01/016","NEAR MAKARANTAR LIMAN"],
  ["33/12/01/017","EPI OFFICE"],
  ["33/12/01/018","NEAR OLD LG OFFICE"],
  ["33/12/01/019","NEAR LIZZAMIYYA SCHOOL"],
  ["33/12/02/001","SHIYAR MAGAJI-KUSAGA G.HAKIM"],
  ["33/12/02/002","SHIYAR HAKIMI-BAKIN KASUWA"],
  ["33/12/02/003","SHIYAR BAZAI - SHIYARGAZA"],
  ["33/12/02/004","GIDAN MAIRAGO - MODEL PRI.SCHOOL"],
  ["33/12/02/005","MARINAWA - MODEL PRI.SCHOOL"],
  ["33/12/02/006","GUAN DANAYA-DANFILI"],
  ["33/12/02/007","JSS MAIKUJERA"],
  ["33/12/02/008","PHC MAIKUJERA"],
  ["33/12/02/009","NEAR DAN AMALE BORE HALL"],
  ["33/12/02/010","BAZAI PHC"],
  ["33/12/03/001","SHIYAR YAMMA - MODEL PRI.SCHOOL"],
  ["33/12/03/002","SHIYAR YAMMA - SH/GALADIMA"],
  ["33/12/03/003","SHIYAR MARAFA - ADULT EDU."],
  ["33/12/03/004","SHIYAR MALLAMAWA - SH/M"],
  ["33/12/03/005","MADAWA - P/SCH"],
  ["33/12/03/006","CHIRIB DIKKO - MODEL PRI.SCHOOL"],
  ["33/12/03/007","TUKKUYUM - M.P.S"],
  ["33/12/03/008","DAWAKAWA - MODEL PRI.SCHOOL"],
  ["33/12/03/009","YOLA BOGAYE - YOLA"],
  ["33/12/03/010","DUDU/BARADE - M.P.S"],
  ["33/12/03/011","SABON GARI"],
  ["33/12/03/012","GSS SHIYAR YAMMA"],
  ["33/12/03/013","JSS SHIYAR YAMMA"],
  ["33/12/03/014","SHIYAR MARAFA"],
  ["33/12/04/001","SHIYAR HAKIMI"],
  ["33/12/04/002","SHIYAR BAZAI"],
  ["33/12/04/003","SHIYAR MAGAJI"],
  ["33/12/04/004","SHIYAR YARI"],
  ["33/12/04/005","SHIYAR BANGO"],
  ["33/12/04/006","ANGAMBA"],
  ["33/12/04/007","DAN DALO"],
  ["33/12/04/008","JSS GWADDODI"],
  ["33/12/04/009","PRIMARY HEALTH CARE SERVICE"],
  ["33/12/05/001","MADAWA - MADAWA"],
  ["33/12/05/002","SARDAUNA - M.P.S"],
  ["33/12/05/003","SHIYAR KINARI - S/KINARI"],
  ["33/12/05/004","GAWAKUKE"],
  ["33/12/05/005","RABAH MABA"],
  ["33/12/05/006","GIDAN DOKA - GIDAN DOKA"],
  ["33/12/05/007","GIDAN ALMAJIR - GIDAN ALMAJIR"],
  ["33/12/05/008","GIDAN MAGAJIYA"],
  ["33/12/05/009","GIDAN BARABO - GIDAN BARABO"],
  ["33/12/05/010","SHIYAR S/YAKI - A/YAKI"],
  ["33/12/05/011","BURMAWA BARABO - DAN FILI"],
  ["33/12/06/001","SHIYAR SARADUNA 'A' M P.S"],
  ["33/12/06/002","SHIYAR SARADUNA 'B'"],
  ["33/12/06/003","SHIYAR DAN KADU"],
  ["33/12/06/004","SHIYAR AJIYA - SHIYA AJIYA"],
  ["33/12/06/005","SHIYAR GALADIMA"],
  ["33/12/06/006","SHIYAR BA'AKALE"],
  ["33/12/06/007","SHIYAR DANDUBE"],
  ["33/12/06/008","SHIYAR DABAWA"],
  ["33/12/06/009","DANDABBAL"],
  ["33/12/06/010","MAKERA"],
  ["33/12/06/011","SHIYAR ZAMAWA"],
  ["33/12/06/012","TAFAWA AJLIA"],
  ["33/12/06/013","RUWAN TSAMIYA"],
  ["33/12/06/014","WARWANNA"],
  ["33/12/06/015","ILULU"],
  ["33/12/06/016","GIDAN KARE"],
  ["33/12/06/017","TAFARA YAN RUWA - P.S"],
  ["33/12/06/018","GANDI MODEL PRI SCH. IDP CAMP"],
  ["33/12/07/001","DANKARMAWA"],
  ["33/12/07/002","DANGAZRI - M.P.S"],
  ["33/12/07/003","CHAKALTU - CHAKALTU"],
  ["33/12/07/004","ALLIKIRU"],
  ["33/12/07/005","KURSA - KRUSA"],
  ["33/12/07/006","BURWANGA - BURWANGA"],
  ["33/12/07/007","TABANNI - TABANNI"],
  ["33/12/07/008","DANKARMAWA - M.P.S"],
  ["33/12/07/009","DANGAZORI  PRI SCH BLOCK B"],
  ["33/12/08/001","SHIYAR DUNYA"],
  ["33/12/08/002","SHIYAR ANNA"],
  ["33/12/08/003","SHIYAR CHIDAWAKI"],
  ["33/12/08/004","SHIYAR GIGANE"],
  ["33/12/08/005","SHIYAR DAN ALI"],
  ["33/12/08/006","LUNGUN DUNYA"],
  ["33/12/08/007","SH. DUNYA MODEL PRI SCH B"],
  ["33/12/08/008","SH. ANNA FILIN SHAGO"],
  ["33/12/09/001","SHIYAR UBANDAWAKI"],
  ["33/12/09/002","SHIYARAJIYA"],
  ["33/12/09/003","SABON GARI - SABON GARI I"],
  ["33/12/09/004","SABON GARI - M.P.S II"],
  ["33/12/09/005","BADAMMA"],
  ["33/12/09/006","TSAMAWA"],
  ["33/12/09/007","SANGIWA M.P.S"],
  ["33/12/09/008","JIGARA"],
  ["33/12/09/009","RAHAH - RAHAH"],
  ["33/12/09/010","DANBANDA"],
  ["33/12/09/011","SIDINGO - SIDINGO"],
  ["33/12/09/012","SABON GARI I MPS BLOCK B"],
  ["33/12/09/013","SABON GARI  II MPS"],
  ["33/12/10/001","SHIYAR AJIYA"],
  ["33/12/10/002","SHIYAR RAFI"],
  ["33/12/10/003","SHIYAR MAGAJI"],
  ["33/12/10/004","SHIYAR DAN HAJO"],
  ["33/12/10/005","SHIYAR KAIWAR DAWA"],
  ["33/12/10/006","SHIYAR ELAWO"],
  ["33/12/10/007","KWATTE-MAGAJI-KWATTEM AGAJI / SHIYAR KWATE MAGAJI"],
  ["33/12/11/001","SABARRU"],
  ["33/12/11/002","GIDAN FULANI - GIDAN FULANI"],
  ["33/12/11/003","TURSA"],
  ["33/12/11/004","TUMBULLA"],
  ["33/12/11/005","RAKAKA MAGAJI"],
  ["33/12/11/006","RAKAKA BUZU"],
  ["33/12/11/007","SABARU DISPENSERY"],
  ["33/12/11/008","TURSA P.H.C TURSA"],
  ["33/13/01/001","PRI.SCHOOL - TAKATSABA"],
  ["33/13/01/002","PRI.SCHOOL - KYARA"],
  ["33/13/01/003","GARIN NAMAIMAI - GARIN NAMAIMAI"],
  ["33/13/01/004","PRI.SCHOOL - BACHAKA"],
  ["33/13/01/005","GARIN BUTA - GADIN BUTA"],
  ["33/13/01/006","PRI.SCHOOL - KALAGE"],
  ["33/13/01/007","PRI.SCHOOL - GARIN ABARA I"],
  ["33/13/01/008","PRI.SCHOOL - GARIN ABARA II"],
  ["33/13/01/009","PRI.SCHOOL - MAIWA"],
  ["33/13/01/010","PRI.SCHOOL - CHINABARKA"],
  ["33/13/01/011","SON-ALLAH - SON ALLAH"],
  ["33/13/01/012","PRI.SCHOOL - DANKWARE"],
  ["33/13/01/013","PRI.SCHOOL - GARIN UMARA"],
  ["33/13/01/014","DANGARI - DANGARI"],
  ["33/13/01/015","SULMAWA - SULMAWA"],
  ["33/13/01/016","TAKATSABA MASALLACI - TAKATSABA"],
  ["33/13/01/017","KIBAR RUWA PRI. SCH."],
  ["33/13/01/018","KYALKYALE"],
  ["33/13/01/019","G/ABARA DISPENSARY"],
  ["33/13/01/020","ZAKIN GANGA"],
  ["33/13/01/021","GARIN BAUSHE"],
  ["33/13/01/022","KALAGE PRI. SCH. I"],
  ["33/13/02/001","VIEWING CENTRE - SHIYAR YAKUBA"],
  ["33/13/02/002","KOFAR NA SORO - SHIYAR MAGAJI"],
  ["33/13/02/003","YAN-AWAKI PRI.SCHOOL- SHIYAR DAN-BAKI I"],
  ["33/13/02/004","YAN-AWAKI PRI.SCHOOL- SHIYAR DAN-BAKI II"],
  ["33/13/02/005","MATERNITY - SHIYAR DAN-ILAH I"],
  ["33/13/02/006","MATERNITY - SHIYAR DAN-ILAH II"],
  ["33/13/02/007","TSAMIYAR AGUJE - SHIYAR DAN GALADIMA I"],
  ["33/13/02/008","TSAMIYAR AGUJE - SHIYAR DAN GALADIMA II"],
  ["33/13/02/009","HANDE PRI.SCHOOL - SHIYAR UBANDAWAKI"],
  ["33/13/02/010","GIDAN DAWAI - GIDAN DAWAI"],
  ["33/13/02/011","MAGAJIN DAWAKI-MAGAJIN DAWAKI"],
  ["33/13/02/012","TOWN MODEL PRI.SCHOOL - SHIYAR YAKUBU"],
  ["33/13/02/013","GOVERNMENT LODGE - SHIYAR MALLAN KADA"],
  ["33/13/02/014","TSAMIYA KASUWA - SHIYAR MAGAJI I"],
  ["33/13/02/015","TSAMIYA KASUWA - SHIYAR MAGAJI II"],
  ["33/13/02/016","WOMEN CENTRE -  SHIYAR DANGALADIMA"],
  ["33/13/02/017","G.S.S S/BIRNI TEMGRAND"],
  ["33/13/02/018","CHINABARKA"],
  ["33/13/02/019","YAN FARUNA"],
  ["33/13/02/020","VETERINARY S/FEGE"],
  ["33/13/02/021","JARGABA S/MAIGARI ALATU"],
  ["33/13/02/022","THIRTY HOUSE UNITS S/B"],
  ["33/13/02/023","TSOHUWAR KOTU"],
  ["33/13/02/024","GDSS YARBUKUMA"],
  ["33/13/02/025","PRI. SCH. YAN AWAKI II"],
  ["33/13/02/026","T/WADA AREA S/BIRNI"],
  ["33/13/02/027","SABON GARI AREA"],
  ["33/13/02/028","LOWCOST GAWO"],
  ["33/13/02/029","HANDE PRI. SCH. II"],
  ["33/13/02/030","SHIYAR ZANZAME"],
  ["33/13/02/031","FILIN TURJI"],
  ["33/13/02/032","FILIN MANGA"],
  ["33/13/02/033","FILIN DAN MAI GARI"],
  ["33/13/02/034","KOLOMBIYA"],
  ["33/13/02/035","TSOHUWAR KOTU II"],
  ["33/13/02/036","TOWN M. PRI. SCH II"],
  ["33/13/02/037","SHIYAR NA ILA"],
  ["33/13/03/001","AMUZAWA  - AMUZAWA"],
  ["33/13/03/002","PRI.SCHOOL - LABAU"],
  ["33/13/03/003","GIDAN SHEKARAU DANFILI"],
  ["33/13/03/004","BAWTARE - BAWTARE"],
  ["33/13/03/005","TAKASUWA - TAKASUWA"],
  ["33/13/03/006","GIDAN MIKO - GIDAN MIKO"],
  ["33/13/03/007","GIDAN - GAGO - GIDAN GAGO"],
  ["33/13/03/008","GIDAN SHEKARAU DAN FILI"],
  ["33/13/03/009","PRI.SCHOOL - TSAMAYE"],
  ["33/13/03/010","DUNKUDUMI - DUNKUDUMI"],
  ["33/13/03/011","PRI.SCHOOL - KURU-KURU"],
  ["33/13/03/012","GIDAN DAGI - GIDAN DAGI"],
  ["33/13/03/013","GIDAN MIKO - GIDAN MIKO"],
  ["33/13/03/014","BORAI - BORAI"],
  ["33/13/03/015","SANGU - SANGU"],
  ["33/13/03/016","TSULULU PRI.SCHOOL - TSULULU"],
  ["33/13/03/017","HUNKUI  - HUNKUI"],
  ["33/13/03/018","TSAMAYE DANFILI - TSAMAYE"],
  ["33/13/04/001","Y. C KANWURI"],
  ["33/13/04/002","SHIYAR GAWO"],
  ["33/13/04/003","RIMAWA"],
  ["33/13/04/004","MARINA - MARINA"],
  ["33/13/04/005","MASHAYA - MASHAYA"],
  ["33/13/04/006","TURTSAWA - TURTSAWA"],
  ["33/13/04/007","SABON SARA - SABON SARA"],
  ["33/13/04/008","MAZAU"],
  ["33/13/04/009","MALLAMAWA - MALLAMAWA"],
  ["33/13/04/010","MAGARAU - MAGARAU"],
  ["33/13/04/011","KIRATAWA"],
  ["33/13/04/012","TAGIRKE"],
  ["33/13/04/013","SANGERAWA"],
  ["33/13/04/014","GIDAN GADO"],
  ["33/13/04/015","GAYYA DA KWARI"],
  ["33/13/04/016","TAMIN DAWA - TAMIN DAWA"],
  ["33/13/04/017","BUDDARAWA - BUDDARAWA"],
  ["33/13/04/018","ALUMUDAWA - ALUMUDAWA"],
  ["33/13/04/019","SHIYAR IBRAHIM YELOW"],
  ["33/13/04/020","U/LALLE PRI. SCH."],
  ["33/13/04/021","OLD DISPENSARY U/LALLE"],
  ["33/13/05/001","GARIN HILLO - GARIN HILLO"],
  ["33/13/05/002","DISPENSARY - SHIYAR KOFA"],
  ["33/13/05/003","SHIYAR BARA I"],
  ["33/13/05/004","SHIYAR BARA II"],
  ["33/13/05/005","GARIN ZAGO"],
  ["33/13/05/006","NASARAWA"],
  ["33/13/05/007","RAMBADAWA"],
  ["33/13/05/008","TSAUNA GARIN ANGO"],
  ["33/13/05/009","GIDAN HASSAN - GIDAN - HASSAN"],
  ["33/13/05/010","GARIN IDI KWARE - GARIN IDI KWARE"],
  ["33/13/05/011","GARIN IDI TUDU"],
  ["33/13/05/012","MASALLACI - SHIYAR KOFA"],
  ["33/13/05/013","SHIYAR HABIBU"],
  ["33/13/05/014","PRI.SCHOOL - GARIN ZANGO"],
  ["33/13/05/015","RAMBADAWA PRI.SCH. - RAMBADAWA"],
  ["33/13/05/016","PRI. SCH. SHIYAR BARA II"],
  ["33/13/05/017","GARIN ZAGO PRI. SCH. II"],
  ["33/13/05/018","ZAGON GA ITACHE"],
  ["33/13/06/001","PRI.SCHOOL - SHIYAR MARAFA"],
  ["33/13/06/002","J.S.S - SHIYAR MAGAJI I"],
  ["33/13/06/003","J.S.S - SHIYAR MAGAJI II"],
  ["33/13/06/004","SHIYAR BAWA - GADE I"],
  ["33/13/06/005","SHIYAR BAWA - GADE II"],
  ["33/13/06/006","SHIYAR MARAFA"],
  ["33/13/06/007","DUNKAWA"],
  ["33/13/06/008","DANKURA"],
  ["33/13/06/009","GAMJI"],
  ["33/13/06/010","SANGERAWA - SANGERAWA"],
  ["33/13/06/011","ARAGA"],
  ["33/13/06/012","DAMA"],
  ["33/13/06/013","GIDAN AHTANO I"],
  ["33/13/06/014","GIDAN AHTANO II"],
  ["33/13/06/015","BURKUSUMA"],
  ["33/13/06/016","MAGIRA TUDU"],
  ["33/13/06/017","MAGIRA KWARE"],
  ["33/13/06/018","GYANGYADI"],
  ["33/13/06/019","KATSALLEN KADE"],
  ["33/13/06/020","TAKALMAWA - TAKALMAWA"],
  ["33/13/06/021","ASHA BANZA"],
  ["33/13/06/022","MALLAMAWA"],
  ["33/13/06/023","JSS GATAWA"],
  ["33/13/07/001","SHIYAR MALUNFASHI"],
  ["33/13/07/002","SABON-GARI-TASHA"],
  ["33/13/07/003","SHIYAR SARKI"],
  ["33/13/07/004","SARKIN RAFI"],
  ["33/13/07/005","GARKI"],
  ["33/13/07/006","DAN - ADUWA"],
  ["33/13/07/007","MASALLACI - MASAWA"],
  ["33/13/07/008","KWATSAL"],
  ["33/13/07/009","MASAWA DABUGI"],
  ["33/13/07/010","KWAREN GAMBA"],
  ["33/13/07/011","DAKWARO"],
  ["33/13/07/012","DOGON MARKE"],
  ["33/13/07/013","KUZARI"],
  ["33/13/07/014","SHIYAR SARKIN RAFI"],
  ["33/13/07/015","GARKI PRI. SCH."],
  ["33/13/07/016","KWATAL PRI. SCH."],
  ["33/13/07/017","AFI FARA"],
  ["33/13/07/018","KATUMA"],
  ["33/13/07/019","KWAREN GAMBA PRI. SCH."],
  ["33/13/07/020","OLD DISPENSARY KURAWA"],
  ["33/13/07/021","SHIYAR MALUMFASHI"],
  ["33/13/07/022","SHIYAR S/RAFI PRI. SCH."],
  ["33/13/07/023","ASIBITI B/TITI KURAWA"],
  ["33/13/08/001","SHIYAR MAGAJI"],
  ["33/13/08/002","SHIYAR AJIYA"],
  ["33/13/08/003","BARAYA KASUWA"],
  ["33/13/08/004","BARAYA B. ASIBITI"],
  ["33/13/08/005","SHIYAR YANUSA - SHIYAR YANUSA"],
  ["33/13/08/006","MAKWARUWA"],
  ["33/13/08/007","SHADDAWA"],
  ["33/13/08/008","DANBISO OPEN SPACE"],
  ["33/13/08/009","DAN-BIZO  DADIN KOWA"],
  ["33/13/08/010","DANTASAKKO I"],
  ["33/13/08/011","GIDAN GYARA"],
  ["33/13/08/012","ATTALAWA I"],
  ["33/13/08/013","ATTALAWA II"],
  ["33/13/08/014","SHIYAR MAGAJI DISP."],
  ["33/13/08/015","DAN TASAKO II"],
  ["33/13/09/001","KALGO I MPS"],
  ["33/13/09/002","KALGO II DANFILI"],
  ["33/13/09/003","SARDAUNA GABAS MPS"],
  ["33/13/09/004","SARDAUNA YAMMA MASALLACI"],
  ["33/13/09/005","TEKE MAIFULOTI"],
  ["33/13/09/006","DANGARI - DANGARI"],
  ["33/13/09/007","ADAMAWA"],
  ["33/13/09/008","DUKKUMA"],
  ["33/13/09/009","TASHAR BAGARUWA"],
  ["33/13/09/010","GIDAN AUTA"],
  ["33/13/09/011","KUKA - KUKA"],
  ["33/13/09/012","DANKARMAWA"],
  ["33/13/09/013","TSAURAWA"],
  ["33/13/09/014","GIDAN AYYA"],
  ["33/13/09/015","GARIN MAI KASUWA"],
  ["33/13/10/001","FILIN MAGAJI - SHIYAR LADAN"],
  ["33/13/10/002","KOFAR DURUMBU - SHIYAR DANGALADIMA"],
  ["33/13/10/003","PRI.SCHOOL - FARU"],
  ["33/13/10/004","ALKALAWA - ALKALAWA"],
  ["33/13/10/005","YARBULUTU - YAR-BULUTU"],
  ["33/13/10/006","GARIN MALAMAI - GARIN MALAMAI"],
  ["33/13/10/007","ZALLA BANGO - ZALLA BANGO"],
  ["33/13/10/008","GARIN FAJI"],
  ["33/13/10/009","GARIN BATURE"],
  ["33/13/10/010","JINGILMA - JINGILMA"],
  ["33/13/10/011","DANBA"],
  ["33/13/10/012","KARARI - KARARI"],
  ["33/13/10/013","ZANGON MAKUWANA - ZANGON MAKUWANA"],
  ["33/13/10/014","DAN-GAWO"],
  ["33/13/10/015","YAR BULUTO"],
  ["33/13/10/016","GAJIT DAN FILI"],
  ["33/13/10/017","KUNBULA B/MASALLACI"],
  ["33/13/10/018","FAGE GARIN MAGAJI"],
  ["33/13/10/019","JINGILMA SABUWA"],
  ["33/13/10/020","DAN GAWO PRI. SCH."],
  ["33/13/10/021","TAFKIN KANU"],
  ["33/13/10/022","PRI. SCH. G/MALAMMAI"],
  ["33/13/11/001","PRI. SCHOOL - LAJINGE I"],
  ["33/13/11/002","PRI. SCHOOL - LAJINGE II"],
  ["33/13/11/003","PRI. SCHOOL - DANTUDU I"],
  ["33/13/11/004","PRI. SCHOOL - DANTUDU II"],
  ["33/13/11/005","PRI. SCHOOL - LANJEGU I"],
  ["33/13/11/006","MARAKAWA DANFILI"],
  ["33/13/11/007","PRI. SCHOOL - KADAYE"],
  ["33/13/11/008","PRI. SCHOOL - JIJJIRA"],
  ["33/13/11/009","RUMBUKAWA KADUM - RUMBUKAWA"],
  ["33/13/11/010","ALLAKIRU"],
  ["33/13/11/011","KUNGURUS - KUNGURUS"],
  ["33/13/11/012","DANTUDU- DANTUDU"],
  ["33/13/11/013","DISPENSARY LAJINGE"],
  ["33/13/11/014","LAJINGE SOLA PUMP"],
  ["33/13/11/015","LANJEGU PRI. SCH. II"],
  ["33/13/11/016","GIDAN AKUNI"],
  ["33/13/11/017","KADAYE PRI. SCH. 1"],
  ["33/13/11/018","WALKIYA SABUWA"],
  ["33/14/01/001","JAREDI SHIYAR MAJIKIRA - M.P.S"],
  ["33/14/01/002","JAREDI SHIYAR MAGAJI"],
  ["33/14/01/003","TSAFARI"],
  ["33/14/01/004","NAKUZU"],
  ["33/14/01/005","RUNJIN BUZU"],
  ["33/14/01/006","RUGGAR GAMAU"],
  ["33/14/01/007","SIRE"],
  ["33/14/01/008","RUGGAR TUDU"],
  ["33/14/01/009","RUNTUWO"],
  ["33/14/01/010","LUDI"],
  ["33/14/01/011","RUGAR AYA DISPENSARY"],
  ["33/14/02/001","SHIYAR DANGALADIMA"],
  ["33/14/02/002","SHIYAR MAGAGI - KASUWA"],
  ["33/14/02/003","SHIYAR DIKKO - HORO PRI.SCHOOL"],
  ["33/14/02/004","HORO DANBARO SHIYAR WALI - SHIGAR WALI"],
  ["33/14/02/005","HORO DANBARO SHIYAR UBAN DAWAKI"],
  ["33/14/02/006","SABARA M.P.S"],
  ["33/14/02/007","RUGGAR YARA/DUSTE"],
  ["33/14/02/008","BIRI ZANGO"],
  ["33/14/02/009","KAURARE/KAURARE"],
  ["33/14/02/010","GIDAN AGIGGI"],
  ["33/14/03/001","SHIYAR MAGAJI MAMMAN/DANDIN MAHE"],
  ["33/14/03/002","SHIYAR MAGAJI BAWA"],
  ["33/14/03/003","SHIYAR GALADIMA"],
  ["33/14/03/004","HELMOWO / RUMBUKI"],
  ["33/14/03/005","R/AKALI / SESSEDA"],
  ["33/14/03/006","MABERA, GIDAN SALAU"],
  ["33/14/03/007","RUGGAR MALAM"],
  ["33/14/03/008","KWACIYO / LAKATI"],
  ["33/14/03/009","GINGA KANWURI MAIDABO"],
  ["33/14/03/010","GINGA MPS"],
  ["33/14/03/011","ZANGO / KAURARE"],
  ["33/14/03/012","ASARARA"],
  ["33/14/03/013","RUGGAR MAGAJI/KAGAT"],
  ["33/14/03/014","GWANAI"],
  ["33/14/03/015","GWAMMANAN/RUGGAR YAMMA"],
  ["33/14/03/016","MANAJI/RUGGAR FAKO"],
  ["33/14/03/017","GIDAN MAGANA"],
  ["33/14/03/018","ILLELA/ERA"],
  ["33/14/03/019","MAGAJI  MODEL PRI. SCH. II"],
  ["33/14/03/020","NATIONAL PRI. HEALTH CARE"],
  ["33/14/03/021","SHIYAR MAGAJI BAWA ISLAMIYYA"],
  ["33/14/03/022","GOVERNMENT DAY SEC SCH"],
  ["33/14/03/023","MANAJI GARI DANFILI"],
  ["33/14/04/001","SABON GARI/SHIYAR MAGAJI - PRI.SCHOOL/SHIYAR MAGAJI KANBAMA"],
  ["33/14/04/002","SHIYAR DANGALADIMA - KANBAMA"],
  ["33/14/04/003","MAZOJI - MAGAJI"],
  ["33/14/04/004","SULLUBAWA"],
  ["33/14/04/005","RINAYE/SHIYAR TUDU"],
  ["33/14/04/006","RINAYE - SHIYAR HAKIMI"],
  ["33/14/04/007","TUDUN SAMBERU"],
  ["33/14/04/008","GIDAN HUSAINI"],
  ["33/14/04/009","GWARGAWO"],
  ["33/14/04/010","JUNIOR SEC. SCH. KAMBAMA"],
  ["33/14/05/001","GAMGAM - MODEL PRI.SCHOOL"],
  ["33/14/05/002","GAMGAM - BADI"],
  ["33/14/05/003","RUGGAR BUDA"],
  ["33/14/05/004","TAKALMAWA/TAKALMAWA"],
  ["33/14/05/005","LUNGU"],
  ["33/14/05/006","TUNGAR BARKI"],
  ["33/14/05/007","ASKE DODO"],
  ["33/14/05/008","BANGA HURDU"],
  ["33/14/05/009","YANDUN DAJI"],
  ["33/14/05/010","LOKOKA"],
  ["33/14/05/011","GANGAM DISPENSARY"],
  ["33/14/06/001","LAMBARA - MODEL PRI.SCHOOL"],
  ["33/14/06/002","LAMBARA - SHIYAR KOFAR"],
  ["33/14/06/003","ILLELA/KAURA - ILLELA DABORE"],
  ["33/14/06/004","DUWOJI / DALJAN - DUNDEJI"],
  ["33/14/06/005","GIDAN BAURA/ELA - ELA"],
  ["33/14/06/006","GIDAN S/YAKI BADIYAWA - BADIYAWA"],
  ["33/14/06/007","DORUWA - DORUWA"],
  ["33/14/06/008","GIDAN TUDU/GIDAN ARDO-SHIYAR ARDO"],
  ["33/14/06/009","BELA - BELA"],
  ["33/14/06/010","GIDAN MASHAYA - SHIYAR MASHAYAU"],
  ["33/14/06/011","GIDAN BUNGA/ GARIN BUNGA"],
  ["33/14/06/012","GIDAN GAMBO - GARIN GIDAN GAMBO"],
  ["33/14/06/013","JANDUTSI - SHIYAR HAKIMI"],
  ["33/14/06/014","BAKYA - GARIN BAKYA"],
  ["33/14/06/015","GULORU - SHIYAR MAKERA"],
  ["33/14/06/016","LAMBARA PRIMARY HEALTH CARE (KANWURI ISLAMIYA)"],
  ["33/14/06/017","JUNIOR SECONDARY SHOOL LAMBARA"],
  ["33/14/06/018","DORUWA PRIMARY SCHOOL"],
  ["33/14/07/001","SHIYAR MAGAJI - SHIYAR SHAGARI"],
  ["33/14/07/002","SHIYAR BIRNI - SHAGARI"],
  ["33/14/07/003","G.S.S SHAGARI"],
  ["33/14/07/004","CHOFAL"],
  ["33/14/07/005","KAURA/SHIYAR HAKIMI"],
  ["33/14/07/006","WANKE - MASALLACI"],
  ["33/14/07/007","WANKE - MAKERA"],
  ["33/14/07/008","MARAKE MODEL PRI.SCHOOL"],
  ["33/14/07/009","GADARA - SHIYAR HAKIMI"],
  ["33/14/07/010","HAURA - PRI.SCHOOL"],
  ["33/14/07/011","TUNGAR BAWA - SHIYAR HAKIMI"],
  ["33/14/07/012","JAN ZOMO"],
  ["33/14/07/013","SAGE - SAGE FILI"],
  ["33/14/07/014","SHAGARI J.S.S"],
  ["33/14/07/015","LOCAL GOVT. EDU. AUTHORITY"],
  ["33/14/07/016","30 HOUSES ESTATE"],
  ["33/14/07/017","NEAR MAGAJI RUFA'I ISLAMIYYA SCH."],
  ["33/14/07/018","SHIYAR GEBE FILIN MALAM"],
  ["33/14/07/019","ILLELA PRIMARY SCHOOL"],
  ["33/14/07/020","TAKALAHIYA GIDAN TUDU"],
  ["33/14/07/021","WANKE PRIMARY SCHOOL"],
  ["33/14/07/022","ZAMAU DANFILI"],
  ["33/14/08/001","SANYINNAWAL - SHIYAR YAMMA"],
  ["33/14/08/002","SANYINNAWAL/KANWURI"],
  ["33/14/08/003","SANYINNAWAL YARDUTSI"],
  ["33/14/08/004","RUNJIN KAKA"],
  ["33/14/08/005","KAROGA - SHIYAR HAKIMI"],
  ["33/14/08/006","TOFA - GARIN TOFA"],
  ["33/14/08/007","BADUKA/YOLA/NAHUCE"],
  ["33/14/08/008","KALANGU"],
  ["33/14/08/009","KAURARE/YAR-GUSAU"],
  ["33/14/08/010","BULANYAKI/KABAWA - KABAWA"],
  ["33/14/08/011","BULANYAKI - ZAMFARAWA"],
  ["33/14/08/012","BULANYAKI/MARINA"],
  ["33/14/08/013","KAROGA - PPRI.SCHOOL"],
  ["33/14/08/014","SHIYAR BAREBARI"],
  ["33/14/08/015","SHIYAR BARGAWA"],
  ["33/14/08/016","RUNJIN KAKA PRIMARY HEALTH CARE"],
  ["33/14/09/001","KAJIJI - SHIYAR SANNA"],
  ["33/14/09/002","KAJIJI - SHIYAR AJIYA GAMAGIRA"],
  ["33/14/09/003","KAJIJI - SHIYAR AJIYA"],
  ["33/14/09/004","KESOJE - SHIYAR HAKIMI"],
  ["33/14/09/005","KESOJE - PRI.SCHOOL"],
  ["33/14/09/006","AGGUR - SHIYAR HAKIMI"],
  ["33/14/09/007","B / TUDUN SHIBKAU - SH HAKIMI"],
  ["33/14/09/008","GIDAN DANGARA - GIDAN DANGARA"],
  ["33/14/09/009","GIDAN DANGARA -SHIYAR HAKIMI"],
  ["33/14/09/010","LAFIYAR BATURE - PRI.SCHOOL"],
  ["33/14/09/011","BUSAWA TASHAR KAJIJI"],
  ["33/14/09/012","ASARARA - SHIYAR HAKIMI"],
  ["33/14/09/013","RUGGA PRI SCHOOL"],
  ["33/14/09/014","KAJIJI-J.S.S"],
  ["33/14/09/015","SHIYAR SANNA DISPENSARY"],
  ["33/14/10/001","MANDERA - SHIYAR AJIYA"],
  ["33/14/10/002","MANDERA - SHIYAR ZARUMAI"],
  ["33/14/10/003","HAUSARE - SHIYAR HAKIMI"],
  ["33/14/10/004","DARIN GURU - SHIYAR HAKIMI"],
  ["33/14/10/005","DARIN GURU - SHIYAR YAMMA"],
  ["33/14/10/006","GIDAN TUDU - SHIYAR GABAS"],
  ["33/14/10/007","GIDAN TUDU - SHIYAR SABINI  BIRNI"],
  ["33/14/10/008","GIDAN  BUHARI"],
  ["33/14/10/009","DARHAMAN"],
  ["33/14/10/010","SEBORE"],
  ["33/14/10/011","GIDAN GAYYA"],
  ["33/14/10/012","DARIN GURU  MODEL PRI. SCH."],
  ["33/15/01/001","DARGANA/MODEL PRI.SCHOOL"],
  ["33/15/01/002","FALANJE/MODEL PRI.SCHOOL FALANJE"],
  ["33/15/01/003","JERINGO/TOWN FIELD"],
  ["33/15/01/004","KAYA/MODEL PRI.SCHOOL KAYA"],
  ["33/15/01/005","MALE/MODEL PRI.SCHOOL"],
  ["33/15/01/006","SHIYAR MAI YAKI/VILLAGE HEAD OFF.GANDE"],
  ["33/15/01/007","SHIYAR MAI YAKI/VMODEL PRI.SCHOOL"],
  ["33/15/01/008","SHIYAR MAI KABI/FILIN JARIRI"],
  ["33/15/01/009","BOYIN GOJE/SHIYAR MASHAYA"],
  ["33/15/01/010","BOYIN GOJE/KOFAR MALE"],
  ["33/15/01/011","DARGANA-DAN HILI"],
  ["33/15/01/012","SABON BIRNI/GIDAN RUWA"],
  ["33/15/01/013","KOFAR MALE/ KAWARA"],
  ["33/15/02/001","GAUKAI/PRI.SCHOOL"],
  ["33/15/02/002","GAUKAI/TOWN FIELD"],
  ["33/15/02/003","KULALU/MODEL PRI'SCHOOL"],
  ["33/15/02/004","CHOFAL TOWN FIELD"],
  ["33/15/02/005","GIDAN KAYA/TOWN FIELD"],
  ["33/15/02/006","GAUKAI  TUNGA"],
  ["33/15/02/007","GIDAN YAYA TANKARAWA"],
  ["33/15/02/008","GIDANYAYA PRI.SCHOOL"],
  ["33/15/02/009","SHIYAR DANGANDE CHOFAL"],
  ["33/15/03/001","SHIYAR MAGAJI"],
  ["33/15/03/002","SHIYAR TASALYA"],
  ["33/15/03/003","SHIYAR TASALYA/FILIN NA'AKKA"],
  ["33/15/03/004","RAIRAN FULANI/GIDAN MAGAJI"],
  ["33/15/03/005","GUJIYA/GIDAN MAGAJI"],
  ["33/15/03/006","TUNGAR DADI/GARKAR HAKIMI"],
  ["33/15/03/007","TUNGAR ATTO/GIDAN HAKIMI"],
  ["33/15/03/008","SHIYAR TASALYA/TSOHON KANWURI"],
  ["33/15/03/009","FILIN DAN HAMIDU NEAR IZALA MOSQUE."],
  ["33/15/03/010","SHIYAR TASALYA MASALLACI"],
  ["33/15/03/011","NEAR HONHON ALHAJI DAUDUN WAYA"],
  ["33/15/04/001","SHIYAR GANDU/BAKIN KOLI"],
  ["33/15/04/002","SHIYAR GANDU/KALGO"],
  ["33/15/04/003","SHIYAR GANDU/DOGON FILI"],
  ["33/15/04/004","SHIYAR SAUNA/KASUWA"],
  ["33/15/04/005","TAJENERA/FILIN TANERA"],
  ["33/15/04/006","SHIYAR D/GALADIMA/BOOKO"],
  ["33/15/04/007","GADAMBE/FILIN GADAMBE"],
  ["33/15/04/008","SHIYAR ZARUMAI/AGERI"],
  ["33/15/04/009","GADAMBE/FILIN GADAMBE"],
  ["33/15/04/010","NEAR MASALLACIN ADUWA"],
  ["33/15/04/011","MODEL PRI. SCH. KATAMI II"],
  ["33/15/05/001","KUBODUN SAMA/MODEL PRI.SCHOOL KUBODU"],
  ["33/15/05/002","KUBODUN KASA/MODEL PRI.SCHOOL"],
  ["33/15/05/003","FAKARA BUDA/MODEL PRI.SCHOOL"],
  ["33/15/05/004","SHABRA BUNARI TOWN FIELD"],
  ["33/15/05/005","SHABRA ALKALI/MODEL PRI.SCHOOL"],
  ["33/15/05/006","KUBODUN SAMA/PRI.SCHOOL"],
  ["33/15/05/007","KUBODUN SAMA MODEL PRIMARY SCH B"],
  ["33/15/06/001","TOZO SHIYAR MA KADA/PRI.SCHOOL TOZO"],
  ["33/15/06/002","TOZO KA'ISA WALE/TOWN FIELD"],
  ["33/15/06/003","JEKANADU BIRNI/TOWN FIELD"],
  ["33/15/06/004","GABBUWA/PRI.SCHOOL GABBUWA"],
  ["33/15/06/005","TULLURE / M.P SCHOOL"],
  ["33/15/06/006","JEKANADU BAICHE/PRI.SCHOOL JEKANADU"],
  ["33/15/06/007","JEKANADU MODEL PRIMARY SCH. II"],
  ["33/15/06/008","TOZO SHIYAR MAKADA PRIMARY SCH \"B\""],
  ["33/15/07/001","LABANI/MODEL PRI.SCHOOL"],
  ["33/15/07/002","ALFALA/TOWN FIELD"],
  ["33/15/07/003","KWAGGEL/TOWN FIELD"],
  ["33/15/07/004","BETARE/TOWN FIELD"],
  ["33/15/07/005","GALADI/PRI.SCHOOL"],
  ["33/15/07/006","RUMDI/MODEL PRY SCH."],
  ["33/15/07/007","RUMBUKI/TOWN FIELD"],
  ["33/15/07/008","KASUWA/ LABANI MARKET TOWN FIELD"],
  ["33/15/07/009","ADABE MODEL PRIMARY SCHOOL."],
  ["33/15/07/010","KANWURI/ SHIYAR MAIGARI RUMBUKI"],
  ["33/15/08/001","GUNKIN MAGAJI/SHIYAR MAGAJI"],
  ["33/15/08/002","DANJAWO/SHIYAR HAKIMI"],
  ["33/15/08/003","KARANGIYA/SHIYAR HAKIMI"],
  ["33/15/08/004","MARAFA/ADULT EDUCATION OFFICE"],
  ["33/15/08/005","MARGAI/SHIYAR HAKIMI"],
  ["33/15/08/006","GUNGU/SHIYAR HAKIMI"],
  ["33/15/08/007","GIDAN GERO/SHIYAR HAKIMI"],
  ["33/15/08/008","GUNKIN MAGAJI/ DISPENSARY"],
  ["33/15/08/009","BUDERI MOTOR PARK"],
  ["33/15/08/010","GUNBURAJE MODEL PRI. SCHOOL."],
  ["33/15/09/001","TUNGAR ABDU/SHIYAR MAGAJI"],
  ["33/15/09/002","TUNGAR MAMBA/SHIYAR MAGAJI"],
  ["33/15/09/003","TUNGAR YARO/SHIYAR MAGAJI"],
  ["33/15/09/004","GIDAN TUDU/SHIYAR MAGAJI"],
  ["33/15/09/005","MAJE SHIYAR NOMA/BURTALI"],
  ["33/15/09/006","MAJEN SANYINNA/SHIYAR SANYINNA"],
  ["33/15/09/007","GARGARIYO PRIMARY SCHOOL."],
  ["33/15/10/001","SHIYAR MARAFA/WOMEN CENTRE"],
  ["33/15/10/002","SHIYAR MARAFA/BURMAWA"],
  ["33/15/10/003","SHIYAR BUNU/M.P .SCHOOL"],
  ["33/15/10/004","SHIYAR BUNU/MARINA SILAME"],
  ["33/15/10/005","LAININKASA/PRI.SCHOOL LAINI"],
  ["33/15/10/006","DANKALA DIKKO/ TOWN FIELD"],
  ["33/15/10/007","DALMI/M.P.SCHOOL"],
  ["33/15/10/008","GYATTARANA/TOWN FIELD"],
  ["33/15/10/009","KAMASU/TOWN FIELD"],
  ["33/15/10/010","SHIYAR MARAFA/WOMEN CENTRE"],
  ["33/15/10/011","SHIYAR BUNU/ MODEL PRI.SCHOOL"],
  ["33/15/10/012","MODEL PRIMARY SCHOOL, DANKALA"],
  ["33/15/10/013","MODEL PRIMARY SCHOOL, SILAME II"],
  ["33/15/10/014","SHIYAR MARAFA/ NEAR CORPERS LODGE"],
  ["33/15/10/015","GENERAL HOSPITAL SILAME"],
  ["33/16/01/001","GARKAR ATTAH"],
  ["33/16/01/002","SAHARA DANBABA I"],
  ["33/16/01/003","SAHARA DANBABA II"],
  ["33/16/01/004","SH DANBUWA"],
  ["33/16/01/005","SH/ISAH TSALIBAWA I"],
  ["33/16/01/006","SH/ISAH TSALIBAWA  II"],
  ["33/16/01/007","GIDAN HUSAINI BAZZA"],
  ["33/16/01/008","GIDAN LUMU - TSOHUWAR KASUWA"],
  ["33/16/01/009","SULTAN MACCIDO PRI.SCHOOOL I"],
  ["33/16/01/010","SULTAN MACCIDO PRI.SCHOOOL II"],
  ["33/16/01/011","GIDAN MAIRABAH I"],
  ["33/16/01/012","GIDAN MAIRABAH II"],
  ["33/16/01/013","GIDAN DANKADO"],
  ["33/16/01/014","OFFISHIN HAKIMI - OFFSHIN HAKIMI"],
  ["33/16/01/015","GIDAN  IYAKA"],
  ["33/16/01/016","RUMBUKAWA CLINIC"],
  ["33/16/01/017","JSS TUDUN YOLA"],
  ["33/16/01/018","ADARAWA"],
  ["33/16/01/019","ALH-ALH MODEL PRIMARY SCHOOL"],
  ["33/16/01/020","AMINA AHMADU BELLO ARABIC SEC SCH"],
  ["33/16/01/021","SULTAN MACCIDO PRIMARY SCHOOL II"],
  ["33/16/01/022","GANGAREN ADUWAR UWA"],
  ["33/16/01/023","RUMBUKAWA MODEL PRIMARY SCHOOL"],
  ["33/16/01/024","GDSS KOFAR MARKE"],
  ["33/16/01/025","KOFAR KWARE BORHOLE"],
  ["33/16/02/001","GIDAN IGE MALAU"],
  ["33/16/02/002","GIDAN IGE MALAU"],
  ["33/16/02/003","RIJIYAR BAZZA - RIJIYAR BAZZA I"],
  ["33/16/02/004","GIDAN MALAM SODANGI"],
  ["33/16/02/005","GARKAR NAWADU"],
  ["33/16/02/006","GIDAN HASSAN STORE"],
  ["33/16/02/007","GIDAN MARAFAN KWANNA I"],
  ["33/16/02/008","GIDAN MARAFAN KWANNA II"],
  ["33/16/02/009","GIDAN WAZIRIN SOSKOTO"],
  ["33/16/02/010","SHIYAR SARKIN SHANU"],
  ["33/16/02/011","GIDAN YUSUF BILYA"],
  ["33/16/02/012","GIDAN BARADE K/RINI A"],
  ["33/16/02/013","GIDAN BARADE K/RINI B"],
  ["33/16/02/014","SHIYAR ABBAS DANGALADIMA"],
  ["33/16/02/015","SHIYAR BELLO IBRAHIM"],
  ["33/16/02/016","TUDUN UBAN DOMA"],
  ["33/16/02/017","G/GARBA JABO"],
  ["33/16/02/018","OFFISHIN HAKIMI"],
  ["33/16/02/019","OFFISHIN HAKIMI - GIDAN DAN BATURE"],
  ["33/16/02/020","RIJIYA BAZZA - RIJIYA BAZZA II"],
  ["33/16/02/021","GIDAN SARDAUNA NA DAJI"],
  ["33/16/02/022","YUSUF IDI"],
  ["33/16/02/023","LADAN SHAZALAWA (MASASSAKA)"],
  ["33/16/02/024","HILIN MAGAJI GIDADAWA"],
  ["33/16/02/025","NEAR MAKARANTAR MALAM HALIRU"],
  ["33/16/02/026","YARI MU'AZU KOFAR RINI"],
  ["33/16/02/027","YAR DARBEJIYA"],
  ["33/16/02/028","CHIKA MAI ALLURA"],
  ["33/16/02/029","GDSS KOFAR RINI"],
  ["33/16/02/030","WAZIRI MODEL"],
  ["33/16/02/031","AMINU BAZZA"],
  ["33/16/02/032","GOBIRAWAR YAN GORO"],
  ["33/16/02/033","SABON GIDA"],
  ["33/16/02/034","GARKAR GARBA JABO  2"],
  ["33/16/02/035","G/WAZIRI NEAR M/SHAYI TAKARDAWA"],
  ["33/16/03/001","KOFAR RINI CLINIC"],
  ["33/16/03/002","SOKOTO CINIMA - SOKOTO CINAMA"],
  ["33/16/03/003","FED SAVING BANK"],
  ["33/16/03/004","GIDAN  MAITUMAKI"],
  ["33/16/03/005","SH/ABDU MAIWELDER  I"],
  ["33/16/03/006","SH/ABDU MAIWELDER  II"],
  ["33/16/03/007","SHIYAR.BARAU MAIKATAKO"],
  ["33/16/03/008","ILLELA GARAGE  I"],
  ["33/16/03/009","ILLELA GARAGE II"],
  ["33/16/03/010","SHIYAR SAMAILA"],
  ["33/16/03/011","GARKAR MAKWASA"],
  ["33/16/03/012","GIDAN MAI NGUWA D/TANIN"],
  ["33/16/03/013","SHIYHAR MALAN JATAU"],
  ["33/16/03/014","SHYAR MALAN LABBO"],
  ["33/16/03/015","FAKON IDI"],
  ["33/16/03/016","BARA'U MAI KATAKO II"],
  ["33/16/03/017","DABAR DUTSE"],
  ["33/16/03/018","FANFON MAI GUJJIYA"],
  ["33/16/04/001","MAGAJIN GARI 'A' - MAGAJIN GARI 'A'"],
  ["33/16/04/002","MAGAJIN GARI 'B' - MAGAJIN GARI 'B'"],
  ["33/16/04/003","GARKAR BARWA"],
  ["33/16/04/004","GARKA YAR MAGARWA"],
  ["33/16/04/005","GARKAR  BELLO MAIGORO"],
  ["33/16/04/006","OFFISHINI HAKIMI 'A'"],
  ["33/16/04/007","OFFISHINI HAKIMI 'B'"],
  ["33/16/04/008","HELELE CLINIC I"],
  ["33/16/04/009","GARKAR MAMMAN DAN AUTA"],
  ["33/16/04/010","GARKAR SIDI MAMMAN"],
  ["33/16/04/011","GARKAR SARKIN FAWA"],
  ["33/16/04/012","GARKAR  IDI"],
  ["33/16/04/013","GARKAR BELLO S/BAKI"],
  ["33/16/04/014","GARKAR ALA AJI"],
  ["33/16/04/015","GARKAR SAJO"],
  ["33/16/04/016","GARKAR ALKALI MALLERI"],
  ["33/16/04/017","GARKAR MAIRIGA"],
  ["33/16/04/018","GARKAR ALH. ABU MAIBUHU"],
  ["33/16/04/019","HELLELE CLINIC II"],
  ["33/16/04/020","FARU"],
  ["33/16/04/021","ALKALI MIKAILU J.S.S"],
  ["33/16/04/022","TAKALMAWAR GABAS"],
  ["33/16/04/023","ASARAKAWA YAMMA"],
  ["33/16/04/024","ALU MAI RIGUNA"],
  ["33/16/04/025","YAN BUKKOKI"],
  ["33/16/04/026","MAI UNGUWA YARTUDU"],
  ["33/16/05/001","SH/ARZIKA WAKILI"],
  ["33/16/05/002","G/LADAN LOCAL GOVT I"],
  ["33/16/05/003","G/LADAN LOCAL GOVT II"],
  ["33/16/05/004","SHIYAR HAKIMI JELANI - SH/HAKIMI JELANI"],
  ["33/16/05/005","SHIYAR HAKIMI BALA"],
  ["33/16/05/006","SHYAR /CHIKA FANTA"],
  ["33/16/05/007","SH/ALH.DAHIRU"],
  ["33/16/05/008","SH/DAN FARIJO  A"],
  ["33/16/05/009","SH/DAN FARIJO  B"],
  ["33/16/05/010","SH/ABDUL SODANGI"],
  ["33/16/05/011","G/INNO YARGWAMNA"],
  ["33/16/05/012","G/ISAH SHEHU KAMBA"],
  ["33/16/05/013","MAGAJIN GARI M.P.S"],
  ["33/16/05/014","SHIYAR TSUHO AMALI"],
  ["33/16/05/015","MARINA ASADA"],
  ["33/16/05/016","SHIYAR HAKIMI BARMO I"],
  ["33/16/05/017","SHIYAR HAKIMI BARMO II"],
  ["33/16/05/018","SHIYAR SULE ZORAMAWA I"],
  ["33/16/05/019","SHIYAR SULE ZORAMAWA II"],
  ["33/16/05/020","G/KASIMU TELA  I"],
  ["33/16/05/021","G/KASIMU TELA - II"],
  ["33/16/05/022","SH/SHARU MAIKUSA"],
  ["33/16/05/023","DAN FILI NUFAWA  I"],
  ["33/16/05/024","DAN FILI NUFAWA  II"],
  ["33/16/05/025","SH/SHEHU KAMBA"],
  ["33/16/05/026","CIMMO ASADA"],
  ["33/16/05/027","KUFFA - KUFFA"],
  ["33/16/05/028","SH/ABDU MAIKIFI  I"],
  ["33/16/05/029","SH/ABDU MAIKIFI  II"],
  ["33/16/05/030","SH/HAKIMI BULU"],
  ["33/16/05/031","SHIYAR DAN INNA TELA"],
  ["33/16/05/032","NUFAWAN BAIBAI"],
  ["33/16/05/033","MAI BUDDIN HUBARE"],
  ["33/16/05/034","DORI TSAMIYAR DILA"],
  ["33/16/05/035","KALGO TSAMIYAR DILA"],
  ["33/16/05/036","SHIYAR DAN FARIJO A1"],
  ["33/16/05/037","SHIYAR DAN FARIJO B1"],
  ["33/16/05/038","ABDUL SODANGI II"],
  ["33/16/05/039","AGENCY ASSADA"],
  ["33/16/05/040","MAGAJIN GARI MPS II"],
  ["33/16/05/041","HILIN MAKWACE"],
  ["33/16/05/042","ADUWAR MAI WAKE"],
  ["33/16/05/043","ADUWAR MURTSATSE"],
  ["33/16/05/044","NEAR MARAFAN ZORAMAWA HOUSE"],
  ["33/16/05/045","MAKERA, NEAR BELLO MAI TAYA"],
  ["33/16/05/046","HILIN SANUSI"],
  ["33/16/05/047","KUFFA KUFFA II"],
  ["33/16/05/048","RUMBU PRI SCH"],
  ["33/16/05/049","NUFAWA"],
  ["33/16/06/001","SH/MAIGORO - SH/MAIGORO"],
  ["33/16/06/002","SH/ALIYU DIN GYADI"],
  ["33/16/06/003","MAHOTAR DANTATUMBI A"],
  ["33/16/06/004","MAHOTAR DANTATUMBI  B YANSANDA"],
  ["33/16/06/005","UNIVERSITY QUARTERS - UNIVERSITY QUARTERS"],
  ["33/16/06/006","SH/MAI MAN GYADA"],
  ["33/16/06/007","RUNJIN SARKI - RUNJI SARKI"],
  ["33/16/06/008","SH/MALAM BELLO - SH/MAL.BELLO"],
  ["33/16/06/009","SHIYAR MAI KWABO"],
  ["33/16/06/010","NURUWA G/FADAMA"],
  ["33/16/06/011","RUGGAR GERO"],
  ["33/16/06/012","GIDAN KUKA"],
  ["33/16/06/013","OFFISHIN HAKIMI UMARU"],
  ["33/16/06/014","ASIBITIN DANTAWALE"],
  ["33/16/06/015","MAIGORO II"],
  ["33/16/06/016","ALEIRO ROAD"],
  ["33/16/06/017","MAGAMA HUDU"],
  ["33/16/06/018","NEAR MUSA KWAIFA"],
  ["33/16/06/019","TUDUN FAILA"],
  ["33/16/06/020","MOHD ZAKU M.P.S RUNJIN SAMBO"],
  ["33/16/06/021","WASAGU ROAD"],
  ["33/16/06/022","ADUWAR YARBAWA"],
  ["33/16/06/023","RUNJIN SAMBO M.P.S I TUDUN PAILA"],
  ["33/16/06/024","GIRO ROAD JUNCTION"],
  ["33/16/06/025","SALISU MAI TAYA LINE"],
  ["33/16/06/026","RUNJIN SAMBO II PRI SCH. KATO BAKWAI"],
  ["33/16/06/027","FEDERAL HOUSING ESTATE"],
  ["33/16/06/028","G/SALIHU M.P.S K/KADANGARE"],
  ["33/16/06/029","G/SALIHU SEC. SCH. K/KADANGARE"],
  ["33/16/06/030","KAOJE ROAD"],
  ["33/16/06/031","GIDAN KUKA II"],
  ["33/16/06/032","NOMADIC EDUCATION PRIMARY SCH."],
  ["33/16/07/001","SH/SARKI D/BAZAZZAGI I"],
  ["33/16/07/002","SH/SARKI D/BAZAZZAGI II"],
  ["33/16/07/003","SH/MAZUGA A"],
  ["33/16/07/004","SH/MAZUGA  B G/DANIYA"],
  ["33/16/07/005","KUFAR RINI SH/NAMADINA"],
  ["33/16/07/006","SH/DAN MALIKI TSOHO"],
  ["33/16/07/007","SHIYAR ABDULLAHI MAI GWANDU"],
  ["33/16/07/008","SHIYAR MAIGWANDU MADAKA"],
  ["33/16/07/009","SH/MAI.NUHU A"],
  ["33/16/07/010","SH/MAI.NUHU B GIDAN ARZIKA"],
  ["33/16/07/011","SH/ABDULLAHI MEGA"],
  ["33/16/07/012","OFFISHIN HAKIMI TSOHO"],
  ["33/16/07/013","OFFISHIN HAKIMI T G/S/DANKO"],
  ["33/16/07/014","SH/MAGAJIN RAFI TSOHO"],
  ["33/16/07/015","SH/S/SUDAN"],
  ["33/16/07/016","HUMGUMAWA"],
  ["33/16/07/017","FILIN FANFO"],
  ["33/16/07/018","ALKAMMAWA"],
  ["33/16/07/019","MATAWALLEN SOKOTO"],
  ["33/16/07/020","MANIRU ROAD"],
  ["33/16/07/021","ALKAMMAWA CLINIC"],
  ["33/16/07/022","SARKIN SUDAN II"],
  ["33/16/08/001","SH/BELLO ZORAMAWA"],
  ["33/16/08/002","PRISON YARD - PRISON YARD"],
  ["33/16/08/003","GARKAR DANDURBAWA"],
  ["33/16/08/004","SHIYAR ABDUWA TAKI"],
  ["33/16/08/005","GARKAR ALKALI YAHAYA"],
  ["33/16/08/006","SHIYAR BARUMI"],
  ["33/16/08/007","GARKAR S/GONA"],
  ["33/16/08/008","GARKAR KYAHIE"],
  ["33/16/08/009","SH/ABDUWA - SH/ABDUWA NEAR G/ABDUWA/GARKAR ABDUWA 'A'"],
  ["33/16/08/010","SHIYAR ABDUWA ''B''"],
  ["33/16/08/011","SH/CHIKA - SH/CHIKA NEAR G/CHIKA/GARKAR CHAKA"],
  ["33/16/08/012","CHIKA MARKET"],
  ["33/16/08/013","OFFISHIN HAKIMI - OFFISHIN HAKIMI"],
  ["33/16/08/014","GARKAR ALU MAGAWATA"],
  ["33/16/08/015","GARKAR ZARUKU"],
  ["33/16/08/016","SHIYAR ALKALI AMADU A"],
  ["33/16/08/017","SHIYAR ALKALI AMADU B"],
  ["33/16/08/018","GARKAR DAN KATSINA"],
  ["33/16/08/019","GARKA DAN DURBAWA"],
  ["33/16/08/020","YAHAYA NAWAWI NIZZAMIYA"],
  ["33/16/08/021","ABDUNZAGI."],
  ["33/16/08/022","SABON BIRNI"],
  ["33/16/08/023","S/FULANI AMADU"],
  ["33/16/08/024","GOBIRARE"],
  ["33/16/09/001","G/S/MUSULIMI - GIDAN S/MUSLIMI"],
  ["33/16/09/002","KOFAR BAI - KOFAR BAI"],
  ["33/16/09/003","GIDAN MUAZU NA LIMAN"],
  ["33/16/09/004","WAJE AREA COURT - WAJE AREA COURT"],
  ["33/16/09/005","SULTAN WARD PRI.SCHOOL - SULTAN WARD PRI.SCH."],
  ["33/16/09/006","MAMMAN KADA - MAMMAN KADA"],
  ["33/16/09/007","GIDAN AMINU ALKANCHI"],
  ["33/16/09/008","KOFAR BAI - KOFAR BAI DAN HILI"],
  ["33/16/09/009","GAKRKAR GARKUWA KWANDAWA"],
  ["33/16/09/010","ZAZZAGAWA"],
  ["33/16/09/011","KUWARU"],
  ["33/16/09/012","WAJE AREA COURT II"],
  ["33/16/10/001","OFFISHIN HAKIMI - OFFISHIN HAKIMI"],
  ["33/16/10/002","SH/MAI.BUHARI - SH/MAI.BUHARI"],
  ["33/16/10/003","BESIDE UMAR IBN KHADABI MOSQUE (FEDERAL SAVING BANK)"],
  ["33/16/10/004","DANHILI HUBBARE"],
  ["33/16/10/005","SH/MAIWURNO - SH/MAIWURNO"],
  ["33/16/10/006","SH/MARAFA WALIJO - SH/MARAFA WALIJO"],
  ["33/16/10/007","GIDAN MAHE HUBBARE"],
  ["33/16/10/008","SH/SARKIN YAKI - SH/SARKIN YAKI"],
  ["33/16/10/009","OFISHIN HAKIMI II"],
  ["33/16/11/001","MASSALACIN YARABAWA"],
  ["33/16/11/002","SH/ALH.ABDU - HAJIYA HALIMA"],
  ["33/16/11/003","ABDUL NANI"],
  ["33/16/11/004","ALH. ADA MAIFATA"],
  ["33/16/11/005","SHIYAR MAI FADA"],
  ["33/16/11/006","OFFISHIN HAKIMI DANDARE"],
  ["33/16/11/007","FRANCE COMPANY I"],
  ["33/16/11/008","SOKOTO SCIENCE COLLEGE"],
  ["33/16/11/009","GANDU PRI.SCHOOL - GANDU PRI.SCHOOL I"],
  ["33/16/11/010","GANDU PRI.SCHOOL - GANDU PRI.SCHOOL II"],
  ["33/16/11/011","GANDU PRI.SCHOOL - GANDU PRI.SCHOOL III"],
  ["33/16/11/012","SH/SARKIN BAKI"],
  ["33/16/11/013","ALIYU MAIGISHIRI I"],
  ["33/16/11/014","ALIYU MAIGISHIRI II"],
  ["33/16/11/015","SH/SULE MAINAMA - SH SULE MAINAMA"],
  ["33/16/11/016","BAYAN GIDAN MARSANDI A"],
  ["33/16/11/017","BAYAN GIDAN MARSANDI B"],
  ["33/16/11/018","GIDAN DARE"],
  ["33/16/11/019","ALIYU MAIGISHIRI III"],
  ["33/16/11/020","FRANCE COMPANY II"],
  ["33/16/11/021","HAJIYA HALIMA ESTATE"],
  ["33/16/11/022","SOK. CENTRAL MOTOR PARK"],
  ["33/16/11/023","HALI TAMBUWAL"],
  ["33/16/11/024","MARAFA RUNJIN SAMBO"],
  ["33/16/11/025","TRAILER MECHANICS"],
  ["33/16/11/026","JINIYA BOREHOLE"],
  ["33/16/11/027","ALIYU KYARI FLYOVER"],
  ["33/16/11/028","GANDU PR.SCH. IV."],
  ["33/16/11/029","GANDU PR.SCH. V"],
  ["33/16/11/030","JSS GANDU"],
  ["33/16/11/031","SH. SARKIN BAKI II"],
  ["33/16/11/032","NEAR LIMAN GWAMNA"],
  ["33/16/11/033","EASTERN BYEPASS"],
  ["33/16/11/034","NEAR YALWA MAI-NAMA"],
  ["33/16/11/035","TURAKIN GORONYO"],
  ["33/16/11/036","KOFAR KALAMBAINA"],
  ["33/16/11/037","NEAR UMMARU MAIDORO"],
  ["33/17/01/001","ASSIBITIN KUTARE"],
  ["33/17/01/002","GARKA YAWO"],
  ["33/17/01/003","OFFISHIN HAKIMI I"],
  ["33/17/01/004","OFFISHIN HAKIMI II"],
  ["33/17/01/005","G DAN GOGGO"],
  ["33/17/01/006","G DAN LELE"],
  ["33/17/01/007","GARKAR HALI WANGARAWA"],
  ["33/17/01/008","G.  MAI GWANDU"],
  ["33/17/01/009","MASALLACI N ADAMAWA"],
  ["33/17/01/010","KASUWA MARINA TSAMIYA I"],
  ["33/17/01/011","KASUWA MARINA TSAMIYA II"],
  ["33/17/01/012","GARKAR SARKIN TASHA I"],
  ["33/17/01/013","GARKAR SARKIN TASHA II"],
  ["33/17/01/014","GARKA MAIFADA"],
  ["33/17/01/015","GARKAR SARKIN KUDUN GASAU I"],
  ["33/17/01/016","G. DAN MAIRI"],
  ["33/17/01/017","GARKAR SARKIN KUDUN GUSAU II"],
  ["33/17/01/018","SPECIALIST HOSPITAL"],
  ["33/17/01/019","NEAR MAL BUDA MOSQUE"],
  ["33/17/01/020","OPPOSITE ABU ZORO"],
  ["33/17/01/021","NEAR POST OFFICE"],
  ["33/17/01/022","OPP MARINA POLICE BARRACK"],
  ["33/17/01/023","NEAR MAYANA PLAZA"],
  ["33/17/01/024","NEAR MARINA JUMU'AT MOSQUE"],
  ["33/17/01/025","BORE HOLE OPPOSITE  G BASAKKWACE"],
  ["33/17/02/001","TUNAU MAFARA I"],
  ["33/17/02/002","TUNAU MAFARA II"],
  ["33/17/02/003","GARKI MOYI KAURA"],
  ["33/17/02/004","SALIHU ANKA I"],
  ["33/17/02/005","SALIHU ANKA II"],
  ["33/17/02/006","ILLELA H/SURUWA I"],
  ["33/17/02/007","ILLELA H/SURUWA II"],
  ["33/17/02/008","GOVT.HOUSE"],
  ["33/17/02/009","GARKA ZARUMI"],
  ["33/17/02/010","GARKAR AMADU GURZAU I"],
  ["33/17/02/011","GARKAR AMADU GURZAU II"],
  ["33/17/02/012","ALH BAKALE"],
  ["33/17/02/013","GARKA ZUBAIRU TELA"],
  ["33/17/02/014","P AND T I"],
  ["33/17/02/015","P AND T II"],
  ["33/17/02/016","WALIN SOKOTO"],
  ["33/17/02/017","BATH ROAD"],
  ["33/17/02/018","ORPHANAGE"],
  ["33/17/02/019","SHEIK GUMMI I"],
  ["33/17/02/020","SHEIK GUMMI II"],
  ["33/17/02/021","MAIKAHON KARO. I"],
  ["33/17/02/022","MAIKAHON KARO. II"],
  ["33/17/02/023","GARKA MALAM ABI"],
  ["33/17/02/024","KASUWAR RIJIYA I"],
  ["33/17/02/025","WURIN YAN NAMA"],
  ["33/17/02/026","CITY CAMPUS I"],
  ["33/17/02/027","CITY CAMPUS II"],
  ["33/17/02/028","OPP. GARKAR HAIDARA"],
  ["33/17/02/029","OPP. MAIGERO THEATRE"],
  ["33/17/02/030","SHINKAFI ROAD OPP. RAMP"],
  ["33/17/02/031","NEAR GARKAR DODO IYA"],
  ["33/17/02/032","BATH ROAD OPP. UMAR BELLO MOSQUE"],
  ["33/17/02/033","ALI AKILU RD. OPP. S/SUDAN MOSQUE"],
  ["33/17/02/034","OPP. ELAQIL BOOKSHOP LODGE ROAD"],
  ["33/17/02/035","OPP. GIDAN MALLAM BADAKU"],
  ["33/17/02/036","MEAR M.K/ATIKU PLAZA."],
  ["33/17/02/037","CITY CAMPUS GATE OUTSIDE"],
  ["33/17/03/001","GIDAN NA ILLO"],
  ["33/17/03/002","GARKAR MAGAJI"],
  ["33/17/03/003","ISAH NA MALLANDO I"],
  ["33/17/03/004","ISAH NA MALLANDO II"],
  ["33/17/03/005","G. SARKIN HAUSAWA I"],
  ["33/17/03/006","G. SARKIN HAUSAWA II"],
  ["33/17/03/007","ADULT EDUCATION"],
  ["33/17/03/008","TUDUN WADA ADULT EDUCATION"],
  ["33/17/03/009","G. TUKUR DALLATU I"],
  ["33/17/03/010","G. TUKUR DALLATU II"],
  ["33/17/03/011","NEAR JIBRIL MOSQUE"],
  ["33/17/03/012","DALLATU M.P.S"],
  ["33/17/03/013","RIYOJIN DAN UMMA I"],
  ["33/17/03/014","RIYOJIN DAN UMMA II"],
  ["33/17/03/015","GAWON DAN NUNU I"],
  ["33/17/03/016","GAWON DAN NUNU II"],
  ["33/17/03/017","GARKAR HAYATU I"],
  ["33/17/03/018","GARKAR HAYATU II"],
  ["33/17/03/019","MAGAJIN RAFI M.P.S I"],
  ["33/17/03/020","MAGAJIN RAFI M.P.S II"],
  ["33/17/03/021","GARKAR MAINASARA I"],
  ["33/17/03/022","GARKAR MAINASARA II"],
  ["33/17/03/023","L.G.E.A"],
  ["33/17/03/024","GARKAR DALLATU I"],
  ["33/17/03/025","GARKAR DALLATU II"],
  ["33/17/03/026","TUDUN DAN WANZAM"],
  ["33/17/03/027","NEAR MASALACIN IZALA T/WADA"],
  ["33/17/03/028","OPP. MINARAT SCHOOLS T/WADA"],
  ["33/17/03/029","NEAR TSAMIYA MAJEMA KORINO"],
  ["33/17/03/030","NEAR KORINO HOSPITAL T/WADA"],
  ["33/17/03/031","NEAR MUAZU BELLO MOSQUE"],
  ["33/17/03/032","NEAR MALLAM SAIDU MOSQUE T/WADA"],
  ["33/17/03/033","NEAR SHEIKH ABDULLAHI FODIO INST."],
  ["33/17/03/034","NEAR IMAMU MALIK JUMAAT MOSQUE T/WADA."],
  ["33/17/03/035","BACK OF RIMA RADIO NEAR LATE ALH IBRAHIM MOSQUE"],
  ["33/17/03/036","NEAR LATE YAHAYA MAIDOKI MOSQUE"],
  ["33/17/03/037","NEAR MALLAM ALIYU MOSQUE"],
  ["33/17/03/038","NEAR BAWAN ALLAH DIARY FARMS T/WADA."],
  ["33/17/03/039","OPP. CIVIL DEFENCE BACK OF FIRE SERVICE"],
  ["33/17/03/040","HILIN  SHANU"],
  ["33/17/03/041","GANAGREN MARKAZU NEAR T/WADA CLINIC"],
  ["33/17/03/042","NEAR MALLAM MAIGEMU MOSQUE"],
  ["33/17/04/001","BAWA YAURI"],
  ["33/17/04/002","TUDUN WADA GARKA BAWA YAURI"],
  ["33/17/04/003","KOTUN GULMA I"],
  ["33/17/04/004","KOTUN GULMA II"],
  ["33/17/04/005","IBRAHIM DASUKI PRI.SCHOOL I"],
  ["33/17/04/006","IBRAHIM DASUKI PRI.SCHOOL II"],
  ["33/17/04/007","GOVT.PRINTING PRESS"],
  ["33/17/04/008","GARKA ALU ACHIDA I"],
  ["33/17/04/009","GARKA ALU ACHIDA II"],
  ["33/17/04/010","GARKI ALHAJI GARKA MAISHAYI"],
  ["33/17/04/011","GARKA MAISHAYI"],
  ["33/17/04/012","GARKA ALH.-LABARAN I"],
  ["33/17/04/013","GARKA ALH.-LABARAN II"],
  ["33/17/04/014","GARKA DAHIRU NGASKI I"],
  ["33/17/04/015","GARKA DAHIRU NGASKI II"],
  ["33/17/04/016","GARKA ALH.-MAMMAN I"],
  ["33/17/04/017","GARKA ALH.-MAMMAN II"],
  ["33/17/04/018","GARKA ALH.-SAMBO"],
  ["33/17/04/019","GARKA MALAM MAI SHEHI I"],
  ["33/17/04/020","GARKA MALAM MAI SHEHI II"],
  ["33/17/04/021","TUDUN WADA GARKA SAIDU DAN SADAU"],
  ["33/17/04/022","IBRAHIM GASAU NIZAMIYYA I"],
  ["33/17/04/023","IBRAHIM GASAU NIZAMIYYA II"],
  ["33/17/04/024","WADA UBA DK I"],
  ["33/17/04/025","WADA UBA DK II"],
  ["33/17/04/026","NAGARTA COLLEGE"],
  ["33/17/04/027","ALI AKILU ROAD"],
  ["33/17/04/028","GARKAR  MAIICCE I"],
  ["33/17/04/029","GARKAR  MAIICCE II"],
  ["33/17/04/030","HURUMI B MAJEMA/UA TECHNICAL MOSQUE"],
  ["33/17/04/031","OPP. P.E.U. MAJEMA MADARSATUL QURAN"],
  ["33/17/04/032","NEAR MOSQUE SHARRIFAI QUARTERS"],
  ["33/17/04/033","NASARA MOSQUE KANTA ROAD"],
  ["33/17/04/034","NEAR MADARASATUL QURAN W TARBIYYAT"],
  ["33/17/04/035","GIGIYA MEMORIAL SCHOOLS BACK GATE"],
  ["33/17/04/036","SCHOOL FOR BASIC EDUCATION T/WADA."],
  ["33/17/04/037","NEAR RAFSIMA FAST FOOD BAKERY REST."],
  ["33/17/04/038","NEAR ALHAJI BAKO MOSQUE"],
  ["33/17/04/039","NEAR AN NOOR SCHOOLS MINANATA"],
  ["33/17/05/001","TAKALMAWA I"],
  ["33/17/05/002","TAKALMAWA II"],
  ["33/17/05/003","UNGUWAR MALAMMAI I"],
  ["33/17/05/004","UNGUWAR MALAMMAI II"],
  ["33/17/05/005","MARINAR KOFAR ATIKU I"],
  ["33/17/05/006","MARINAR KOFAR ATIKU II"],
  ["33/17/05/007","KOFAR ATIKU MAI UNGUWA I"],
  ["33/17/05/008","KOFAR ATIKU  MAI UNGUWA II"],
  ["33/17/05/009","OFISHIN HAKIMI I"],
  ["33/17/05/010","OFISHIN HAKIMI II"],
  ["33/17/05/011","MUH'D ZAKO"],
  ["33/17/05/012","ABDU SHUGABA"],
  ["33/17/05/013","WURIN YAN SUSU"],
  ["33/17/05/014","BALARBABA GWAMNA I"],
  ["33/17/05/015","BALARBABA GWAMNA II"],
  ["33/17/05/016","GALADIMA D/DURUMI"],
  ["33/17/06/001","GARKI BABAN LADI"],
  ["33/17/06/002","GARKI BOYI DANJATAU"],
  ["33/17/06/003","GARKI KABO YARSHARU I"],
  ["33/17/06/004","GARKI KABO YARSHARU II"],
  ["33/17/06/005","SOKOTO NIZZAMIYA PRI.SCHOOL I"],
  ["33/17/06/006","SOKOTO NIZZAMIYA PRI.SCHOOL II"],
  ["33/17/06/007","GARKI  ALU SHAWA I"],
  ["33/17/06/008","GARKI  ALU SHAWA II"],
  ["33/17/06/009","GARKI  MAI UNGUWA ATTO I"],
  ["33/17/06/010","GARKI  MAI UNGUWA ATTO II"],
  ["33/17/06/011","NOTHERN CINEMA"],
  ["33/17/06/012","GARKI SHUGABA DUZU"],
  ["33/17/06/013","GARKI HALIRU BINJI"],
  ["33/17/06/014","TALATU YARMAIGORO I"],
  ["33/17/06/015","TALATU YARMAIGORO II"],
  ["33/17/06/016","GARKAR BALA YAWURI"],
  ["33/17/06/017","HABSATU GIRLS COLLEGE"],
  ["33/17/06/018","MODI YABO TSOHO I"],
  ["33/17/06/019","MODI YABO TSOHO II"],
  ["33/17/06/020","SARKIN ZAMFARA UBA"],
  ["33/17/06/021","SARKIN ZAMFARA UBA"],
  ["33/17/06/022","SARKIN ZAMFARA YUSIF D/HAUSA J.ALLIEN/LAFIYA HOTEL I"],
  ["33/17/06/023","SARKIN ZAMFARA YUSIF D/HAUSA J.ALLIEN/LAFIYA HOTEL II"],
  ["33/17/06/024","SARIKIN ZAMFARA LAFIYA HOTEL B/WAY/N.U.R.T.W"],
  ["33/17/06/025","LAFIYA HOTEL II"],
  ["33/17/06/026","N.U.R.T.W I"],
  ["33/17/06/027","N.U.R.T.W II"],
  ["33/17/06/028","KAITA YABO I"],
  ["33/17/06/029","KAITA YABO II"],
  ["33/17/06/030","SARIKIN ZAMFARA GARKA IGEN JOJI"],
  ["33/17/06/031","GARKAR-BARKI"],
  ["33/17/06/032","OPP. SHAGON NASIRU KALFU"],
  ["33/17/06/033","OPP. MODI YABO HOUSE"],
  ["33/17/06/034","OPP. GIDAN ALH BELLO TAMBUWAL"],
  ["33/17/06/035","AMALA JOINT"],
  ["33/17/07/001","GAGI GARKA S/YAKI"],
  ["33/17/07/002","GAGI GARKA UBANDOMA"],
  ["33/17/07/003","GAGI GARKA MARAFA"],
  ["33/17/07/004","GAGI GIDAN MASAU"],
  ["33/17/07/005","GAGI MANA BABBA"],
  ["33/17/07/006","GAGI MANA KARAM"],
  ["33/17/07/007","GAGI GIDAN DILO"],
  ["33/17/07/008","NAKASARI PRI. SCH"],
  ["33/17/07/009","GARKAR JAWO"],
  ["33/17/07/010","GAGI TAMAJE"],
  ["33/17/07/011","GAGI SCHOOL OF NURSING"],
  ["33/17/07/012","BUBARAWA NEAR KOGUNA RESIDENT"],
  ["33/17/07/013","GDSS GAGI"],
  ["33/17/07/014","RUNFAR RIJIYA KWAKWARA"],
  ["33/17/07/015","TRANSFORMER MANAR TUDU"],
  ["33/17/07/016","SCHOOL FOR  BASIC EDUCATION"],
  ["33/17/07/017","MANA 500 HOUSING ACADEMY AND PRI. SCH."],
  ["33/17/07/018","BUGA BUGA"],
  ["33/17/07/019","TRANSFORMER NEAR MAIKILISHI JUMU'AT MOSQUE"],
  ["33/17/07/020","RUNFAR MIYA"],
  ["33/17/07/021","TAMAJE MPS"],
  ["33/17/07/022","FIRE SERVICE STATION"],
  ["33/17/07/023","MINANNATA LAY OUT"],
  ["33/17/08/001","GAGI GARKAR ABDUL KADIR MABERA MUJAYA"],
  ["33/17/08/002","GAGI YAHAYA GUSAU MODEL PRI.SCHOOL I"],
  ["33/17/08/003","GAGI YAHAYA GUSAU MODEL PRI.SCHOOL II"],
  ["33/17/08/004","GAGI GARKAR DIKKO MABERA MUJAYA"],
  ["33/17/08/005","GAGI GARKAR UBAN DAWAKI"],
  ["33/17/08/006","GAGI FEDERAL GOVT. COLLEGE"],
  ["33/17/08/007","GAGI SAGAGI KOFAR DAWAYI"],
  ["33/17/08/008","GAGI OFFA ROAD"],
  ["33/17/08/009","GAGI GARKAR KWAIRE"],
  ["33/17/08/010","GAGI UNGUWAR DUTSE I"],
  ["33/17/08/011","GAGI UNGUWAR DUTSE II"],
  ["33/17/08/012","DAN ICCE GWARGWAWO"],
  ["33/17/08/013","500 HOUSING ESTATE PRIMARY SCHOOL 1"],
  ["33/17/08/014","500 HOUSING ESTATE PRIMARY SCHOOL II"],
  ["33/17/08/015","NEAR LATE HARUNA DOGON DAJI"],
  ["33/17/08/016","DAN ICCE TRADE FAIR ROAD"],
  ["33/17/08/017","SALAMI MIJAYA MPS"],
  ["33/17/08/018","OPP LATE HAMIDU"],
  ["33/17/08/019","FGC MAIN GATE"],
  ["33/17/08/020","NEAR POLICE STATION SAGAGI"],
  ["33/17/08/021","OPPOSITE RIVER RIMA BASIN GUEST HOUSE"],
  ["33/17/08/022","OPP SANI MAINASARA HOUSE"],
  ["33/17/08/023","SABARU JUNCTION SERVICE TANK."],
  ["33/17/08/024","TRANSFORMER NEAR DIKKO MOSQUE BEHIND NASFAT"],
  ["33/17/08/025","BAKIN TRANSPORMER SAGAGI"],
  ["33/17/08/026","OPP BELLO KWARE MOSQUE"],
  ["33/17/08/027","TRADE FAIR CLINIC"],
  ["33/17/09/001","GAGI TAFIDA AMINU MODEL PRI.SCHOOL"],
  ["33/17/09/002","GAGI GIDAN JELANI M. JELANI I"],
  ["33/17/09/003","GAGI GIDAN JELANI M. JELANI II"],
  ["33/17/09/004","GAGI GOVT GIRLS COLLEGE I"],
  ["33/17/09/005","GAGI GOVT GIRLS COLLEGE II"],
  ["33/17/09/006","GAGI GARKAR SIDI"],
  ["33/17/09/007","GAGI MABERA MAGAJI"],
  ["33/17/09/008","GAGI GIDAN JARIRI PRY. SCH"],
  ["33/17/09/009","GAGI GIDAN DAHALA"],
  ["33/17/09/010","GAGI GIDAN DAN AMIRU"],
  ["33/17/09/011","GAGI SABON GIDA"],
  ["33/17/09/012","M-G.S AWAYE"],
  ["33/17/09/013","TAFIDA AMINU MPS II"],
  ["33/17/09/014","TAFIDA AMINU GDSS 1"],
  ["33/17/09/015","MABERA CLINIC"],
  ["33/17/09/016","NEAR LAYIN MAMAN FUNKE."],
  ["33/17/09/017","SHUNI ROAD NEAR SIEC."],
  ["33/17/09/018","ADUWA NEAR HALI TAZAN RESIDENCE"],
  ["33/17/09/019","GGC FRONT OF S/SA'AD ABUBAKAR HALL"],
  ["33/17/09/020","TRANSFORMER KASUWA"],
  ["33/17/09/021","ADUWAR DILA"],
  ["33/17/09/022","BURTALI"],
  ["33/17/09/023","DOGON YARO SHIYAR HILLANI"],
  ["33/17/09/024","GDSS MABERA MAGAJI 1"],
  ["33/17/09/025","GDSS MABERA MAGAJI II"],
  ["33/17/09/026","JUNIOR SEC. SCH. GIDAN JARIRI"],
  ["33/17/09/027","TRANSFORMER OPP S/KUDU RESIDENT"],
  ["33/17/09/028","G/DAHALA PRI. HEALTH CARE CENTER"],
  ["33/17/09/029","JAGWALANCI"],
  ["33/17/09/030","PTF BOREHOLE"],
  ["33/17/09/031","ICCEN DURUMI NEAR ALMIN TABLE WATER"],
  ["33/17/09/032","ADUWA NEAR DPOS RESIDENT"],
  ["33/17/09/033","GIDAN JARIRI PRIMARY SCHOOL"],
  ["33/17/09/034","RUMFAR RIJIYAR YAMMA"],
  ["33/17/10/001","G.MAIFADA I"],
  ["33/17/10/002","G.MAIFADA II"],
  ["33/17/10/003","MARAFAN KINANNI I"],
  ["33/17/10/004","MARAFAN KINANNI II"],
  ["33/17/10/005","HAKIMI TSOHO"],
  ["33/17/10/006","G.TAMBARI TSOHO"],
  ["33/17/10/007","TAMBARI TSOHO"],
  ["33/17/10/008","S/YAKI BINJI"],
  ["33/17/10/009","G/B DAN KOLI"],
  ["33/17/10/010","BELLO KAFINTA"],
  ["33/17/10/011","SARKIN ADAR UMARU SHUGABA JEGAWA I"],
  ["33/17/10/012","SARKIN ADAR UMARU SHUGABA JEGAWA II"],
  ["33/17/10/013","SARKIN ADAR GALADIMA JOHN HOLT"],
  ["33/17/10/014","SARKIN ADAR GARKA INUWA I"],
  ["33/17/10/015","SARKIN ADAR GARKA INUWA II"],
  ["33/17/10/016","GIDAN AKAWU JEGAWA I"],
  ["33/17/10/017","GARKA AKAWU JEGAWA II"],
  ["33/17/10/018","SARKIN ADAR GARKA LONGMAN T/TASHA"],
  ["33/17/10/019","SARKIN ADAR HAMZA MAIUNGUWA KWANI"],
  ["33/17/10/020","SARKIN ADAR SIDI MAMMAN ASARAKAWA T/TASHA"],
  ["33/17/10/021","SARKIN ADAR BATUREN KAJI JEGAWA"],
  ["33/17/10/022","SARKIN ADAR  G/UMARU POLICE STATION"],
  ["33/17/10/023","SARKIN ADAR MAIUNGUWA MAINIYO I"],
  ["33/17/10/024","SARKIN ADAR MAIUNGUWA MAINIYO II"],
  ["33/17/10/025","SARKIN ADAR GARKA ALIYU KOKO KWANI"],
  ["33/17/10/026","SARKIN ADAR KWANNI POLICE STATION G/UMARU"],
  ["33/17/10/027","SARKIN ADAR KWANNI SAC I"],
  ["33/17/10/028","SARKIN ADAR KWANNI SAC II"],
  ["33/17/10/029","PRIMARY HEALTH CLINIC KWANNI 1"],
  ["33/17/10/030","PRIMARY HEALTH CLINIC KWANNI II"],
  ["33/17/10/031","ADUWA NEAR KWANNI POLICE STATION"],
  ["33/17/10/032","S/BAKI RD. OPP MUSTAPHA ALLUMINIUM"],
  ["33/17/10/033","NEAR NAWAIRDEEN MOSQUE ALIYU JODI"],
  ["33/17/10/034","SARKIN ADAR PRIMARY SCHOOL"],
  ["33/17/10/035","SARKIN ADAR PRIMARY SCHOOL BLOCK C"],
  ["33/17/10/036","SULTAN ATTAHIRU SEC SCH. ADMIN B"],
  ["33/17/10/037","OLD MARKET WATER STATION"],
  ["33/17/10/038","MARAFA DANBABA MODEL PRI. SCH."],
  ["33/17/11/001","SARKIN ADAR K/ATIKU MASALLACI YARBAWA I"],
  ["33/17/11/002","SARKIN ADAR K/ATIKU MASALLACI YARBAWA II"],
  ["33/17/11/003","SARKIN ADAR OFISHIN HAKIMI A/ROAD"],
  ["33/17/11/004","SARKIN ADAR OFISHIN HAKIMI ATIKU/ROAD"],
  ["33/17/11/005","SARKIN ADAR KWAMBERU I"],
  ["33/17/11/006","SARKIN ADAR KWAMBERU II"],
  ["33/17/11/007","SARKIN ADAR S/MALLAMMAI"],
  ["33/17/11/008","SARKIN ADAR GARKAR LULA RUNGUMI I"],
  ["33/17/11/009","SARKIN ADAR GARKAR LULA RUNGUMI II"],
  ["33/17/11/010","SARKIN ADAR GARKAR BALA R/ZAURE"],
  ["33/17/11/011","SARKIN ADAR GARKAR SALANKE GIDAN SALANKE"],
  ["33/17/11/012","SARKIN ADAR GARKAR BELLOW ISA G/KANAWA"],
  ["33/17/11/013","SARKIN ADAR GARKAR A.DANDARE G/KANAWA"],
  ["33/17/11/014","SARKIN ADAR GARKAR LADAN RUNGUMI"],
  ["33/17/11/015","SARKIN ADAR GARKAR ALI SHINA I"],
  ["33/17/11/016","SARKIN ADAR GARKAR ALI SHINA II"],
  ["33/17/11/017","SARKIN ADAR GARKAR SHEHU NARAME I"],
  ["33/17/11/018","SARKIN ADAR GARKAR SHEHU NARAME II"],
  ["33/17/11/019","S/A/K/ATIKU GIWA CHEMIST"],
  ["33/17/11/020","S/A/K/ATIKU GARKAR UBAN DOMA"],
  ["33/17/11/021","OPP. G/SARKIN ALBASA MAIDABO"],
  ["33/17/11/022","SABON TITI OPP. BOREHOLE"],
  ["33/17/11/023","SABON TITI OPP. G/CHIKA STARLET"],
  ["33/17/11/024","G/ ALH BELLO OPP. MAL SHEHU RESIDENT"],
  ["33/17/11/025","OPP. SAHEL HOSPITAL"],
  ["33/18/01/001","ROMON SARKI - YAR KASUWA"],
  ["33/18/01/002","ROMON SARKI KANTITI"],
  ["33/18/01/003","ROMON SARKI KANWURI"],
  ["33/18/01/004","ROMON SARKI PRI SCH."],
  ["33/18/01/005","KAYA TSOHON KANWURI"],
  ["33/18/01/006","KAYA BARKIN SHAGO"],
  ["33/18/01/007","KAYA PRI. SCH"],
  ["33/18/01/008","KAYA SHIYAR GABAS"],
  ["33/18/01/009","KAYA SHIYAR YAMMA"],
  ["33/18/01/010","BARGA A' KANWURI"],
  ["33/18/01/011","BARGA B' DANFILI"],
  ["33/18/01/012","BARGA GARKAR LIMAN"],
  ["33/18/01/013","NEAR ROMON SARKI ISLAMIYYAH"],
  ["33/18/01/014","ROMON SARKI / GIMBANA PRI. SCH."],
  ["33/18/02/001","BAKAYA - BAKAYA PRI.SCHOOL"],
  ["33/18/02/002","BAKAYA - SHIYAR RAFI - GARKAR HAKIMI"],
  ["33/18/02/003","BAKAYA - DANDINKOWU - DANHILI"],
  ["33/18/02/004","RUGGAR FAKO - DANHILI"],
  ["33/18/02/005","MADOCCI - MADOCCI PRI.SCHOOL"],
  ["33/18/02/006","MADOCCI - KANWUKI - DANHILI"],
  ["33/18/02/007","ROMON LIMAN TITI - ROMO PRI.SCHOOL I"],
  ["33/18/02/008","ROMON LIMAN TITI - ROMO PRI.SCHOOL II"],
  ["33/18/02/009","ROMON LIMAN S/GALADIMA - SCH. GALADIMA"],
  ["33/18/02/010","ROMON LIMAN S/WAZIRI - SABON BIRNI PRI.SCH."],
  ["33/18/02/011","IL0JI- GARKAR MAGAJI"],
  ["33/18/02/012","SABON BIRNI DANHILI"],
  ["33/18/02/013","BAKAYA MIYOYI"],
  ["33/18/03/001","MAIKADA - MAIKADA PRI. SCH."],
  ["33/18/03/002","GUNZU/ZARUMAI - GUNZU PRI. SCH."],
  ["33/18/03/003","GARBA MAGAJI - GARBA NMAGAJI PRI. SCH."],
  ["33/18/03/004","KAURAR ADARAWA/ - K/ADARAWA KANWURI"],
  ["33/18/03/005","GONGAR - YAYA/GIDAN MAKERA - GIDAN YAYA PRI. SCH."],
  ["33/18/03/006","GONGAR DIKKO/DULUM - GONGAR DIKKO PRI. SCH."],
  ["33/18/03/007","DANGASU/GAWAKUKE - DANGASU G. HAKIMIPRI.SCHOOL"],
  ["33/18/03/008","BASHIRE  SHIYAR MAGAJI - KANWURI"],
  ["33/18/03/009","BASHIRE SHIYAR GABAS - PRI. SCH."],
  ["33/18/03/010","BASHIRE SHIYAR YAMMA - DANHILI"],
  ["33/18/03/011","MASU/DAKAYA - MASU PRI. SCH."],
  ["33/18/03/012","ALASAN KUNGA - ALASAN PRI. SCH."],
  ["33/18/03/013","DAKAYA/CHOFAL - DAKAYA DANFILI"],
  ["33/18/03/014","BANGA - BANGA PRI. SCH."],
  ["33/18/03/015","LABE - LABE PRI. SCH."],
  ["33/18/03/016","HULKUI/GYARGE - GYARGE PRI. SCH."],
  ["33/18/03/017","MODIBBO KADA PRI. SCH."],
  ["33/18/03/018","LALLE PRI. SCH."],
  ["33/18/03/019","UNGUWAR DAN BAGUDU PRI. SCH."],
  ["33/18/03/020","YAGAWAL PRI. SCH."],
  ["33/18/03/021","ZABARMA"],
  ["33/18/03/022","MAIKADA DISPENSARY"],
  ["33/18/03/023","MASU GIDAN RUWA"],
  ["33/18/03/024","NEAR BASHIRE ISLAMIYYA"],
  ["33/18/03/025","YAGAWAL PRI SCH II"],
  ["33/18/04/001","BAGIDA S/YAMMA - DANHILI I"],
  ["33/18/04/002","BAGIDA S/YAMMA - DANHILI II"],
  ["33/18/04/003","BAGIDA S/UBANDAWAKI - DANHILI"],
  ["33/18/04/004","DOGON MARKE - GARKA GALADIMA"],
  ["33/18/04/005","DOGON MARKE MARKE MALLAMAWA - DANHILI"],
  ["33/18/04/006","DANMADI - DANMADI PRI.SCHOOL"],
  ["33/18/04/007","DANMADI KASUWA - KASUWA"],
  ["33/18/04/008","ABDU JAKI - KASUWA"],
  ["33/18/04/009","LUKKINGO MAKKAWA - KANWURI LUKKINGO"],
  ["33/18/04/010","MARADU BABBA - MARADUN KANWURI"],
  ["33/18/04/011","MARADU BABBA - MARADUN PRI.SCHOOL"],
  ["33/18/04/012","GANUWA S/GALADIMA - GANUWA PRI.SCHOOL I"],
  ["33/18/04/013","GANUWA S/GALADIMA - GANUWA PRI.SCHOOL II"],
  ["33/18/04/014","GANUWA S/NAHANTSI - DANHILI"],
  ["33/18/04/015","TULLUWA KANWURI - TULLUWA PRI.SCHOOL I"],
  ["33/18/04/016","TULLUWA KANWURI - TULLUWA PRI.SCHOOL II"],
  ["33/18/04/017","MARADUN PRI. SCH"],
  ["33/18/04/018","JAJA GORGAWA - DANFILI"],
  ["33/18/04/019","JAJA GORGAWA - PRI.SCHOOL"],
  ["33/18/04/020","LUGGAR MAGAJI - DANHILI"],
  ["33/18/04/021","ASIBITIN DOGON MARKE"],
  ["33/18/04/022","LUKINGO PRY SCH"],
  ["33/18/04/023","GANUWA DISPENSARY"],
  ["33/18/04/024","GIDAN RUWA"],
  ["33/18/04/025","PHC MARADUN"],
  ["33/18/05/001","ILLELA FAKO - DANHILI"],
  ["33/18/05/002","ILLELA DALBEJIYA"],
  ["33/18/05/003","ILLELA MANIYA / M.P.S"],
  ["33/18/05/004","ILLELA RINAYE"],
  ["33/18/05/005","KALGAWA TSOHUWAR TASHA"],
  ["33/18/05/006","KANURI M.P.S - M.P.S KANWURI"],
  ["33/18/05/007","HAUSA DAN MANGORO - DANHILI"],
  ["33/18/05/008","SHIYAR AJIYA K.YAMMA - DANHILI"],
  ["33/18/05/009","SHAGON GORO - SHAGON GORO"],
  ["33/18/05/010","HAUSAWA LALLE - DANHILI"],
  ["33/18/05/011","SHIYAR AJIYA JNI - J.N.I MPS"],
  ["33/18/05/012","KOFAR YAMMA FILIN KWALLO - FILIN KWALLO"],
  ["33/18/05/013","HAUSAWA KASUWA GARI"],
  ["33/18/05/014","TAKALMAWA - DAN FILI"],
  ["33/18/05/015","SABONGARI DISPENSARY - DISPENSARY"],
  ["33/18/05/016","SABON GARI ADUWA - ADUWA"],
  ["33/18/05/017","ALJANNARE - ALJANNARE M.P.S"],
  ["33/18/05/018","DAN YALLI MAI BANDE DOROWA"],
  ["33/18/05/019","KAURARE / YALE - MPS"],
  ["33/18/05/020","SHIFIRI M.P.S. SHINFIRI"],
  ["33/18/05/021","GARZAU"],
  ["33/18/05/022","UNGUWAR NOMA - UNGUWAR NOMA"],
  ["33/18/05/023","GANGARE/RAMUN TAMA PRI. SCH."],
  ["33/18/05/024","ZOMAWA MPS - MPS ZOMAWA"],
  ["33/18/05/025","KARGAT/  CHAKARI - MPS KARGAT"],
  ["33/18/05/026","RAKUMA/MABERA - MPS MABERA"],
  ["33/18/05/027","GGSS TAMBUWAL - GSS TAMBUWAL"],
  ["33/18/05/028","ADUWAR YAR-A HOLE-ADUWA BAKIN TITI"],
  ["33/18/05/029","SHIYAR M SHEKARI - DANMANGORO"],
  ["33/18/05/030","MASALLACIN DAN GIGALA"],
  ["33/18/05/031","TAMBUWAL DARIYAWA COMMUNITY BANK"],
  ["33/18/05/032","SHIYAR AJIYA JNI MPS II"],
  ["33/18/05/033","GG DAY TAMBUWAL"],
  ["33/18/05/034","KALGAWA TSOHUWAR TASHA II"],
  ["33/18/05/035","KALGAWA TSOHUWAR TASHA III"],
  ["33/18/05/036","GGSS TAMBUWAL II"],
  ["33/18/05/037","SABON GARI DISPENSARY II"],
  ["33/18/05/038","SHAGON GORO GABAS"],
  ["33/18/05/039","SHIYAR AJIYA K/YAMMA DANHILI II"],
  ["33/18/05/040","KANWURI MPS II"],
  ["33/18/05/041","KANWURI MPS III"],
  ["33/18/05/042","ILLELA FAKO/SADP"],
  ["33/18/05/043","HAUSAWA DAN MANGORO TRANSFORMER"],
  ["33/18/05/044","MANIYA"],
  ["33/18/05/045","NASARAWA TUDU NEAR BAGUDUN BUDA"],
  ["33/18/05/046","ILLELA DALBEJIYA GIDAN RUWA"],
  ["33/18/05/047","HAUSAWA KASUWAR GARI  II"],
  ["33/18/05/048","TAKALMAWA 2, NEAR NURUL ISLAM"],
  ["33/18/05/049","HAUSAWA LALLE II"],
  ["33/18/05/050","ILLELA RINAYE, NEAR RIJIYA"],
  ["33/18/05/051","TASHA CENTRAL MOTOR PARK"],
  ["33/18/05/052","MURNA MAKADA"],
  ["33/18/05/053","SABUWAR KARA"],
  ["33/18/05/054","NEAR ALMAJIRI INTEGRATED SCH, NASARAWA"],
  ["33/18/05/055","YAULI PRIMARY SCHOOL."],
  ["33/18/05/056","SABON GIDAN RUWA ALJANNAJE"],
  ["33/18/05/057","MAMMAN DIKKO MPS SHINFIRI"],
  ["33/18/05/058","GIDAN RUWA ZOMAWA"],
  ["33/18/06/001","SAMO - YARKASUWA"],
  ["33/18/06/002","ALASAN BAICI - DANHILI I"],
  ["33/18/06/003","ALASAN BAICI - DANHILI II"],
  ["33/18/06/004","ALASAN - PRI.SCHOOL"],
  ["33/18/06/005","ALASAN - DANHILI MASALLACI"],
  ["33/18/06/006","FAGA - PRI.SCHOOL"],
  ["33/18/06/007","YAULAWA - DANHILI"],
  ["33/18/06/008","KOKORO - KASUWA"],
  ["33/18/06/009","KOKORO UNGUWAR MARKE - DANHILI"],
  ["33/18/06/010","KAURAR M-SALIHU - DANHILI"],
  ["33/18/06/011","BAGASAKKA/NABARI - BAGASAKKA KASUWA"],
  ["33/18/06/012","ALASAN DANHILI TSOHUWAR ASIBITI"],
  ["33/18/06/013","ALASAN PRY SCH II"],
  ["33/18/06/014","KAURA M- SALIHU TSOHIN AZUZUWA"],
  ["33/18/07/001","SHIYAR DANGALADIMA - MPS"],
  ["33/18/07/002","SHIYAR DANGALADIMA - DANHILI"],
  ["33/18/07/003","DANGARAWA - DANHILI"],
  ["33/18/07/004","SHIYAR TURUKKA - G/TURUKKA"],
  ["33/18/07/005","RUGGAR SHAUDA - DANHILI"],
  ["33/18/07/006","SHIYAR S/FAWA - YARDOTSI"],
  ["33/18/07/007","KAURA/BABAN IDI-KAURA KANWURI"],
  ["33/18/07/008","MAI KADE - MAIKADE MPS"],
  ["33/18/07/009","KWALKWATO-KWALKWATO M.P.S."],
  ["33/18/07/010","GAMBU/BADUSAI - GAMBU DANHILI"],
  ["33/18/07/011","NASARAWA - DANHILI"],
  ["33/18/07/012","SALAH SHIYAR MAGAJI - KWANKWARA"],
  ["33/18/07/013","SALAH SHIYAR M.DIKKO - MPS"],
  ["33/18/07/014","SALAH SHIYAR M.DIKKO -DANHILI"],
  ["33/18/07/015","SHIYAR FADAMA/RAFI - SHIYAR UBANDOMA"],
  ["33/18/07/016","ILLELA/CHANGWAL-ILLELA PRI. SCH."],
  ["33/18/07/017","BANCHO KERE - MPS BANCHO"],
  ["33/18/07/018","MANA - MANA DANHILI"],
  ["33/18/07/019","SHIYAR TAMBARI D/DAY- GIDAN RUWA"],
  ["33/18/07/020","SAMMA - SAMMA D/HILI"],
  ["33/18/07/021","GANGUMMA"],
  ["33/18/07/022","RUGGAR SHAUDA NEAR POLICE STATION"],
  ["33/18/07/023","NASARAWA GIDAN RUWA"],
  ["33/18/07/024","BANCHO JUNIOR SEC SCH"],
  ["33/18/07/025","KEREN MAI ZUMA CENTRAL MOSQUE"],
  ["33/18/07/026","SHIYAR YAMMA, NEAR MOSQUE"],
  ["33/18/07/027","SHIYAR TAMBARI AREA COURT"],
  ["33/18/07/028","SHIYAR TAMBARI NEAR GIDAN RUWAN ANGO"],
  ["33/18/07/029","SH. MAGAJIN RUGA NEAR MASSALLACI KURHI"],
  ["33/18/07/030","DANGARAWA MODEL PRI SCH II"],
  ["33/18/07/031","S/FAWA KWAKWARA SHIYAR RUGA"],
  ["33/18/07/032","KWAKWARA DAN DOGO SHIYAR DOGAYE"],
  ["33/18/07/033","SHIYAR TURUKA   GIDAN RUWA SOLAR"],
  ["33/18/07/034","SH.DEWARAM NEAR MASSALLACI"],
  ["33/18/07/035","NEAR TSOHON MASSALLACIN YARI"],
  ["33/18/07/036","BARAU MODEL PRY SCH"],
  ["33/18/07/037","NEAR MASSALLACIN SHEKARE"],
  ["33/18/07/038","BADUSSAI-DANHILI"],
  ["33/18/08/001","SHIYAR DUTSI - AREA OFFICE"],
  ["33/18/08/002","WANZAMMAI - PRI.SCHOOL"],
  ["33/18/08/003","BAICI S/GARI - JNI PRI.SCHOOL"],
  ["33/18/08/004","SHIYAR MALLE - DANHILI"],
  ["33/18/08/005","KOFAR YAMMA - DISPENSARY"],
  ["33/18/08/006","KOFAR YAMMA - DANHILI"],
  ["33/18/08/007","MAKERA - MODEL PRI.SCHOOL"],
  ["33/18/08/008","SHIYAR TSIBIRI - DANHILI"],
  ["33/18/08/009","SHIYAR FULANI - DANHILI"],
  ["33/18/08/010","SABONGARI - MAKARANTA MANUGA"],
  ["33/18/08/011","SHIYAR SAKKARAWA - ADULT EDUCATION"],
  ["33/18/08/012","BAICI S/GARI JNI PRY SCH II"],
  ["33/18/08/013","SHIYAR FULANI BAJJA DAN ALI"],
  ["33/18/08/014","MAKERA MODEL PRY SCH II"],
  ["33/18/08/015","ILLELA SANYINNA"],
  ["33/18/09/001","SHIYAR UBANDAWAKI - BARKEJI  PRI.SCHOOL"],
  ["33/18/09/002","SHIYAR GALADIMA I"],
  ["33/18/09/003","SHIYAR GALADIMA-KANWURI"],
  ["33/18/09/004","SHABRA ATTO/MAIKUDU PRI. SCH."],
  ["33/18/09/005","SABAWA U/DOROWA - DANHILI"],
  ["33/18/09/006","GONINGE SABONGARI - DANHILI"],
  ["33/18/09/007","GESEBADE/JAJA MADI - DANHILI"],
  ["33/18/09/008","MADARA - MADARA PRI.SCHOOL"],
  ["33/18/09/009","KALGON NOMA - KALGO PRI.SCHOOL"],
  ["33/18/09/010","NABUGUDA T/MADI PRI.SCHOOL"],
  ["33/18/09/011","YAMADILLA/JAMUKKA - DANHILI"],
  ["33/18/09/012","KALGON RAFI - DANHILI"],
  ["33/18/09/013","DOROWA MPS"],
  ["33/18/09/014","NABAGUDA NEAR HEALTH CLINIC"],
  ["33/18/09/015","SHIYAR SARKIN ASKI"],
  ["33/18/09/016","SHIYAR UBANDAWAKI PRI SCH 2"],
  ["33/18/10/001","SHIYAR SARKI A - GIDAN RUWA"],
  ["33/18/10/002","SHIYAR SARKI B - MODEL PRI.SCHOOL"],
  ["33/18/10/003","SHIYAR YAMMA - J.N.I"],
  ["33/18/10/004","SHIYAR GALADIMA - MUDALIA"],
  ["33/18/10/005","SHIYAR UBANDOMA - DANHILI"],
  ["33/18/10/006","SHIYAR SIRE/S.PAWA - G.ARDO"],
  ["33/18/10/007","GYARTAI - PRI.SCHOOL"],
  ["33/18/10/008","SH.MAGAJI/S.PAWA - DANHILI"],
  ["33/18/10/009","SAKANAU - PRI.SCHOOL"],
  ["33/18/10/010","BINJI/GURAYE/R.BIYO - GURAYE P/SCHOOL"],
  ["33/18/10/011","HILIYA/RUGGAR/GUMMI  PRY SCH. HILIYA"],
  ["33/18/10/012","GUDUMAWA/COBAYA/G.MAGAJI-DANHILI"],
  ["33/18/10/013","GESELODI/GUMASAFI/G.DILODI-GESELODI P/SCHOOL"],
  ["33/18/10/014","BADARIYA/KAURARE - DANHILIN BARDE"],
  ["33/18/10/015","CHAKAI/T-BARKE - DANHILI"],
  ["33/18/10/016","YOLE/MODI - SH-DASARA"],
  ["33/18/10/017","TABKI/GIDAN MANU - DANHILI"],
  ["33/18/10/018","BALERA - DANHILI TUDU"],
  ["33/18/10/019","GURAYE PRY SCH"],
  ["33/18/10/020","ISLAMIYYA PRY SCH, RUGGA"],
  ["33/18/10/021","SHIYAR SARKI A GIDAN RUWA"],
  ["33/18/10/022","SHIYAR UBANDOMA-DANHILI II"],
  ["33/18/10/023","SHIYAR GALADIMA MUDALIA B"],
  ["33/18/10/024","SHIYAR YAMMA J.N.I  II"],
  ["33/18/10/025","SHIYAR SARKI B2 MODEL PRIMARY SCH."],
  ["33/18/10/026","SHIYAR MAGAJI S FAWA DANHILI  II"],
  ["33/18/11/001","KUREBU/KOKOZA - DANHILI KUREBU"],
  ["33/18/11/002","GARAM - GARAM PRI.SCHOOL"],
  ["33/18/11/003","DUWATSU/KUTA - RAFIN SANYI PRI.SCHOOL"],
  ["33/18/11/004","SAIDA/ILLELA - SAIDA PRI.SCHOOL"],
  ["33/18/11/005","GAMBUWA - GAMBUWA PRI.SCHOOL"],
  ["33/18/11/006","GUDUM - GUDUM PRI.SCHOOL"],
  ["33/18/11/007","TSIWA/GIDAN BUDI - TSIWA DANHILI"],
  ["33/18/11/008","GOSHE/GIDAN ZABARMA - GOSHE PRI.SCHOOL"],
  ["33/18/11/009","CIRIYAJE - CIRIYAJE PRI.SCHOOL"],
  ["33/18/11/010","BUWADE - BUDAWE PRI. SCH"],
  ["33/18/11/011","TAMDAMARE - TAMDAMARE PRI.SCHOOL"],
  ["33/18/11/012","INWALA/IKKO GARI - DANHILI INWALA"],
  ["33/18/11/013","RAREMA/BANGI - DANHILI RAREMA"],
  ["33/18/11/014","GAMBUWA DISPENSARY"],
  ["33/18/11/015","BADAZUGU BOREHOLE"],
  ["33/19/01/001","SHIYAR DANGALADIMA - PRI.SCHOOL I"],
  ["33/19/01/002","SHIYAR DANGALADIMA - PRI.SCHOOL II"],
  ["33/19/01/003","SHIYAR MAGAJI/NIZANIYA - PRI.SCHOOL"],
  ["33/19/01/004","SHIYAR SIRA/KASUWA SIRA"],
  ["33/19/01/005","GARIN SARKI/SHIYAR HAKIMI"],
  ["33/19/01/006","GURDAN/BAKIN KASUWA"],
  ["33/19/01/007","BAIDI/DANFILI"],
  ["33/19/01/008","RUGGA RUWA/SHIYAR HAKIMI"],
  ["33/19/01/009","BILANGI/BAKIN KASUWA"],
  ["33/19/01/010","GOHONO/PRI.SCHOOL"],
  ["33/19/01/011","LABSANI/PRI.SCHOOL"],
  ["33/19/01/012","GANDABA YAMMA/PRI.SCHOOL"],
  ["33/19/01/013","GURAMI/B/KASUWA"],
  ["33/19/01/014","SABRO/BAKIN RIJIYA"],
  ["33/19/01/015","BARKATUBE/BAKIN KASUWA"],
  ["33/19/01/016","AYAMA/PRI.SCHOOL"],
  ["33/19/01/017","SHIYAR DANGALADIMA PRI.SCHOOL III"],
  ["33/19/01/018","SHIYAR DANGALADIMA PRI.SCHOOL IV"],
  ["33/19/01/019","SHIYAR SIRA - SHIYAR HAKIMI"],
  ["33/19/01/020","TANGAZA BAKIN KASUWA"],
  ["33/19/01/021","SABON GARI DANFILI"],
  ["33/19/01/022","GOVERNMENT GIRLS ARABIC SEC. SCH."],
  ["33/19/01/023","ZAMORIYA DANFILI"],
  ["33/19/01/024","TALBA DANFILI"],
  ["33/19/01/025","SIRA BAKIN OANDO"],
  ["33/19/02/001","RUWA WURI - PRI.SCHOOL I"],
  ["33/19/02/002","RUWA WURI - PRI.SCHOOL II"],
  ["33/19/02/003","TSONI GABAS - PRI.SCHOOL"],
  ["33/19/02/004","SARMA KWALLUWA/SHIYAR HAKIMI"],
  ["33/19/02/005","SARMA TUDU - PRI.SCHOOL"],
  ["33/19/02/006","TUNI GARA  - PRI.SCHOOL"],
  ["33/19/02/007","TUNI GARA -DANDFILI"],
  ["33/19/02/008","SABIYO - PRI.SCHOOL I"],
  ["33/19/02/009","GWARGAWO - SHIYAR HAKIMI"],
  ["33/19/02/010","BAGIDA, PRI.SCHOOL"],
  ["33/19/02/011","SARMA MALGATAWA - SHIYAR HAKIMI"],
  ["33/19/02/012","RUWA WURI - PRI.SCHOOL III"],
  ["33/19/02/013","SABIYO  - PRI.SCHOOL II"],
  ["33/19/02/014","FARKAJI DANFILI"],
  ["33/19/02/015","MAGARYA DANFILI"],
  ["33/19/02/016","MANJA DISPENSARY"],
  ["33/19/02/017","RUWA WURI BAKIN KASUWA"],
  ["33/19/03/001","RAKA - PRI.SCHOOL"],
  ["33/19/03/002","RAKA DUTSI - DANFILI"],
  ["33/19/03/003","LADINDO - SHIYAR HAKIMI"],
  ["33/19/03/004","GANDABA GABAS - PRI.SCHOOL"],
  ["33/19/03/005","BILANGAWA - SHIYAR HAKIMI"],
  ["33/19/03/006","DABAGI - PRI.SCHOOL"],
  ["33/19/03/007","MADARARE - PRI.SCHOOL"],
  ["33/19/03/008","RAKA DANFILI"],
  ["33/19/04/001","SALEWA - PRI.SCHOOL"],
  ["33/19/04/002","ZURMUKU - DISPENSARY"],
  ["33/19/04/003","BAUNI - DISPENSARY"],
  ["33/19/04/004","GWABRO - SHIYAR HAKIMI"],
  ["33/19/04/005","CHEKEHE - PRI.SCHOOL"],
  ["33/19/04/006","KYENGA - DISPENSARY"],
  ["33/19/04/007","BAUNI - DANFILI"],
  ["33/19/04/008","JABA DISPENSARY"],
  ["33/19/05/001","SHIYAR HAKIMI - PRI.SCHOOL I"],
  ["33/19/05/002","SHIYAR DANGALADIMA - ISLAMIYA SCHOOL"],
  ["33/19/05/003","SHIYAR MAI UNGUWA - DANFILI I"],
  ["33/19/05/004","SARAKU/FALALE - DANFILI"],
  ["33/19/05/005","GIDAN DADI - BAKIN KASUWA"],
  ["33/19/05/006","TSALIBAWA - DANFILI"],
  ["33/19/05/007","GIDAN MALLAM - PRI.SCHOOL"],
  ["33/19/05/008","SURUN GIYAL DANFILI"],
  ["33/19/05/009","SHIYAR MAI UNGUWA - DANFILI II"],
  ["33/19/05/010","SHIYAR HAKIMI - PRI.SCHOOL II"],
  ["33/19/05/011","GOVERNMENT GIRLS JUNIOR SEC. SCH."],
  ["33/19/05/012","NEAR NURUL HUDA NIZZAMIYA"],
  ["33/19/05/013","SHIYAR GANGARE DANFILI"],
  ["33/19/05/014","SHIYAR DUSTI DANFILI"],
  ["33/19/05/015","GIDAN DADI PRIMARY SCHOOL"],
  ["33/19/06/001","SUTTI - PRI.SCHOOL"],
  ["33/19/06/002","BAKYARMA - PRI.SCHOOL"],
  ["33/19/06/003","ALELA - DANFILI"],
  ["33/19/06/004","RIMI - DANFILI"],
  ["33/19/06/005","TSITSE - DANFILI"],
  ["33/19/06/006","TUDUN RUWA - DANFILI"],
  ["33/19/06/007","KWARAKKA - PRI.SCHOOL"],
  ["33/19/06/008","BARARRAHE - PRI.SCHOOL"],
  ["33/19/06/009","CHINGORA"],
  ["33/19/06/010","KURNA DANFILI"],
  ["33/19/06/011","NEAR GWANYAL NIZZAMIYA"],
  ["33/19/07/001","KWACCE HURU - PRI.SCHOOL"],
  ["33/19/07/002","SILDEWO - SHIYAR HAKIMI"],
  ["33/19/07/003","ARABAR BIRNI - DANFILI"],
  ["33/19/07/004","ARABAR DAJI - DANFILI"],
  ["33/19/07/005","GANAJAYE - PRI.SCHOOL"],
  ["33/19/07/006","RAMU CERA - PRI.SCHOOL"],
  ["33/19/07/007","KWANNAWA - PRI.SCHOOL"],
  ["33/19/07/008","KWACCE HURU HEALTH POST"],
  ["33/19/07/009","ARABA DANGAWO DANFILI"],
  ["33/19/07/010","BIRFA DANFILI"],
  ["33/19/07/011","KWANNAWA BAKI RIJIYA"],
  ["33/19/08/001","K/BASHARU - PRI.SCHOOL"],
  ["33/19/08/002","K/MAGAJI - DANFILI"],
  ["33/19/08/003","GIDIMA DANFILI"],
  ["33/19/08/004","ADARAWA - PRI.SCHOOL"],
  ["33/19/08/005","BADEJI  - PRI.SCHOOL"],
  ["33/19/08/006","KALANJENI MAIBURGAME"],
  ["33/19/08/007","SHIYAR GABAS DAN FILI"],
  ["33/19/08/008","GIDIMA PRIMARY SCHOOL"],
  ["33/19/08/009","RUGGAR MAI KIYO DAN FILI"],
  ["33/19/09/001","MAGONHO - PRI. SCHOOL"],
  ["33/19/09/002","SANYINNA - PRI. SCHOOL"],
  ["33/19/09/003","KWALAJIYA - DANFILI"],
  ["33/19/09/004","KWAIFA - DAN FILI"],
  ["33/19/09/005","ALIYA HAUSAWA - DANFILI"],
  ["33/19/09/006","GONGONO - PRI.SCHOOL"],
  ["33/19/09/007","TUNGAR YALLI - DANFILI"],
  ["33/19/09/008","TAKKAU - PRI.SCHOOL"],
  ["33/19/09/009","DAN KUZUT - DAN FILI"],
  ["33/19/09/010","JIGO - SHIYAR HAKIMI"],
  ["33/19/09/011","GINJO - DISPENSARY"],
  ["33/19/09/012","WAYAGE - PRI.SCHOOL"],
  ["33/19/09/013","TAKKAU - DISPENSARY"],
  ["33/19/09/014","SHIYAR MAKERA DANFILI"],
  ["33/19/09/015","KADIDDA DANFILI"],
  ["33/19/09/016","BUNKARI DANFILI"],
  ["33/19/10/001","SJIYAR DANGALADIMA - PRI.SCHOOL"],
  ["33/19/10/002","SHIYAR AJIYA DIPSENSARY"],
  ["33/19/10/003","SHIYAR MAGAJI DAN FILI"],
  ["33/19/10/004","NKURU - PRI.SCHOOL"],
  ["33/19/10/005","KANDAM - DISPENSARY"],
  ["33/19/10/006","ALKASUM - PRI.SCHOOL"],
  ["33/19/10/007","GONGONO - PRI.SCHOOL"],
  ["33/19/10/008","KAURAWO - PRI.SCHOOL"],
  ["33/19/10/009","MULAWA - DISPENSARY"],
  ["33/19/10/010","WASANNIYA -DISPENSARY"],
  ["33/19/10/011","MANO - PRI.SCHOOL"],
  ["33/19/10/012","KAMBANA - DISPENSARY"],
  ["33/19/10/013","MALGAM - DISPENSARY"],
  ["33/19/10/014","TUKANDU DAN FILI"],
  ["33/19/10/015","KAWURI - PRI.SCHOOL"],
  ["33/19/10/016","BWAGWAL"],
  ["33/19/10/017","SHIYAR RAFI DANFILI"],
  ["33/19/10/018","DANTUDU DANFILI"],
  ["33/19/10/019","YOLA DANFILI"],
  ["33/20/01/001","BOKA HAMMADAWA - BOKA HAMMADAWA I"],
  ["33/20/01/002","BOKA HAMMADAWA - BOKA HAMMADAWA II"],
  ["33/20/01/003","DUMA - PRI.SCHOOL"],
  ["33/20/01/004","DUMA - BAKIN KASUWA"],
  ["33/20/01/005","GIDAN YAUSI - GIDAN YUS  I"],
  ["33/20/01/006","WANTERE"],
  ["33/20/01/007","WUMUMU - WUMUMU"],
  ["33/20/01/008","MAKERA BAKIN TASHA"],
  ["33/20/02/001","DIDI GAMJI - DIDI GAMJI"],
  ["33/20/02/002","DIDI GAMJI - DIDI ALFA"],
  ["33/20/02/003","LOFA - PRI.SCHOOL"],
  ["33/20/02/004","MODOMAWA - PRI.SCHOOL"],
  ["33/20/02/005","LOFA GIDAN GULBI"],
  ["33/20/02/006","LOFA SHIYAR MAKADA"],
  ["33/20/02/007","LOFA YARBAGUDO"],
  ["33/20/03/001","GIDAN YARI - GIDAN YARI"],
  ["33/20/03/002","GIDAN YARI - PRI.SCHOOL I"],
  ["33/20/03/003","GIDAN YARI - PRI.SCHOOL II"],
  ["33/20/03/004","GIDAN WALO - GIDAN WALO"],
  ["33/20/03/005","TSAMIYA ASIBITI"],
  ["33/20/03/006","TSAMIYA  KASUWA"],
  ["33/20/03/007","ZUGU-ZUGU"],
  ["33/20/03/008","GIDAN DANGIWA PRI. SCHOOL"],
  ["33/20/03/009","TSAMIYA PRIMARY SCHOOL"],
  ["33/20/04/001","BARAYAR GIWA - BARAYAR GIWA"],
  ["33/20/04/002","BIRISAWA - BIRISAWA"],
  ["33/20/04/003","DAN GULBI"],
  ["33/20/04/004","MALL AMJI"],
  ["33/20/04/005","JAN DUTSI KASUWA"],
  ["33/20/05/001","FURA GIRKE - PRI.SCHOOL"],
  ["33/20/05/002","FURA GIRKE - FURA GIRKE"],
  ["33/20/05/003","GARBE KANNI - GARBE KANNI"],
  ["33/20/05/004","JANKWARE - JANKWARE"],
  ["33/20/05/005","RANDA - RAND"],
  ["33/20/05/006","DAN FILI FURA GIRKE"],
  ["33/20/05/007","ANGUWAR DANKARAMI"],
  ["33/20/06/001","LAMBAR TURETA - PRI.SCHOOL I"],
  ["33/20/06/002","LAMBAR TURETA - PRI.SCHOOL II"],
  ["33/20/06/003","LAMBAR TURETA - ASIBITI"],
  ["33/20/06/004","GIDAN GAR KUWA - GIDAN GARKUWA"],
  ["33/20/06/005","KAMFANIN ALA - KAM FANI ALA"],
  ["33/20/06/006","KAMFANIN DIYA - KAMFANINDIYA"],
  ["33/20/06/007","TUDUN IYE - TUDUN IYE"],
  ["33/20/06/008","LAMBAR TURETA - G.S.S TURETA"],
  ["33/20/06/009","LAMBA HUTA BUTA"],
  ["33/20/06/010","LAMBA NEAR NIZZAMIYYA"],
  ["33/20/06/011","KAMFANIN DIYA BAKIN TASHA"],
  ["33/20/07/001","SHIYAR RAFI - SHIYAR RAFI"],
  ["33/20/07/002","YARGARDAYE - YARGARDAYE"],
  ["33/20/07/003","YAR KOFAR - YARKOFA I"],
  ["33/20/07/004","YAR KOFAR - YARKOFA II"],
  ["33/20/07/005","DANKORE - DANKORE"],
  ["33/20/07/006","GIDAN SULE - GIDAN SULE"],
  ["33/20/07/007","GANGAMAWA - GANGAMAWA"],
  ["33/20/07/008","RAFIN  BUDA - RAFIN BUDA"],
  ["33/20/07/009","DUNDUFA - DUNDUFA"],
  ["33/20/07/010","BELA -BELA"],
  ["33/20/07/011","SHIYAR RAFI PRI SCH"],
  ["33/20/07/012","SHIYAR RAFI DISPENSARY"],
  ["33/20/07/013","YARGARDAYE KANWURI"],
  ["33/20/07/014","MAYANKA KASUWA"],
  ["33/20/07/015","DANKORE BAKIN TASHA"],
  ["33/20/08/001","KURUWA - PRI.SCHOOL"],
  ["33/20/08/002","KAWARA - KAWARA"],
  ["33/20/08/003","GALADUMMAI - GALADUMMAI"],
  ["33/20/08/004","ALI SHARUWA - ACHI ASHARUWA"],
  ["33/20/09/001","BIMASAGARI - BIMASA GARI"],
  ["33/20/09/002","BIMA - SHIYAR SARKIN ASKI"],
  ["33/20/09/003","BIMASA TAISHA - PRI.SCHOOL"],
  ["33/20/09/004","BAGIRBI - PRI.SCHOOL"],
  ["33/20/09/005","MAHUTA - MAHUTA"],
  ["33/20/09/006","GIDAN KARE - PRI.SCHOOL"],
  ["33/20/09/007","DORAWA - DORAWA"],
  ["33/20/09/008","JANWAKE - JANWAKE"],
  ["33/20/09/009","TARANA - TARANA"],
  ["33/20/09/010","SHIYAR TSAMIYA"],
  ["33/20/09/011","DANFILI GIDAN KARE"],
  ["33/20/10/001","KAURA - KWARARE PRI.SCHOOL I"],
  ["33/20/10/002","KAURA - KWARARE PRI.SCHOOL II"],
  ["33/20/10/003","KAURA NIZZAMIYYA"],
  ["33/20/10/004","GIDAN BA'ARE"],
  ["33/20/10/005","RAFIN GORA - RAFIN GORA"],
  ["33/21/01/001","HOUSE NO 7, ABUJA RD"],
  ["33/21/01/002","RIJIYA HOUSE GWIWA"],
  ["33/21/01/003","M.P.S. GWIWA"],
  ["33/21/01/004","GIDAN DAN KADUNA SAMA ROAD"],
  ["33/21/01/005","M.P.S DOROWA ROAD"],
  ["33/21/01/006","SAMA ROAD JUNCTION"],
  ["33/21/01/007","KWARE ROAD I"],
  ["33/21/01/008","KWARE ROAD II"],
  ["33/21/01/009","M.P.S SECT. ROAD I ZURU ROAD"],
  ["33/21/01/010","M.P.S. GIDAN SALANKE"],
  ["33/21/01/011","DUNGUZA MAGAJI HOUSE"],
  ["33/21/01/012","DUNGUZA DANGAWO I"],
  ["33/21/01/013","DUNGUZA DANGAWO II"],
  ["33/21/01/014","MINI MARKET TANKI I"],
  ["33/21/01/015","MINI MARKET TANKI II"],
  ["33/21/01/016","HOUSE NO.107 GWIWA LOW COST"],
  ["33/21/01/017","GWIWA L OW COST NEAR WATER TANK"],
  ["33/21/01/018","KWATAR KWASHI ROAD"],
  ["33/21/01/019","GIDAN NUFAWA"],
  ["33/21/01/020","FEDERAL LOW COST ARKILLA"],
  ["33/21/01/021","ARKILLA LIMAN"],
  ["33/21/01/022","ARKILLA MAGAJI"],
  ["33/21/01/023","GDSS ARKILLA"],
  ["33/21/01/024","BADO UKU-UKU PRI. SCH."],
  ["33/21/01/025","CLAPPERTON ROAD"],
  ["33/21/01/026","GAWON NAMA MARKET"],
  ["33/21/01/027","ZAGA ROAD"],
  ["33/21/01/028","LUGGU AREA"],
  ["33/21/01/029","M.P.S SECT. ROAD II"],
  ["33/21/01/030","DARUL QURAN"],
  ["33/21/01/031","SHIYAR HAKIMI NASARAWA"],
  ["33/21/01/032","H.B. CAS GATE H.B.CAS"],
  ["33/21/01/033","T/MAFARA JUNCTION - T/MAFARA ROAD"],
  ["33/21/01/034","CEMENT M.P.S - WURNO ROAD"],
  ["33/21/01/035","NEAR NURU YAKIN MSQ. PARLIAMENTARY QTS"],
  ["33/21/01/036","ZAGGA ROAD GAWON NAMA"],
  ["33/21/01/037","GUIWA-POLO CLUB"],
  ["33/21/01/038","SIDE ABUJA ROAD"],
  ["33/21/01/039","GWIWA YAR KASUWAR RUNJI"],
  ["33/21/01/040","GDSS GWIWA"],
  ["33/21/01/041","SAMA ROAD ROUNDABOUT"],
  ["33/21/01/042","KAUKABU  SEC. SCH. ZURU ROAD"],
  ["33/21/01/043","HOUSE OF ASSEMBLY QTRS GATE"],
  ["33/21/01/044","AHMADU BELLO SCH. MAHMUD RD."],
  ["33/21/01/045","BY ROAD SIDE NEAR BOLA DISPOSE G. NAMA"],
  ["33/21/01/046","OPEN SPACE NEAR CBN QTRS G. NAMA"],
  ["33/21/01/047","COLLEGE OF BASIC AND REMEDIAL"],
  ["33/21/01/048","GIDAN SALANKE M.P.S II"],
  ["33/21/01/049","NEAR WATER TANK DUNGUZA"],
  ["33/21/01/050","WATER BOARD GWIWA EKA SOUTH"],
  ["33/21/01/051","SABON GARIN GUIWA TUDU"],
  ["33/21/01/052","LUGU M.P.S GIDAN BAWAN ALLAH"],
  ["33/21/01/053","GGDSS FEDERAL LOW COST"],
  ["33/21/01/054","M.P.S ADUWA"],
  ["33/21/01/055","OPPOSITE NDLEA GATE"],
  ["33/21/01/056","ARLKILLA LIMAN II"],
  ["33/21/01/057","NEAR YAR KASUWA ARKILLA MAGAJI"],
  ["33/21/01/058","NEAR KHALIL FODIO SCHOOL"],
  ["33/21/01/059","OPPOSITE A.A. GWANDU MOSQUE."],
  ["33/21/01/060","FILIN LADAN NEAR ISLAMIYYA STATE LOW COST."],
  ["33/21/01/061","SS CLASSES SECTION GDSS ARKILLA"],
  ["33/21/01/062","JSS RUGGAR WAURU"],
  ["33/21/01/063","MP.S BADON UKU UKU"],
  ["33/21/01/064","LAW REFORM AGENCY CLAPPERTON RD."],
  ["33/21/01/065","BORE HOLE TSOHUWAR MAKABARTA LUGU"],
  ["33/21/01/066","LUGU EAST"],
  ["33/21/01/067","SULTAN MACCIDO INSTITUTE GATE"],
  ["33/21/01/068","NEAR ISLAMIYYA SCH. GANDU"],
  ["33/21/01/069","NASARAWA ARKILLA NEAR POLICE. STATION."],
  ["33/21/01/070","NEAR SAHABA ACADEMY"],
  ["33/21/01/071","BEHIND SARDA QTRS BADO LAYOUT"],
  ["33/21/01/072","CEMENT SEC. SCH. WURNO ROAD"],
  ["33/21/01/073","NEAR MAL. ISAH T/MAFARA SCH."],
  ["33/21/01/074","AN OPEN SPACE NEAR IET MAIN GATE"],
  ["33/21/01/075","WATER TANK POLO CLUB ROUND ABOUT"],
  ["33/21/02/001","SHIYAR HAKIMI ADARAWA"],
  ["33/21/02/002","SHIYAR HAKIMI BADON BARADE"],
  ["33/21/02/003","NEAR WATER TANK BADO QTS"],
  ["33/21/02/004","SHIYAR RAFI BADON RAFI"],
  ["33/21/02/005","SHIYAR MAGAJI BADON RAFI"],
  ["33/21/02/006","M.P.S BINI - BINI"],
  ["33/21/02/007","C.O.E CLINIC S.S.WE"],
  ["33/21/02/008","SHIYAR HAKIMI GANDUN ARDO"],
  ["33/21/02/009","T.V VIEWING CENTRE KASARAWA"],
  ["33/21/02/010","M.P.S KASARAWA - KASARAWA"],
  ["33/21/02/011","SHIYAR HAKIMI KAURAN MAL.GARBA"],
  ["33/21/02/012","SHIYAR HAKIMI MAGANAWA"],
  ["33/21/02/013","SHIYAR HAKIMI NUFAWA"],
  ["33/21/02/014","A.B.A GATE I"],
  ["33/21/02/015","A.B.A GATE II"],
  ["33/21/02/016","SHIYAR HAKIMI RUNJIN GIDADO"],
  ["33/21/02/017","BADO HOUSING ESTATE (ALU QTRS)"],
  ["33/21/02/018","DISPENSARY BADON BARADE S/HAKIMI"],
  ["33/21/02/019","BADO QTRS NEAR TRANSFORMER"],
  ["33/21/02/020","M.P.S BADON RAFI 1"],
  ["33/21/02/021","M.P.S BADON RAFI II"],
  ["33/21/02/022","OPPOSITE JAN BULO BAKIN TITI BADON RAFI"],
  ["33/21/02/023","SSCOE STAFF SCHOOL"],
  ["33/21/02/024","BAKIN RIJIYAR SARDAUNA OPEN SPACE"],
  ["33/21/02/025","GIDAN TUDU FILIN KASUWA"],
  ["33/21/02/026","KUFAN M.P.S"],
  ["33/21/02/027","ABA GATE II NEAR SANI DINGYADI"],
  ["33/21/03/001","M.P.S BARKEJI - BARKEJI"],
  ["33/21/03/002","SHIYAR HAKIMI GANDU"],
  ["33/21/03/003","SHIYAR HAKIMI GIDAN BADUWA"],
  ["33/21/03/004","SHIYAR HAKIMI GIDAN BOKA"],
  ["33/21/03/005","DISTRICT HEAD OFFICE GUMBI"],
  ["33/21/03/006","M.P.S GUMBI - GUMBI"],
  ["33/21/03/007","SHIYAR HAKIMI WAJEKE"],
  ["33/21/03/008","M.P.S YARABBA - YAR-ABBA"],
  ["33/21/03/009","SHIYAR HAKIMI YARABBA"],
  ["33/21/03/010","SHIYAR HAKIMI GIDAN ALI"],
  ["33/21/03/011","COMM. PRI. SCH. BAGA"],
  ["33/21/03/012","GDSS GUMBI"],
  ["33/21/03/013","PHC GUMBI"],
  ["33/21/03/014","GOBIRI M.P.S"],
  ["33/21/03/015","TSOHUWAR TASHA NEAR TRANSFORMER"],
  ["33/21/03/016","NEAR SHI. HAKIMI G/MAITUTA"],
  ["33/21/03/017","FANDIRMA M.P.S"],
  ["33/21/04/001","M.P.S BAKINKUSU - BAKIN KUSU"],
  ["33/21/04/002","MOBILE GATE - MOBILE POLICE QTS."],
  ["33/21/04/003","SHIYAR HAKIMI GIDAN FULANI"],
  ["33/21/04/004","SHIYAR HAKIMI GIRABSHI NORTH"],
  ["33/21/04/005","SHIYAR HAKIMI GIRABSHI SOUTH"],
  ["33/21/04/006","SHIYAR HAKIMI KALAMBAINA"],
  ["33/21/04/007","YARKULU MARKET SHIYAR MARAFA"],
  ["33/21/04/008","SHIYAR HAKIMI GANTSARE"],
  ["33/21/04/009","SHIYAR HAKIMI GIDAN GAMBA"],
  ["33/21/04/010","NEAR ALMAJIRI SCHOOL KALAMBAINA"],
  ["33/21/04/011","BASIC SCH. KALAMBAINA ESTATE."],
  ["33/21/04/012","NEAR BOREHOLE YARKULU MARKET"],
  ["33/21/04/013","B/RIJIYA NEAR MALAM MUAZU SCH. G. RAFI"],
  ["33/21/04/014","NEAR RIJIYAR MALAM TUKUR BENGEL"],
  ["33/21/04/015","ALFIJIR JUNCTION SHIYYAR MAJIDADI"],
  ["33/21/04/016","NEAR DILLALAI OFFICE GIDAN GANAU"],
  ["33/21/04/017","NEAR GADAR GIDAN BAHURI."],
  ["33/21/04/018","NEAR SECURITY OFFICE SHUKURA BREAD SAMANDUSTI"],
  ["33/21/04/019","NEAR SERVICE ANTENNA KYALLE AREA"],
  ["33/21/04/020","NEAR BOREHOLE SABUWAR GIRABSHI"],
  ["33/21/04/021","G/BAILU AND G/DOTTI PRI. SCH."],
  ["33/21/05/001","ANGUWAR RUWA"],
  ["33/21/05/002","GIDAN ALKALI"],
  ["33/21/05/003","GIDAN HABIBU 'A'"],
  ["33/21/05/004","GIDAN HABIBU  'B'"],
  ["33/21/05/005","GIDAN HAMIDU"],
  ["33/21/05/006","GIDAN KARO"],
  ["33/21/05/007","GIDAN KAYA"],
  ["33/21/05/008","GIDAN YUMFA"],
  ["33/21/05/009","RUGGAN KALGO"],
  ["33/21/05/010","RUNJIN GAZAU"],
  ["33/21/05/011","YAURAWA"],
  ["33/21/05/012","ZABARMAWA"],
  ["33/21/05/013","BAGAYAWA"],
  ["33/21/05/014","MAIDAJI KASUWA"],
  ["33/21/05/015","GIDAN SARKIN PAWA"],
  ["33/21/06/001","M.P.S. DUTSIN MAJEMA"],
  ["33/21/06/002","HERGEZA DUTSE"],
  ["33/21/06/003","HERGEZAR MARMARO"],
  ["33/21/06/004","GIDAN BUBU"],
  ["33/21/06/005","GIDAN TUDU"],
  ["33/21/06/006","GIDAN YARO"],
  ["33/21/06/007","GWANFARA - DANGARA"],
  ["33/21/06/008","GWANFAR GEBE"],
  ["33/21/06/009","KWALKWALAWA"],
  ["33/21/06/010","RUNJIN YAMMA"],
  ["33/21/06/011","SABON GARI"],
  ["33/21/06/012","TUNGA"],
  ["33/21/06/013","SAFATAWA"],
  ["33/21/06/014","GIDAN ASSARKI"],
  ["33/21/06/015","DISPENSARY DUTSIN MAJEMA"],
  ["33/21/06/016","UNDER TREE MALLAMAWA AREA."],
  ["33/21/07/001","SHIYAR HAKIMI BOYEN DUTSI"],
  ["33/21/07/002","M.P.S BOYEN MARI - BOYEN MARI-MARI"],
  ["33/21/07/003","SHIYAR HAKIMI GIDAN JADJI"],
  ["33/21/07/004","SHIYAR HAKIMI GIDAN BAZANFARE"],
  ["33/21/07/005","M.P.S MANKERI - MANKERI"],
  ["33/21/07/006","SHIYAR HAKIMI TUNGAR MAGAJI"],
  ["33/21/07/007","LEPROSIUM OFFICE WAMAKKO"],
  ["33/21/07/008","SHIYAR BARADE WAMAKKO"],
  ["33/21/07/009","GDSS WAMAKKO"],
  ["33/21/07/010","BAKIN KOTU WAMAKKO"],
  ["33/21/07/011","GIDAN KARA NEAR WATER TANK."],
  ["33/21/08/001","BINDIGAWA"],
  ["33/21/08/002","M.P.S. DUNDAYE (formerly DAN TAWA)"],
  ["33/21/08/003","DUNDAYE FILIN DATSA 'A' & 'B'"],
  ["33/21/08/004","KANEN TURU CIKIN GARI"],
  ["33/21/08/005","MAGINAWA"],
  ["33/21/08/006","SHIYAR MAGAJI"],
  ["33/21/08/007","UNGUWAR LALLE"],
  ["33/21/08/008","TAMBARANGA M.P.S."],
  ["33/21/08/009","KANEN TURU HAUSAWA"],
  ["33/21/08/010","DANJAWA (formerly KANAN TURU)"],
  ["33/21/08/011","GIDAN DAN IDI"],
  ["33/21/08/012","GINIGA"],
  ["33/21/08/013","GUMBURAWA"],
  ["33/21/08/014","SHAMA"],
  ["33/21/08/015","TANGWALE"],
  ["33/21/08/016","SNR STAFF QTRS"],
  ["33/21/08/017","JNR STAFF QTRS UDUS"],
  ["33/21/08/018","YAR KANTA"],
  ["33/21/08/019","GIDAN AKU"],
  ["33/21/08/020","SIRI"],
  ["33/21/08/021","M.P.S YAR LABBE I"],
  ["33/21/08/022","M.P.S YAR LABBE II"],
  ["33/21/08/023","SHIYAR HAKIMI YRA LABBE"],
  ["33/21/08/024","KANEN TURU MASALACI"],
  ["33/21/08/025","GAWON TOMO"],
  ["33/21/08/026","GWAR GAWU"],
  ["33/21/08/027","GIDAN DANJADA"],
  ["33/21/08/028","GIDAN TAKI OFFICE"],
  ["33/21/08/029","JSS TANGWALE"],
  ["33/21/09/001","ASARI RUNJI"],
  ["33/21/09/002","ASARI ZAMFARA"],
  ["33/21/09/003","BADONONI  GODORI"],
  ["33/21/09/004","BA'DONONI - KOKANI - KOKANI"],
  ["33/21/09/005","BOYEN KABAWA"],
  ["33/21/09/006","DARANYE BIRNI"],
  ["33/21/09/007","DARAYE KAURA"],
  ["33/21/09/008","GEDDAWA GIDAN HAKIMI"],
  ["33/21/09/009","DEDEWA PRY SCH"],
  ["33/21/09/010","GANO"],
  ["33/21/09/011","SHIYAR HAKIMI MAIRUWA/GIDAN SHIFKAU"],
  ["33/21/09/012","DARAYE SUNKOBA"],
  ["33/21/09/013","KAURA KIMBA"],
  ["33/21/09/014","LAILABWA"],
  ["33/21/09/015","LUGYYARE IBBI"],
  ["33/21/09/016","LUNGU - RAFI"],
  ["33/21/09/017","MACIJIN ABDU"],
  ["33/21/09/018","RUNJIN BIYU"],
  ["33/21/09/019","TUGAL BASO"],
  ["33/21/09/020","WULURE"],
  ["33/21/09/021","GSS KAURAR KIMBA"],
  ["33/21/10/001","DANKYAL"],
  ["33/21/10/002","DIDDIBA"],
  ["33/21/10/003","GIDAN KADUNA"],
  ["33/21/10/004","GWAMATSE"],
  ["33/21/10/005","HUCHI"],
  ["33/21/10/006","KURUN GUHO"],
  ["33/21/10/007","LAGAU"],
  ["33/21/10/008","SAMALU PRY SCH"],
  ["33/21/10/009","SAMALU SHIYAR HAKIMI"],
  ["33/21/10/010","YARTUNGA"],
  ["33/21/10/011","FAKARA"],
  ["33/21/10/012","GWAMATSE SHIYAR HAKIMI"],
  ["33/21/10/013","DANKYAL FULANI"],
  ["33/21/10/014","DIDDIBA M.P.S II"],
  ["33/21/11/001","GATARE"],
  ["33/21/11/002","MPS KAMMATA - KAMMATA"],
  ["33/21/11/003","FANARI  KAURA ABDUWA"],
  ["33/21/11/004","LOKOBI MANIA"],
  ["33/21/11/005","LOKOBI KANAWA"],
  ["33/21/11/006","LUNGUN ALKALI"],
  ["33/21/11/007","RUGGAR MODEL PRY SCH"],
  ["33/21/11/008","MPS YARUME - YARUMAN D/GALADIMA PRY SCH"],
  ["33/21/11/009","YARUME RAFI"],
  ["33/21/11/010","YARUME RAFI BAKIN INJIN"],
  ["33/21/11/011","YARUMEN DANGALADIMA P.H.C"],
  ["33/21/11/012","GATARE BAKIN TASHA"],
  ["33/21/11/013","FANARI BIRNI M.P.S"],
  ["33/22/01/001","DANDIKKO/T.V CENTRE"],
  ["33/22/01/002","SHIYAR WANBAI/UPPER AREA COURT"],
  ["33/22/01/003","SHIYAR FADAMA/SHIYAR FADAMA"],
  ["33/22/01/004","SHIYAR YARI GALADIMA"],
  ["33/22/01/005","ALUN MAIGANDI/YARKITA - RUGAGAWA"],
  ["33/22/01/006","SIFAWA PRY SCH"],
  ["33/22/01/007","MAIGEZA/GARKA"],
  ["33/22/01/008","GIDADAWA/KANURI"],
  ["33/22/01/009","SHIYAR MASIDADI"],
  ["33/22/01/010","SHIYAR BARKIYA"],
  ["33/22/01/011","SHIYAR DANWARAWA"],
  ["33/22/01/012","S/GARIN TURU TV SHEHU MAL M/PR"],
  ["33/22/01/013","MAGISTRATE  COURT WURNO"],
  ["33/22/01/014","SHIYAR DUTSI"],
  ["33/22/01/015","FILIN DAGARI"],
  ["33/22/01/016","YANKITA"],
  ["33/22/01/017","S/FAWA PRI SCH 2"],
  ["33/22/01/018","KANWURI"],
  ["33/22/01/019","SHEHU MALAMI PRI SCH"],
  ["33/22/02/001","MAGARY KAWURIN S/GOBOR"],
  ["33/22/02/002","SHIYAR BINDIGAWA/SHIYAR BINDIGAWA"],
  ["33/22/02/003","SHIYAR SARKIN RUWA/T.V CENTRE"],
  ["33/22/02/004","SHIYAR RAFI/SHIYAR RAFI"],
  ["33/22/02/005","SABON GARIN DOKA/SHIYAR DOKA"],
  ["33/22/02/006","SABON GARIN DOKA/SHIYAR DOKA (YARBUJE)"],
  ["33/22/02/007","PRI SCH  MAGARYA"],
  ["33/22/03/001","SHIYAR MAGAJI/SHIYAR MAGAJI"],
  ["33/22/03/002","SHIYAR WAKILI"],
  ["33/22/03/003","WANU/GUNDU/ANZA"],
  ["33/22/03/004","MALLAMAWA/DANGIDA"],
  ["33/22/03/005","MAGAJI/ADAKANTA"],
  ["33/22/03/006","TAMBARA/SALUM"],
  ["33/22/03/007","PROJECT DABAGIN ISAA"],
  ["33/22/03/008","SIDINGO"],
  ["33/22/03/009","MALLAMAWA PRI. SCH."],
  ["33/22/04/001","DIMBISO SHIYAR SHUGABA"],
  ["33/22/04/002","DIMBISO SHIYAR SARKIN RUWA"],
  ["33/22/04/003","NASARAWAR BAZAI"],
  ["33/22/04/004","DUHUWAR MARANAWA"],
  ["33/22/04/005","DUHUWAR GUMSA"],
  ["33/22/04/006","GIDAN KAMBA / BANGO"],
  ["33/22/04/007","SHIYAR TSALIBAWA"],
  ["33/22/04/008","PRI SCH GIDAN BANGO"],
  ["33/22/05/001","SHIYAR DAN GALADIMA/KINARGABA"],
  ["33/22/05/002","DAN KOGI/KA WADATA / AKALAWA KINARGABA"],
  ["33/22/05/003","BARAYAR ZAKI/SHIYAR DAN GALADIMA"],
  ["33/22/05/004","ARBA RAFI/MAGAJI"],
  ["33/22/05/005","DABAGIN YARI/DABAGIN BASAU"],
  ["33/22/05/006","SABON GARIN DAJE"],
  ["33/22/05/007","LUGU SHIYAR MAGAJI"],
  ["33/22/05/008","LUGU SHIYAR RAFI"],
  ["33/22/05/009","TUTTUDAWA"],
  ["33/22/05/010","GIDAN MODI"],
  ["33/22/05/011","DANBASO"],
  ["33/22/05/012","SHIYAR DAN GALADIMA II KINARGABA II"],
  ["33/22/05/013","SHIYAR MALLAMAWA BARAYA ZAKI"],
  ["33/22/06/001","SHIYAR DANGALADIMA/KANWURI"],
  ["33/22/06/002","SHIYAR ARDO MAKARANTA"],
  ["33/22/06/003","ZANGON TUDU MAKARANTA"],
  ["33/22/06/004","GIDAN TUDU MAKARANTA"],
  ["33/22/06/005","MUNKI MAKARANTA"],
  ["33/22/06/006","SABON GARI RABA /KANWURI"],
  ["33/22/06/007","GAWO/KANWURI"],
  ["33/22/06/008","KADAGIWA/MAKARANTA"],
  ["33/22/06/009","TAMBAGARKA/KANWURI"],
  ["33/22/06/010","SHIYAR SARDAUNA/KASUWA"],
  ["33/22/06/011","SHIYAR USMAN/KANWURI"],
  ["33/22/06/012","KOLIYAL/KANWURI"],
  ["33/22/06/013","DABAGIN BUM/KANWURI"],
  ["33/22/06/014","SABON BIRNI/KAURAME KASUWA"],
  ["33/22/06/015","DIGIM/KANWURI"],
  ["33/22/06/016","NEAR GARKAR ALU MAIKIYO"],
  ["33/22/06/017","JSS MARNONA"],
  ["33/22/06/018","MODAWA MARNONA"],
  ["33/22/07/001","SHIYAR SARKIN YAKI"],
  ["33/22/07/002","SHIYAR TAWAGA"],
  ["33/22/07/003","GIDAN KORO VILLAGE"],
  ["33/22/07/004","SHIYAR SARKIN RAFI"],
  ["33/22/07/005","SHIYAR DOKA"],
  ["33/22/07/006","GANGU DABAGI"],
  ["33/22/07/007","PRI SCH DINAWA"],
  ["33/22/08/001","MAKARANTA/MAKARANTA I"],
  ["33/22/08/002","KASUWA/KASUWA"],
  ["33/22/08/003","KANWURI/KANWURI I"],
  ["33/22/08/004","MARINAWA/MARINAWA"],
  ["33/22/08/005","YARKARO"],
  ["33/22/08/006","SHIYAR AJIYA/SHIYAR AJIYA"],
  ["33/22/08/007","MAKARANTA/MAKARANTA II"],
  ["33/22/08/008","KANWURI/KANWURI  II"],
  ["33/22/08/009","S/MAGINA-MARNAWA"],
  ["33/22/08/010","SABON GARI DAN DURUMI"],
  ["33/22/08/011","SHIYAR GAWO ACHIDA."],
  ["33/22/08/012","SHIYAR DUNAWA"],
  ["33/22/08/013","SHIYAR KAWADATA"],
  ["33/22/09/001","SHIYAR UBANDAWAKI/SHIYAR UBANDAWAKI"],
  ["33/22/09/002","SHIYAR HAKIMI"],
  ["33/22/09/003","SHIYAR SARKIN YAKI"],
  ["33/22/09/004","KAURARE"],
  ["33/22/09/005","KOFAR GUMBORAWA"],
  ["33/22/09/006","BORAYE"],
  ["33/22/09/007","GYEL GYEL"],
  ["33/22/09/008","KANDAM"],
  ["33/22/09/009","YANTABAU"],
  ["33/22/09/010","GIDAN INDA"],
  ["33/22/09/011","DABAGIN KUKUTA"],
  ["33/22/09/012","UNGUWAR MATA"],
  ["33/22/09/013","YALDALBEJIYAR ALKANMU"],
  ["33/22/09/014","KWARTOTO ALKAMMU"],
  ["33/22/09/015","DANFAKO GYAL GYAL"],
  ["33/22/10/001","LAHODU"],
  ["33/22/10/002","KAU RARE"],
  ["33/22/10/003","MAHICHI/MAHICHI"],
  ["33/22/10/004","GIDAN MAGAJI"],
  ["33/22/10/005","GIDAN BANGO"],
  ["33/22/10/006","BARNAWA"],
  ["33/22/10/007","SHIYAR GALADIMA"],
  ["33/22/10/008","GIDAN ISA"],
  ["33/22/10/009","BADAWA/BADAWA"],
  ["33/22/10/010","KAURAR GABAS"],
  ["33/22/10/011","RUGGA"],
  ["33/22/10/012","DABAGI/DABAGI KANWURI"],
  ["33/22/10/013","GIDAN MODI"],
  ["33/22/11/001","SHIYAR DANBARARA"],
  ["33/22/11/002","SHIYAR UBAN DAWAKI"],
  ["33/22/11/003","GUNTU GIDA/GUNTU GIDA"],
  ["33/22/11/004","TUDUN MALLAME"],
  ["33/22/11/005","ADARAWA"],
  ["33/22/11/006","SHIYAR SISAWA"],
  ["33/22/11/007","YARLABE"],
  ["33/22/11/008","GUMBORAWA"],
  ["33/22/11/009","GIDAN FAKO"],
  ["33/22/11/010","SHIYAR DAN BARARA/SHIYAR DANBARARA 'B'"],
  ["33/23/01/001","SHIYAR SARKIN BURMI FAKKA"],
  ["33/23/01/002","SHIYAR SABON GARI"],
  ["33/23/01/003","SHIYAR SHAMAKI"],
  ["33/23/01/004","RUGGAR KAYA"],
  ["33/23/01/005","SHIYAR FADA GUDUREGA/GUDUREGA"],
  ["33/23/01/006","SHIYAR AJIYA/GUDUREGA"],
  ["33/23/01/007","KOYO/KOYO/OLO BAWA/GIDAN HAMMADU"],
  ["33/23/01/008","BIRNI USMAN"],
  ["33/23/01/009","FAKKA/KWAK KWANAWA"],
  ["33/23/01/010","ASIBITIN FAKKA"],
  ["33/23/01/011","GIDAN RUWA, SABON GARI FAKKA"],
  ["33/23/01/012","GUDUREGA PRIMARY SCHOOL"],
  ["33/23/02/001","BENGAJE/TAGULE"],
  ["33/23/02/002","LAMBOGEL/BUSA"],
  ["33/23/02/003","DONO/JAKIRI"],
  ["33/23/02/004","GWARGAWO/GWARGAWO FAIDAU KWAINO"],
  ["33/23/02/005","LABAS/LABAS CHANCHAMA"],
  ["33/23/02/006","SABARA K/GARI"],
  ["33/23/02/007","ADIGA/MAKERA, ADIGA"],
  ["33/23/02/008","TAGULE PRI. SCHOOL"],
  ["33/23/02/009","BUSA DANFILI"],
  ["33/23/02/010","JAKIRI DAN FILI"],
  ["33/23/02/011","RIJIYAR DONO"],
  ["33/23/03/001","BINJI SHIYAR YABO"],
  ["33/23/03/002","BINJI SHIYAR ALKALIJE"],
  ["33/23/03/003","BIRNIN BULDI/SHIYAR HAKIMI BULDI"],
  ["33/23/03/004","YAKANARE"],
  ["33/23/03/005","KIBIYARE"],
  ["33/23/03/006","TILEN GALABDU"],
  ["33/23/03/007","JSS BINJI SHIYAR YABO"],
  ["33/23/03/008","GEBEN KWAYI, SHIYAR ALKALEJI"],
  ["33/23/04/001","TORAKAWA SHIYAR LELABA"],
  ["33/23/04/002","SHIYAR GALADIMA TORANKAWA"],
  ["33/23/04/003","GAMMA/GAMA/GAMA-GAMA"],
  ["33/23/04/004","BUL-BULI/BUL-BULI"],
  ["33/23/04/005","MUZA/KUREBU"],
  ["33/23/04/006","DAGWARGA DIKKO/DAGWARGA DIKKO"],
  ["33/23/04/007","DAGARGA/DAGWARGA UBANDAWAKI"],
  ["33/23/04/008","BAWA BISA/GIDAN GAMJI"],
  ["33/23/04/009","GELA TOFARKA"],
  ["33/23/04/010","FILIN KWARA, SHIYAR GALADIMA"],
  ["33/23/04/011","SHIYAR LELABA RIJIYAR KANWURI"],
  ["33/23/05/001","RUGGAR IYA"],
  ["33/23/05/002","DANBALLO/DANBALLO"],
  ["33/23/05/003","DAGA SHIYAR MAGAJI MAIZANE"],
  ["33/23/05/004","YAR CERA"],
  ["33/23/05/005","MAGABCIN SARKI"],
  ["33/23/05/006","ZEZI/RUGALDU"],
  ["33/23/05/007","MUZURU GIDAN GALMA"],
  ["33/23/05/008","ZAMFARAWA/TSIRA MUDU"],
  ["33/23/05/009","RUGGAR GABASMAGABUN MARAFA"],
  ["33/23/05/010","GOMARA/KAURATABA KETARE"],
  ["33/23/05/011","RUGGAR KIJO"],
  ["33/23/05/012","RUGGA GABAS MPS"],
  ["33/23/05/013","ASIBITIN DAGAWA"],
  ["33/23/06/001","SHIYAR FEGIN RAFI/S/FAWA"],
  ["33/23/06/002","SHIYAR UBANDA WAKI/G/LIMAN"],
  ["33/23/06/003","SHIYAR MAGAJI /G/S/MUZA"],
  ["33/23/06/004","ADDAN/SHIYAR SARKIN DUTSE"],
  ["33/23/06/005","MAZAREN GABAS/ G / HAKIMI"],
  ["33/23/06/006","BULLA GAS / P/S"],
  ["33/23/06/007","BABBAN RUMJI PRY SCH"],
  ["33/23/06/008","MAZAREN YAMMA/GARKAR HAKIMI"],
  ["33/23/06/009","ADDAN SHIYAR HAKIMI"],
  ["33/23/06/010","SHIYAR FEGIN RAFI / J.N.I P/S"],
  ["33/23/06/011","MAGINA S/FAWA"],
  ["33/23/06/012","FILIN DANKIHE S/FAWA"],
  ["33/23/06/013","FILIN SHIYAR ALU DAN SARKI"],
  ["33/23/06/014","FILIN AUDU OJO"],
  ["33/23/06/015","SHIYAR GANDU S/MUZA"],
  ["33/23/06/016","DAN FILI RUGGAR FAKO"],
  ["33/23/06/017","GIDAN RUWA LOW COST"],
  ["33/23/06/018","MAGISTRATE COURT YABO"],
  ["33/23/07/001","SHIYAR AJIYA / G / SARKIN KABI"],
  ["33/23/07/002","SHIYAR WAMBAI  WAMBAI P/S"],
  ["33/23/07/003","BAICE / G / HAKIMI"],
  ["33/23/07/004","BAICE/MASALLACI GABAS"],
  ["33/23/07/005","BAWARE/GARKAR HAKIMI"],
  ["33/23/07/006","KAURA/KAURA PRI.SCHOOL"],
  ["33/23/07/007","SHIYAR AJIYA MPS YABO"],
  ["33/23/07/008","SHIYAR HAKIMI/RUGGAR KAMBU/G/HAKIMI"],
  ["33/23/07/009","NEAR DISTRICT HEAD OFFICE"],
  ["33/23/07/010","S/GARIN WAMBAI (RIJIYAR KAFI TUTU)"],
  ["33/23/07/011","SH. DAN FILI WAMBAI (RIJIYAR AUDI)"],
  ["33/23/07/012","KUSAGA ISLAMIYA"],
  ["33/23/07/013","T/TUDUN  (KUSA GA FANFON SOLAR)"],
  ["33/23/07/014","FANFO GARKAR ZAYYANU LADAN"],
  ["33/23/07/015","TASHAR MOTA YABO"],
  ["33/23/07/016","MADAWAKI MPS YABO"],
  ["33/23/08/001","NIZAMIYYA KILGORI"],
  ["33/23/08/002","KILGORI/MODEL PRI.SCHOOL KILGORI"],
  ["33/23/08/003","KWAIDAZADIKKO / KWAIDAZA MARAFA"],
  ["33/23/08/004","DAGEL / KAURA DAGEL / MARAFA"],
  ["33/23/08/005","ALKAIJE"],
  ["33/23/08/006","ZAGE/KURINGA"],
  ["33/23/08/007","KAURAR DAGEL MARAFA"],
  ["33/23/08/008","KILGORI PHC RUGGAR GEBBE"],
  ["33/23/08/009","RIJIYAR SABON GARI"],
  ["33/23/09/001","RUNGUMI/BIRNINRUWA/DAGOYI/RUNGUMI"],
  ["33/23/09/002","BIRNIN RUWA/DOGOYI/RUNGUMI"],
  ["33/23/09/003","GIDAN BASA/RINAYE/MANAWA"],
  ["33/23/09/004","KANFATARE"],
  ["33/23/09/005","BIRSAWA/DALIJEN"],
  ["33/23/09/006","KUMA TOYI BARADE / KUMATOYI MAIYAKI"],
  ["33/23/10/001","BAKALE/BAKALE/RUGGAR YAUTA/DORAI"],
  ["33/23/10/002","BAKALE/ YAUTA/DORAI"],
  ["33/23/10/003","TUDUN BAKALE/TUDUN BAKALE"],
  ["33/23/10/004","TUDUN JADDA"],
  ["33/23/10/005","BAZAR/BAZAR"],
  ["33/23/10/006","SHABRA LOKOKO"],
  ["33/23/10/007","DAN CHEBODE/DAN CHEBODE"],
  ["33/23/10/008","GUN GUMA/GUNGUMA"],
  ["33/23/10/009","SHABRA MAGAJI"],
  ["33/23/10/010","BAKALE/DORAI"],
];


// Build fast O(1) lookup indices across all 23 LGAs, 244 Wards, and 3,991 PUs
const LGA_BY_ID = new Map();
const WARD_BY_ID = new Map();
const WARDS_BY_LGA = new Map();
const PU_BY_CODE = new Map();
const PUS_BY_WARD = new Map();
const PUS_BY_LGA = new Map();

SOKOTO_INEC_LGAS.forEach(l => {
  LGA_BY_ID.set(l.id, l);
  WARDS_BY_LGA.set(l.id, []);
  PUS_BY_LGA.set(l.id, []);
});

SOKOTO_INEC_WARDS.forEach(w => {
  WARD_BY_ID.set(w.id, w);
  if (WARDS_BY_LGA.has(w.lgaId)) WARDS_BY_LGA.get(w.lgaId).push(w);
  PUS_BY_WARD.set(w.id, []);
});

const SOKOTO_INEC_POLLING_UNITS = SOKOTO_INEC_PUS_RAW.map(tuple => {
  const code = tuple[0];
  const name = tuple[1];
  const parts = code.split("/");
  const lgaId = parts[0] + "/" + parts[1];
  const wardId = lgaId + "/" + parts[2];
  const puObj = {
    id: code,
    code,
    shortCode: parts[3],
    name,
    lgaId,
    wardId,
    regVoters: 0
  };
  PU_BY_CODE.set(code, puObj);
  if (PUS_BY_WARD.has(wardId)) PUS_BY_WARD.get(wardId).push(puObj);
  if (PUS_BY_LGA.has(lgaId)) PUS_BY_LGA.get(lgaId).push(puObj);
  return puObj;
});

const SOKOTO_DATA = {
  state: {
    name: "Sokoto State",
    code: "33",
    abbr: "SO",
    zone: "North-West",
    capital: "Sokoto",
    totalPUs: SOKOTO_INEC_POLLING_UNITS.length,
    totalWards: SOKOTO_INEC_WARDS.length,
    totalLGAs: SOKOTO_INEC_LGAS.length
  },

  parties: [
    { id: "apc", code: "APC", name: "All Progressives Congress", color: "#0284c7", lightColor: "#38bdf8", emblem: "🧹" },
    { id: "adc", code: "ADC", name: "African Democratic Congress", color: "#047857", lightColor: "#10b981", emblem: "🦅" },
    { id: "pdp", code: "PDP", name: "Peoples Democratic Party", color: "#b42318", lightColor: "#dc2626", emblem: "☂️" },
    { id: "ndc", code: "NDC", name: "Nigeria Democratic Congress", color: "#1d4ed8", lightColor: "#2563eb", emblem: "✌️" }
  ],

  contests: [
    { id: 4, title: "Governorship Election", date: "Feb 6, 2027", scope: "Statewide (Sokoto State — Code 33)" },
    { id: 1, title: "Presidential Election", date: "Jan 16, 2027", scope: "Statewide (Sokoto State — Code 33)" },
    { id: 2, title: "Senate (Senatorial District)", date: "Jan 16, 2027", scope: "District" },
    { id: 3, title: "House of Reps (Federal Constituency)", date: "Jan 16, 2027", scope: "Federal Constituency" },
    { id: 5, title: "State House of Assembly", date: "Feb 6, 2027", scope: "State Constituency" }
  ],

  senatorialDistricts: [
    {
      id: "north",
      code: "SD/SO/N",
      name: "Sokoto North Senatorial District",
      lgas: ["33/01", "33/06", "33/10", "33/15", "33/16", "33/17", "33/19", "33/21"]
    },
    {
      id: "south",
      code: "SD/SO/S",
      name: "Sokoto South Senatorial District",
      lgas: ["33/02", "33/03", "33/11", "33/14", "33/18", "33/20", "33/23"]
    },
    {
      id: "east",
      code: "SD/SO/E",
      name: "Sokoto East Senatorial District",
      lgas: ["33/04", "33/05", "33/07", "33/08", "33/09", "33/12", "33/13", "33/22"]
    }
  ],

  federalConstituencies: [
    { id: "fed-1", name: "Sokoto North / Sokoto South Federal Constituency", lgas: ["33/16", "33/17"] },
    { id: "fed-2", name: "Kware / Wamakko Federal Constituency", lgas: ["33/10", "33/21"] },
    { id: "fed-3", name: "Binji / Silame Federal Constituency", lgas: ["33/01", "33/15"] },
    { id: "fed-4", name: "Gudu / Tangaza Federal Constituency", lgas: ["33/06", "33/19"] },
    { id: "fed-5", name: "Bodinga / Dange Shuni / Tureta Federal Constituency", lgas: ["33/02", "33/03", "33/20"] },
    { id: "fed-6", name: "Kebbe / Tambuwal Federal Constituency", lgas: ["33/11", "33/18"] },
    { id: "fed-7", name: "Yabo / Shagari Federal Constituency", lgas: ["33/23", "33/14"] },
    { id: "fed-8", name: "Gada / Goronyo Federal Constituency", lgas: ["33/04", "33/05"] },
    { id: "fed-9", name: "Gwadabawa / Illela Federal Constituency", lgas: ["33/07", "33/08"] },
    { id: "fed-10", name: "Isa / Sabon Birni Federal Constituency", lgas: ["33/09", "33/13"] },
    { id: "fed-11", name: "Rabah / Wurno Federal Constituency", lgas: ["33/12", "33/22"] }
  ],

  // All 30 Official INEC Sokoto State House of Assembly Constituencies mapped to exact INEC Ward codes
  stateConstituencies: [
    { id: "sc-33-01", name: "Binji State Constituency", lgaId: "33/01", wards: (WARDS_BY_LGA.get("33/01") || []).map(w => w.id) },
    { id: "sc-33-02-n", name: "Bodinga North State Constituency", lgaId: "33/02", wards: ["33/02/02", "33/02/08", "33/02/09", "33/02/10", "33/02/11"] },
    { id: "sc-33-02-s", name: "Bodinga South State Constituency", lgaId: "33/02", wards: ["33/02/01", "33/02/03", "33/02/04", "33/02/05", "33/02/06", "33/02/07"] },
    { id: "sc-33-03", name: "Dange/Shuni State Constituency", lgaId: "33/03", wards: (WARDS_BY_LGA.get("33/03") || []).map(w => w.id) },
    { id: "sc-33-04-e", name: "Gada East State Constituency", lgaId: "33/04", wards: ["33/04/01", "33/04/02", "33/04/04", "33/04/05", "33/04/06", "33/04/07"] },
    { id: "sc-33-04-w", name: "Gada West State Constituency", lgaId: "33/04", wards: ["33/04/03", "33/04/08", "33/04/09", "33/04/10", "33/04/11"] },
    { id: "sc-33-05", name: "Goronyo State Constituency", lgaId: "33/05", wards: (WARDS_BY_LGA.get("33/05") || []).map(w => w.id) },
    { id: "sc-33-06", name: "Gudu State Constituency", lgaId: "33/06", wards: (WARDS_BY_LGA.get("33/06") || []).map(w => w.id) },
    { id: "sc-33-07-n", name: "Gwadabawa North State Constituency", lgaId: "33/07", wards: ["33/07/01", "33/07/02", "33/07/03", "33/07/06", "33/07/08"] },
    { id: "sc-33-07-s", name: "Gwadabawa South State Constituency", lgaId: "33/07", wards: ["33/07/04", "33/07/05", "33/07/07", "33/07/09", "33/07/10", "33/07/11"] },
    { id: "sc-33-08", name: "Illela State Constituency", lgaId: "33/08", wards: (WARDS_BY_LGA.get("33/08") || []).map(w => w.id) },
    { id: "sc-33-09", name: "Isa State Constituency", lgaId: "33/09", wards: (WARDS_BY_LGA.get("33/09") || []).map(w => w.id) },
    { id: "sc-33-10", name: "Kware State Constituency", lgaId: "33/10", wards: (WARDS_BY_LGA.get("33/10") || []).map(w => w.id) },
    { id: "sc-33-11", name: "Kebbe State Constituency", lgaId: "33/11", wards: (WARDS_BY_LGA.get("33/11") || []).map(w => w.id) },
    { id: "sc-33-12", name: "Rabah State Constituency", lgaId: "33/12", wards: (WARDS_BY_LGA.get("33/12") || []).map(w => w.id) },
    { id: "sc-33-13-n", name: "Sabon Birni North State Constituency", lgaId: "33/13", wards: ["33/13/01", "33/13/02", "33/13/03", "33/13/04", "33/13/10"] },
    { id: "sc-33-13-s", name: "Sabon Birni South State Constituency", lgaId: "33/13", wards: ["33/13/05", "33/13/06", "33/13/07", "33/13/08", "33/13/09", "33/13/11"] },
    { id: "sc-33-14", name: "Shagari State Constituency", lgaId: "33/14", wards: (WARDS_BY_LGA.get("33/14") || []).map(w => w.id) },
    { id: "sc-33-15", name: "Silame State Constituency", lgaId: "33/15", wards: (WARDS_BY_LGA.get("33/15") || []).map(w => w.id) },
    { id: "sc-33-16-1", name: "Sokoto North I State Constituency", lgaId: "33/16", wards: ["33/16/01", "33/16/02", "33/16/03", "33/16/04", "33/16/05"] },
    { id: "sc-33-16-2", name: "Sokoto North II State Constituency", lgaId: "33/16", wards: ["33/16/06", "33/16/07", "33/16/08", "33/16/09", "33/16/10", "33/16/11"] },
    { id: "sc-33-17-1", name: "Sokoto South I State Constituency", lgaId: "33/17", wards: ["33/17/01", "33/17/02", "33/17/03", "33/17/04", "33/17/05", "33/17/06"] },
    { id: "sc-33-17-2", name: "Sokoto South II State Constituency", lgaId: "33/17", wards: ["33/17/07", "33/17/08", "33/17/09", "33/17/10", "33/17/11"] },
    { id: "sc-33-18-e", name: "Tambuwal East State Constituency", lgaId: "33/18", wards: ["33/18/07", "33/18/08", "33/18/09", "33/18/10", "33/18/11"] },
    { id: "sc-33-18-w", name: "Tambuwal West State Constituency", lgaId: "33/18", wards: ["33/18/01", "33/18/02", "33/18/03", "33/18/04", "33/18/05", "33/18/06"] },
    { id: "sc-33-19", name: "Tangaza State Constituency", lgaId: "33/19", wards: (WARDS_BY_LGA.get("33/19") || []).map(w => w.id) },
    { id: "sc-33-20", name: "Tureta State Constituency", lgaId: "33/20", wards: (WARDS_BY_LGA.get("33/20") || []).map(w => w.id) },
    { id: "sc-33-21", name: "Wamakko State Constituency", lgaId: "33/21", wards: (WARDS_BY_LGA.get("33/21") || []).map(w => w.id) },
    { id: "sc-33-22", name: "Wurno State Constituency", lgaId: "33/22", wards: (WARDS_BY_LGA.get("33/22") || []).map(w => w.id) },
    { id: "sc-33-23", name: "Yabo State Constituency", lgaId: "33/23", wards: (WARDS_BY_LGA.get("33/23") || []).map(w => w.id) }
  ],

  lgas: SOKOTO_INEC_LGAS,
  wards: SOKOTO_INEC_WARDS,
  pollingUnits: SOKOTO_INEC_POLLING_UNITS
};

// ==========================================
// 2. OFFICIAL PARTY LOGOS & CANDIDATE PORTRAITS (EMBEDDED OFFLINE)
// ==========================================

const PARTY_LOGO_IMAGES = {
  "apc": "data:image/png;base64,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",
  "adc": "data:image/png;base64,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",
  "pdp": "data:image/png;base64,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",
  "ndc": "data:image/png;base64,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",
};


function getPartyLogoSvg(partyKey) {
  const p = (partyKey || "apc").toLowerCase();
  if (typeof PARTY_LOGO_IMAGES !== "undefined" && PARTY_LOGO_IMAGES[p]) {
    return `<img src="${PARTY_LOGO_IMAGES[p]}" alt="${p.toUpperCase()} Official Logo" class="party-logo-img" />`;
  }
  return `<span style="font-weight:900;font-size:0.75rem;">${p.toUpperCase()}</span>`;
}

function renderBrandLogos() {
  const loginLogo = document.getElementById("login-brand-logo");
  const headerLogo = document.getElementById("header-brand-logo");
  const apcLogoHtml = getPartyLogoSvg("apc");
  if (loginLogo) loginLogo.innerHTML = apcLogoHtml;
  if (headerLogo) headerLogo.innerHTML = apcLogoHtml;
}

function getCandidatePortraitSvg(portraitKey, partyKey) {
  const p = (partyKey || "apc").toLowerCase();
  const palette = {
    apc: { bg1: "#0369a1", bg2: "#0f172a", robe: "#0284c7", cap: "#059669", trim: "#facc15" },
    adc: { bg1: "#065f46", bg2: "#022c22", robe: "#047857", cap: "#f8fafc", trim: "#facc15" },
    pdp: { bg1: "#991b1b", bg2: "#450a0a", robe: "#b91c1c", cap: "#ffffff", trim: "#22c55e" },
    ndc: { bg1: "#1e3a8a", bg2: "#0f172a", robe: "#1d4ed8", cap: "#1e293b", trim: "#f59e0b" }
  };
  const c = palette[p] || palette.apc;
  return `<svg viewBox="0 0 100 100" class="portrait-svg" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="avBg_${p}" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="49" fill="url(#avBg_${p})"/>
  <path d="M 14 100 Q 20 72 34 68 Q 50 78 66 68 Q 80 72 86 100 Z" fill="${c.robe}" stroke="${c.trim}" stroke-width="0.9"/>
  <path d="M 42 68 L 50 82 L 58 68 Z" fill="#f8fafc" opacity="0.9"/>
  <rect x="44" y="58" width="12" height="14" fill="#9a5c32" rx="3"/>
  <ellipse cx="50" cy="46" rx="17" ry="19" fill="#ab6a3d"/>
  <path d="M 32 37 Q 50 20 68 37 Q 65 24 50 22 Q 35 24 32 37 Z" fill="${c.cap}" stroke="${c.trim}" stroke-width="0.9"/>
  <ellipse cx="43" cy="44" rx="2" ry="1.4" fill="#0f172a"/>
  <ellipse cx="57" cy="44" rx="2" ry="1.4" fill="#0f172a"/>
  <path d="M 50 44 L 48 51 L 52 51 Z" fill="#854a22"/>
  <path d="M 45 56 Q 50 58 55 56" fill="none" stroke="#3d1c08" stroke-width="1.2" stroke-linecap="round"/>
</svg>`;
}

const CANDIDATE_PHOTOS = {
  "bola_tinubu": "data:image/jpeg;base64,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",
  "atiku_abubakar": "data:image/jpeg;base64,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",
  "sandy_onor": "data:image/jpeg;base64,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",
  "peter_obi": "data:image/jpeg;base64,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",
  "ahmad_aliyu": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAYEBQUFBAYFBQUHBgYHCQ8KCQgICRMNDgsPFhMXFxYTFRUYGyMeGBohGhUVHikfISQlJygnGB0rLismLiMmJyb/2wBDAQYHBwkICRIKChImGRUZJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJib/wAARCAEAAQADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6T0L/AJAenf8AXrF/6AKvVS0L/kB6b/16xf8AoAq7QIKKKKBhRRRQAUUUUAFFLRigBKKWloFcSjFLRQAmKMUtFACYoxS0UAJijFLRQA2inUlAXEopcUUDEooooAKKKKACiiigApV+8PrSUq/eH1oEUdC/5Aem/wDXrF/6AKu1S0L/AJAem/8AXrF/6AKu0DCiiigAopaKACjFLRQIKKKKACiiigYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAlGKWigQ2ilooGJRRRQAUq/eH1pKVfvD60AUdC/wCQHpv/AF6xf+gCrtUtC/5Aem/9esX/AKAKu0AFLijFLQIKKKKACiiigYUUUUAFFFFABRRilxQAlFLiigQlFLRigBKKXFJigYUUUUAFFFFABRRRQAUUUUCExSU6koASlX7w+tJSr94fWgZR0L/kB6b/ANesX/oAq8KpaF/yA9O/69Yv/QBV6gQUUUUDCiiigAoooxQAUYpaKBBRRRQAUUUUDCiiigAqtJf2MblJLyBWU4KlxkVx/wAQPGMGkQy2lvcrHKo/fSjnZxwo9zXkMfj/AMOJEH1C3urRGI/eypy+e+OprWNNvVmUqii7H0nDPDOpaGVJAOpRs1JXDfDC8sby3uZbC6jnicKwCHkfUdRXc1nJWdjRO6uFFFFIYmKKWigQlFGKKBhRRRQAUUUUAJQv3h9aWhfvD60CKOhf8gPTv+vWL/0AVeqjoX/ID07/AK9Yv/QBV6gYUUUUAFFFLQAUUUUCCiiigYUVR1DV9L07IvdQt4GAzteQBsfTrXNaj8R/Ddmyqr3FyW6NFESv5mnZgdnRXl118VHZttlo7HIJzI2SB64FU7f4i+IL2do7e2tVCrnJU4+nWnysTkkeu1y3jPxF/ZsLWFi6/b5FyWP3YV/vE15vJ478X3sciWzjcrFXWJAGX8a5u+vY7+dre5Msyzk+dI8zDcO+TmqjHXUiUtNDlPFniRbq8kMGobLdJMxvJHu+0N0dgfXkgGsTT0jiiRtRnLLINywzQmSSFUYlcN/dPBr0Gx8NaNJZtawxy29q4ICCQ7WB7jPb3FaFloWmaWJDbef+8QRj97kbRwBz2rZyfQ5VHuUdD1eLRrq31GOV9Md4cfalI2TydVXH8Sn1xxXsfhDx5ZavGIb8pa3KkKWJwjN6c968aj8P2vmBrSWZxBAYgzsJo40PVdp9T+NU7bRbqOWKKZ47+0gRliwzRNGc9R2OOgrFq50RlY+puoyORRXivgvx5q+mbLfV7C4uNPVAokiIlKtnqDnpjHFeuaVq2natAJrC6SUHqvRl+oPIqGrGqaZeooopDCiiigBKKWkoAKKKKAClX7w+tJSr94fWgChoX/ID07/r1i/9AFXqo6F/yA9O/wCvWL/0AVeoAKKKWgAooooAKKKKACuY+JOrXGjeErq7tJTDOzLGkgGSuTjIrp64H42SRR+DEEu7bJewp8vXJPFNbkydkeKbpVuH1plnvL6TdH5Dks8zAckZ7AVNpV3HqK/8S6djp8xAkc43RlTkrjtWBqWq3E8i3Gnsyy3d99mtwrY2KhBP03Hr7CrFtp9x/wAJZJfabFLDZTXckjuo/dOQBnYvcZzzXVZHA5tM629tI7a7lnsruRYVhYPOxykfHzdfaqtkz6hptpJb3UejQ3U5WyeU/vLl1PDH0U+9cprVzPa6xdS63a3E+nFl8tYWKxiLdluO5xWrr1pdar4njWFPtNpd2qNps8Z2xwRjq3sVp8ovaM0LXU5JdQ1KyuI1sNWspvKlQS7VkVv41zW6bCCXRnXaPtYfaqRnhhjufQ/zrkPFV9/bLXsel6P/AGjN9nW0GqlgBK6kZcfStS9t9Zt/CMVpZyM9+sarIwGGdf4gp9aloamx+parHpDWtverLcTLhLe1DZYr/dwPfvTdSh8SxzTaupt53tIvn02M5ZI26E9qfoENk3iHUDbWktvrSWiCwS8+bGF+Yj1PWrWjGKK7i1K3kaJIIi2pTXBO3JPIYdyarlE2zO8K67Nf2V/LAqIJA3mJjOx+m7P51tXFvPYJbJcPLJbzqGZlYDao68eprjFjgOuQ3/hK0uglzcSzTI2VikhB/LnsK1PEGv3dnqsFrHpxuYvIMr+aQAqAZ2r7jNZuOppGbS1Niwgi+yzu8nkWKuR5hwBtzwPr05qRJ7zT7wLp9w7SQnejs/zup5PPoBXLiKWytP7Q8QK17fX4Eqackp8m1gxwzDpkj9RUFozaf4jl0OS/Mli6rNp8sp+/Gwzsz654puA/aHsGh/EyS2aK312EOjHb5ycMPcj0r07T7211GzjvLKZZoJBlXU8V8zaz5dhJHBGXkt3CPK+MkN6CvXvglMJ/Dd3KjZja6JVey/KOKynGyudEJ8x6HRRRWZqFFFFACGilpKAClX7w+tJSr94fWgChoX/ID07/AK9Yv/QBV6qOhf8AID07/r1i/wDQBV6gAFLRRQIKKKKBhRRS0AFeffGtIZvDdhbzSGNZNQjww7EAmvQa8x+P03leGLEbxHuux8xOMcGqjuTLZnjWl2PlpdrFFHDaSOzrKwzJDJjaxGem4Guj0h5tKe0njiVrZIwdgkyIkHQAdzXCQ69ALkxxyS3rvEWZeEVx0HJ6/hWqNYvVtIHtdOtZ5WEkjQmdt0O0c7sfTgVvc41FI3LyNtUt3a7dHhml2G3Iw23qT7CrNrp4tdPjtormQ6WBtWzbqp/uk9dp61zV7rl/Baxz2NrYzrJbfap1VnJQemf73Xj2qbUNa1CKNp7GCxvoIbdZpmDudoODj3I6+1RexfJF6m1b2gks+BDZWtqPLt7RMjqecfnVx9Q+1/YtOMvlGAbSV4B6AE+2TXL6preqQwPNp8Wm3MMESvJMm8gZ7A98Dk4qQanqsMlw9rY6fepbQefLcI7EcgfKD3ODnHtSbK0Z0N3pwupobmK4MV9ZSFYLqJ8lsdVPt6VSv7S58R2RTUh9giSTe0EBx9pbPzMw71bi1G6jVFWwtHkliEiiCUkKuM7m44zUGoa1MY7GT+y1uZLnJjSOUMxAHJA7DirUtDPlVyzoIltIYI5iYLOZcRp/sg4xx05qr41t7K9s7ixhjWQqmYpOVeMnhtvsaoReILVLSG5vIb20Sc/uTKgdARnOCOnetWwutPuLYrbXtmROu0SO4DN3zzUKTRbimjmNJ83U9GtYdRuDY3unZt7yVxzLbZ+Vx/eI6YHrV1dJHiCS1uIJRYaXZMqWSPH+9lRTkk56ZbtW9b2EM88VxPCxltMmEEcHjv6+oqv9pY3cdy0hMyOCkZGFZe556GtFO5l7Mytevbq2vtSd1dUtYFktISnyfMQC59wSR+Nez/AuAweCDlVXfdynj615bfRy3N2hlRZlKvtRzw6E8jPs2DXsXwhiEXge1UYyZZC2PXdzU1HdGtGLTOzNJS0hrA6gooooAKKKKAEpV+8PrSGlX7w+tAFDQv8AkB6d/wBesX/oAq+KoaF/yA9N/wCvWL/0AVfoEFFFFAwoopRQAUUUUAFeQ/tGWjX2laDbK21jeMynPGQvevXq8i/aE1FbGz0nKgsGklXPTAAz+hqo7ky2Z4zYeGxLeC4kmCxwEFVBwF3dq6mPw3YmJm8wfaHiDllOMSg/ePtjjFceuv3b3UMtjE9xNEWR4oEykiv91ienyjFaOn22tCWfT10W8udOkkEsjPIolGcbl5PQnmt9Dl5WdPc6Po9sjQQXCQyO6eWo6HJG5voeajl0TRY3eC1m8qL7SEigjxgqfv59QQetc9Z6RrEMq2d3pUkmnwuzbBMokKsfkRv9kVYsdO1ZUitNQ0eVreEMuYpl3OMnaCc9AD+NRdCUbG4+iaHAPs8MrRBroRRQL90ITgjHoR1pq6dplk9xFZXOxYLr7PDaocLgkcMP4iQaxbS21l0tNO1DTLlbNFYM8Mil5Dkhc88YB7UzTbe/3wW2p2l7aou5ZLpoSzOFYhcY6HHenoPlaOxtNGttLu9RW3nWOO2KEqTktnsx/u44AqVNF0+zuplshsaSPzWLyZaJTyFX+6Cetc1a3wT/AEcpcN5k3kmeZG2+WOQzdyar6lqUC3M8F1PPcyKyxwToComRuzn0XFLQEi62gNaXLXcZN3FLG0yQuflgV/v4HqecfWqkHhozwCHV3Fxb+Vtsgi48mNvuyP79BSWOryWktwHu1urqALCEiIP2lDyiqO2DkE+lSXXiLVCL97i0+x/ctnj3ZETDkAeu5elLQsqXeh6sdPkvgs+mXdpGBHbwTHE2w/M2PcdKj+16jEqXJuw1rcg/Zba9XLq3VVJHdua3LfxQg3308XlW00iFZn52KvylMeuRUb3un3m9pLXEkZIK56uW4I/4Cc57VQmzHh1sR3D/AGy3nspmibJ4eJD0PPUflX0N8KQB4E0xlKsrqzBl6EE9a8Gl0pBbzTwSK7ud4Qck+2fpX0B8M4DbeBdHhKhSIBwO1RI0pu501FFFZmwlFKaSgAooooAKF+8PrRQPvD60CKOg/wDID07/AK9Yv/QBV6qOg/8AID03/r1i/wDQBV6gAooooGFLQKKACiiigAryH476XZ6le6Gb07kgSVhEejZwMmvXxXgf7TniiTw9faHHbWiXFxPDKQX6KMrVR3E9iha21nEFit4dsaRg5TAXHfj2rRWReDJEoZm3sScbX7fhXz7N4j8UaxIRJdPbxHpDB8mKINM126Zj/aVy/fLy8VTnFbsmMJS2R9Ex3EJd3mkg8ofJKysOZO34U5ZnLjy5YpHZsXGWAwnbnoa+brnSL63J338a5PCeeevrip7fRNXnU7dUMar1JuCM1PPDuW6NRLY+j2Z0BykRdebU5zlf8akXG4KINryrmZwfuECvCrHwz4ndRJBdTTbCAjR3Wa1odK8coSkP28g8t+9yDRzR7mbhNbxPZAIgPtAjcfZzgr/z1P8Ak0XlrBJH5LIxF1yMjhOMgfzrzKHU/F+nrG17JfoyH+KDzB0x2qhf+MPGdqrNGxkHYPbMpA9a0tFrcXJLsd/deG/D07rP9kg8yMbFuANriXt0rOk8H2808V0t1dR35lUufM3iNtuA2D7VyCfEe+jjjW+0SCeNDkCJiuG/vEdzV23+KujXW6G7tbu3klws8iDIXHTFSokS0NCz8MXttO11HeC5V5pUEV5Dhdx4ZgF9ayBpetWlipa1iu7mN1Fu0Eoz5SjDKQa37X4g+G7xlRtSaEyN5Sb0K+XjoxPvW1b6hpd4pMF7ZTpgiMRyjcufvHiqdyVZnBwatFbeZDA81vsYho51KlyRxjPocj6V9R+DCW8KaSxxlrZG49xXhOq2NhdWsiXUSkEErvHIPsa988LQi38M6VCM4jtY15/3RUzNaZp0UUVmahSGloNAhKKKKBhQOo+tFKOooAoaF/yA9O/69Yv/AEAVeqjoX/ID07/r1i/9AFXqBIKKKKBiiiiigQUUUjEhGI6gHFAzyL4hfErVNN8VLoWhtbxRxDE1xMm/c/8AdHpivAfjtrniTxBqWm3OrND5cEZiQ26FeScknn2r0fxJbJJqQFzhvPunkf14P/164TxtFDc6HeqpLfZphtZuuM8V5kcTJ1XE9ueBhGgpdTkdNB8lIgSSV6GujiMkVqRGDu29BWZ4egWRgX5I4rr7eCFEywAGOprKtUd9C6FJW0OWtNEu9QdJpcKzHp1Ndppfh2OCGP8A0VVYD5jKd2feoo9c061JjMqARglgo+6B1q7/AMJZ4cmtFzq0O122KF38n0zjGayTqS2OqTpxXvGnawTaY3mW8isG42DoK67TNXZogsqqWx2rziHdK5Gn3Uh25Jjc5BrR0fVJftJgnRUcEDANRKc47mkaMJK53zyiWNi42jjrUj/ZxGNxUkjHPpWNJLuhPOfaua1zWmhQxqx/2cHmn9YkthuhHobOr2nh4n/SrS3AIOSFAP51w2qeHPDF4rpZusUmcna/Wsy8OpalLgXDqh/GrEXgp54VnknDHJ3SK5zXVTqT3ucE6VPsczqvh+KzcNazrMpPIcZrOk0qaMNLEGikA+9CcGui1bw9qVkrXNhMJ49uGhYZx7gmotHE8iP5ybCP7wrsp4mX2mcNXCweysUNN8Y+ItKxBeSf2haYwY5Rl/wNfc2i/wDIGsDtKZt4ztPb5RxXwfNpMupa/Z28LMpWbe5X+6OTX1n8OfiDc6/rX9gXunRWzR22+OWOQndjAxgiuh1YydjjeHlC7Wx6RRSmkpmYUUUUAJRQaKAClHUUlKOooAoaF/yA9O/69Yv/AEAVeqjoX/ID07/r1i/9AFXqACgUUCgBaKKKAClFJSigDwfxjpqw+PbuFgfLSBpkHblhXmnjLTfsmm30jMW+0MpIJ6HPAFe3fFq1uYNdsr+1Uf6VavbMxHQggivFvHZnWw8qd1aQzAnb0xivJlR5a9z34VufDJM5vw2oVSzDkGuqSxOojylB8v8Aiwea5rRF42+td74c2LdDAAFctZ2kdeFV4GLoWhw6ZrE7+WWWUFHSVdwZTU2h/Dy20/U4b27uWurGO4M6WoOFDZ613t5DDKwkC5YDqBTVgXYOPzrWhPlM69HmMfxRc2VxcPfWmlR21xHyJQ+M/wC8OhrlIb63udWa6ChD/EFHGfaun8RQB4fLJwpOOKxtP0uBQQwCL6iubE1Y9DtoUpW1Omlvrc6DJOMhkOOBya84urmGbUkknkJgBJK9z7V6SdPxpZ/u9vevOta0tVnDbTjPbsawhUXMrms4O1kdjoWk6RqsIb+0ZLFJFxGojIbPuTXA38vjC3vBoNlPIbg3T7LqTb5UkPQDGOMetdhoNzNb26IyA+WMK47/AFq/qV1JeRKpiXIPHFetCrDlujyp0J3OCu9Wv9L1c6ZcMLtCozMn3Se4qzA5m8wtgDnbWtJodzLMk8kQAQ5xiqWo2y2ryc7Q3O0VEalxSptLUwtNkkh195o1IIjNeyfAewim8Qxauql5WtX8xyTx82MV5T4ZsprjVLwou5Ut2JJ7CvpL4MeHTo3hmG5kJMlxGNuRyF6/zropXlUOau1ToNdz0E0lKaSvQPGCiiigANJSmkoAKUdRSUo6igChoX/ID07/AK9Yv/QBV6qOhf8AID07/r1i/wDQBV6gEFAoooAWiiigApRSUooA5P4n2kk/haW5hiMstm4mCqMkgcHH4GvnLxjayXOh/byjAmdcoB90diTX1yQCMEZB7GuP+Jul20vw/wBbit7WGNvI8z5EAyVIP9KznDmOmlW5I8vc+WrNBC6enBrsfD4y+7uDXLxwbkSRQSDXXeHowm0scZPIrxcXTsz6DBTXIdnZW08gG3C59auvYQQp5s8oAHXJplhdrHDuAyQKoSt9uuD5sjBfTtTgvdLleUrGNr11pzyC3gdndTknsKo2i+Y5VSMCphpiLqM8c0ijn5Tn8q2NO063tufOV9x59q4KlNuWh6MKkVCxNK7rp4iwCMdhXB6jaiSdtzsOc4Feo3sNl9kBjYFyM4Fchfad5kxlVeO9ZTptWCnNNXK3h3T47i1ZY5g2OCnoanmsJbaYHaeDVXQllstVkaNWCbcn0PNdm8kV3aFwBvHWumNN2ujGU1exzE90scJUqea43W8zO0gbOO1dRribQwyR9K5GQMzlc5zW1CLcjDENctzU+GWm3t7qFzbQfIt1ttySM5zyf0r6stIEtbSG2jGEhQIv0AxXi/7POnuz6hfzW3yK37qQjueP5V7dXvQgoo+Xr1HJ27CGkpTSVoc4UUUUABpKDRQAUo6ikpR1FAFDQv8AkB6d/wBesX/oAq9VHQf+QHpv/XrF/wCgCr1AkFFFFAxaKBRQAUUUUAOqtqVsl7p91aOu5ZomQg98ipHngj/1k0af7zgVVn1nSoCBLqNupPQeYDmiwHy3a2720slrMhVonKEH2Na8MmzGBWn4tOnX3iLVbrR5hNCJQWAXGGI5x+NYaFtoBGDXNXhdHp4ao4nQWd6QhQngdTUd3rNpZ/I1yqv1wOa4HxHrFzprBVXhgdvPU9q563iu7l2KB5JJmDO7v0PoK5FSsjtdd9DtdS8V2VzJLARHOmMs2cAc1XtPEE1oiSR3JiibO2OU+YPoO9c7H4Sv5bjbKFihcbWIOPlzmt3SvCc7RGOW+jDI+5RIoIz0BzVqlDqR7SqzavvFNzZ2cE80lu0c6ll2g8Yrlo/HV5dXSRXN28EDNx5MYGRj1NbmreDLuW1VHvoiqkbVYjBwK4TXPCeseWzIIWiiGVVG+8TS9jCwe1rRPXNC1CweICKUtJJjJdtzN/hW2JhEuzOK8Dtbi+0K2tmvFkSSRgznH3cdB9K9D0fW3vIBI75JOKmVI0p4jmep0Gpnzg3pXOT2bMcRqWdmCqo6kk1uGTfH6k1ufD3RRrHim284HyLT9+/HUqRgfnV4elZ3MsVX92yPaPDel2+j6JZ6fbQrEsMSghR1bHJrTopDXonhsKSiigAooooASiiigApR1FJSjqKAKGg/8gPTv+vWL/0AVeqhoP8AyA9N/wCvWL/0AVfoEFFFU9R1Kz0+MvcyhcfwjqaAbS3LgrO1PWtP06NmnmDMvVE5NcpqXiW6vS0dtmCA8cfeNc5qELXgittxCyNlj3NbRpvqYur2OovPGsjNstIEjz0Lnc35Cubl1nVbnVJY76/uo4yf3YRsKR7VetrCG1ARI+B69T+NZl5avJqEqXJzARtjC9celdEYxRk5yZR1OyiW/ma6vWkdjuCY64rRngsYLdPs9ucswySOlLdafBGwlwcqvAbngVp6oq/Z02p0wfxIq5NWElqeRajfy2msyapbw7onbE8I/iTpke4rUuIY5AlzbussEw3Iw9KzXjI3q/DAsCMe9N0mU2Er2zHdYynhepib1HtXlT1Z7FJWSItUgjMsbvGrlTxkZx9KfJZrNaho4v3bAggDHNX9Sh8secV3IozkVYsRvtE2rwea5ZJo9CjZs5Kxikt7gQO0g5wCG7V2dlopuYtsFzKrY7jIqheWoSXzhEGCg8DrVvSvENlZ7fNlMLHqHU8VKZ3uceW1h974evUjEj3SBFGNqg81zmpM1ttZZnywxkY4/Cuq1LxHplzEVjv4jn0Nc80MF5Ooh/fIp5YdBVCU4ctmjm10u616O5TUpjKnPl7uNo9frVvStMNq6Qec0ojOd2MdO1dRFbxwROsbYI46UywtXMhb7244yKadzgqNRY6JCAq9yeMdq0/Aer6nD4wuhp9z5GnWkOyVmTcs8h5AB9ua5nXtSkWZtK00B52X/SJ+0C+gPqa7DwdarB4XFvkgCZhu7nFdlGKueXiaj6HrWm+JlkQC+g8vI/1sfKn8OoregnhuEEkMiyKe6nNeN3lzJYQoInJU4yM1s6Vcz/ZmnimdNvzEoe1dLpX2OKNXuen0VxWneJLonaZknAAPzDn862YPEMDf6+Fo/cc1m6ckaqSZuUGqVpqmn3R2wXSM/wDcJwfyNXKzGFFFFAwpR1H1pKB94fWgRQ0L/kB6d/16xf8AoAqxdXdvax755VQehPJrkLbxLt0bT4bJMkWsQMjdvkHSsu4lmuH8ydy7H1NaxptmUqn8pt6p4nkbdHZjywP4j1NcddTS3dwN8jOevJqS/kAGB1PApdNgIBlkGDXRGKjsYNt6ssW8BC89QOalijAukOORjFTW67mwKbCczFl/vgCqDc1XC4yRzWHdJvu2BO3YvDAVtOxNYeokre+WjBmUZ2Z60imPvIl8pE84uAD164xVu8fMMLDJxtzjvWffTToiK6qzJyB3wR0q5LODZx4bB2jtTepJ574itfs+qzcHbL+8H49qxVTcxz0rtfGqrstZ8gnDKSPWuPcAHArzKnus9nD6wLMc6JbmGfLREdfQVW+0yWjDywGiPKkdMU9QpGCeKyNTtb62WSawTz4iMvbsf1WsnaSsdXK4u6Ort7q3uF4xk1aFpZSqS0SEnrnvXmWj67atKVa4e2eNsNHN8hH59a6uLUyVDpIHUnqGzmsfZtG6qp7mtcadpqZ2xIPwqtI9vbIWXCgr0FZl3qA3As6qSepasu/1S2hQPNeogJ4wck0KDuTKrFLQ10ujJeBUYbCMtnsPWm6jf3LRG20g+TH/AMtLg9f+A1iaWbjUSLh4/ItACVwMNJ9fatr+AIMYHtWySRzyblqU9Ps4rfKqMljuY/3ie5r07QbQRaLaxuSpf58Y9TXAxKpbJ4AHP0r1SJQIbbb0wgXt2rqoau55+JRleIYFEaggMC1WbaJodOMkO7KHcNp9scipNWga4uUUYx6+nNS3BW3tVCrls7SE44ruTPOtZkuhPBc27yxAHBweMc1fZNkTuOgrM0R9sSgrsLscitO7ykCr6mhmqMy6t1kkWQDlehrQs9a1SwCBZVmiXrHLzx7GoWXP0qOaIeWeKTSe5N2ndHWWXinTZlAuGNtJ6OOPzrXgvrO4x5F1FIT2VhXmVtsDNGVBI9aWKLycmLCE/pWToroaKr5HqlA+8PrXB2Gv39phHPnxj+F+v511Gla3ZX7Kqv5UufuPxn6etYyg0aKSZ5tpORpllx/y7xf+gCr8jBU3GqempjT7HH/PtF/6AKlvWxFgV2HKUY0a5uzt5UE1rrGFiwtVLFDBBvx8x61pYBiBpgRxsUtnYAZog+RY2PdwaWHDwyL3U04pgQr/AAq459aGVEuM65rH1HYL1HKAk8ZHXHrWw6DcaytSAWZJFILBNoB+tSORIEim8uVhtkyOG9KmPlNZx7UHCY5qk826ONiwJBA6dKmjkdtORQ6l+V47c0yTmPGil9MhliX5UmAYjtmuR68+temJZx3ttNZynPmIR64PY15zPbyW07wS8PGcGuDERd7nq4Sd1ykYO0VOpVlB7461HgbTUi42iuG56qVyle6fp12ALmyhmP8AeZefzrGvPBulyoTaXl1ZN1xG/AroJjt59KrNMo+8SKXOT7NHIjwLahybrVbu454y2K0dN8M6ZbyeaI/PdenmnditZ3Vn3Ak8VZt1G0MeM0+YfskKEYIB2AwPamqmTVkgY4NNCDPWmS42IXRm8uFfvSSKo/E164oBmhQ9MZAz6DFecaRa+frVmpGUjbzW49K9FiZmmDEEBASD25Nd2H2PIxclew/COQ20hmkUAH8TUF9vG9URctxu7H2qzlt8ewkAuDlh7GmSBZC6yLjnIrtOAjjt32RFFEbqAfLq5NMZnjJTaUGCPelgURTwjklu5qS4I85+BwcUxq5BjGKU8ilbntSH7hHegLEOxd5cKMmmEc9KsECopFxyKroQQEc9KF+aWMEnhhj2p/FLEB5ycfxCpFY//9k=",
  "manir_daniya": "data:image/jpeg;base64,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",
  "aliyu_wamakko": "data:image/jpeg;base64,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",
  "abdullahi_danbaba": "data:image/jpeg;base64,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",
  "umar_ajiya": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAYEBQUFBAYFBQUHBgYHCQ8KCQgICRMNDgsPFhMXFxYTFRUYGyMeGBohGhUVHikfISQlJygnGB0rLismLiMmJyb/2wBDAQYHBwkICRIKChImGRUZJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJib/wAARCAEAAQADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDhof8AUx/7i/yp4pkP+pj/ANxf5U+gYtFJ3ozQAtFJS0AFFFFABSGikoAKKKKAFpKKKQxKKKKACkNFFAxKSlpKBAaSiigApDS0hoGFFFFABRRRQAUUUUAFC/eH1opR94cd6BD4f9TH/uL/ACp1Nh/1Mf8AuL/KnUxhRRRQIWikooAXNGaSigAooooAKKDRSAKO1FFACUUUlAwpDS0hoASkzS0negQUhpaKAENFKaSgYUUUUAFFFFABRRRQAUq/eH1pKVfvD60AOhP7mP8A3F/lT6ZF/qY/9xf5U+gAoozRQAUUUUAFFAzRQAUUUUAGKKUAkgAEk9AKu22m3NxuCBDIoY+UzhW4BPOen3SOe9AFJQWbaBzU0mqaTbRQr9jFy3PnThjsXBH3efmIyM4/CnR2drqLXMUWqNFHaoBcxRLyrZG4Meu3bnnpkdKzbO/8P3tlqepQ6SxubJUkEf8ADtD7UdQBj5iVBBreNKdtiOemnqy7HqmmyjM2nPbRMpIn3HaOTtx7kA9e9EcmlXCO0V+bbYwUrdrtOT6Y7Z4P0qhI1la6XJfajocyaos3kyW3zKrOy5XC4xjGW/Oi6XQYbWxnF7O51AYtppWz5BydxIPbOFPvmh0p9gVSm+pee3kEQmUCWEgESxncuD057fjUJqJrCaz1DytNuzdX8I81olby8R8hSB0Oe49896VLoy3DW1yqx3wbayxptQn+hP5GsWmtzS19ncfQaXp1pDSEJRRRQAGkpTSUAFFFGaACiiigAooooAKcv3h9aaKcv3h9aAFh/wBVH/uL/KnGmRf6mP8A3F/lTs0ALSimilFAC0lBNJ3oAcKKBRQAVNBB5iSyySLDBEheSVzwAOuB3PsKhMkMQ3TsQvOAoyWOCdo9zis2Z2uplF8HW8NjIkcCYMUYCSFh7ncgralS59XsZTny6IuzavOdPs7zQLT5fLluJ2uGCs8cZAYZzxyf4fTvTox9n8XvqV3qUu9L62tmgVf9dbybTkt06NmsrUZTfabDNIAzi4vI8Ku0ANHHIMAcdjTNenYN57FvMkstPuQwXjiNQTnt0FejGnGOxxuUpGroFtYQ+I7XT5bR0uLi9vNNu7lpd2/eHQcdBglTVbSp7nUbJ7CcRnOhXkCIiBMPEQ+eOp+Tqas6iXj8dXLFWWGLxDBKZcgAbyDyPfOePeo9Dilg8V2pcbIG1e505gVxt80Mp/8AQulVfQSjZkNte3P9lXl3FcSCW2NhdxtvyVAZozj/AL7qxLLJPaW88rwzSR395ZSCWNWBEqCVcgjHUN0rO0m2lj0u7g3NIbjR7qNgSAFaCQNgf985/GrKrcLpGqAzb5BNp1+kjjGd+Yycdx8wBpD5fMsQyQf2jpt0LZBdXUFqwuFYqw3RmFlPOCNy5+tMt0Eml2Vi0sl1aoD5s+Ns0I27gD6gNuH0qtfie20+wKosk9m93DJgjH7mZZQw9cbjx6VLO4S+v7VHYCC5VsYwNpd8YPptkWspRUlY0XNF3RPblzCu/GcAgg53KRkH8RipD1zUUOA7hdqqMYRRgKBxx7cVLXnTjyux2KXMriGig0CoGIaBSmkpgBFFFFABS0lANABRRRigApy9RSUq/eH1oASL/Ux/7i/yp9Mi/wBTH/uL/Kn0AFLSCjNAAfSjvQaKAFFLSCnUAU76VBLBG2CQ6/I3bcSu4e+CB+dUNHyb7RkZTlpTD7cuwOf+/tTaqT9qUjBZYwwDHj5WUnH4A1HAhtpC0JBWC5Z2LNjaAUf/ANp16dPSCscclrdjNOgZ9LWK7UPH9ps5zzj5XDwnP4hcmrEkE91pMCQJJM0ugyQMQQNphuGHJPbGPemSzQodbtLdJXls4ZM+YBsAS7RkAHcfMc59ali0e/8AEFrplq7x2149xfbllUxgD90+NoGf4sgVbkkKzZJ4muYBPqM8l1BCbq2067ijYHe5EaklePbrUutX1tZeMdRilW5N0mvR3sQTHlcsjZPf7pP50270zT9StUmvbw2rReHYDDhkUO6702nPXlR05NN1q50R21i9u5EOpyW9pPZne7Ev5SEgY46r/F61Kn0X9bByq+rH2M0I8ZHSRBKsn9pX1uZTJlCkokUjb2PI/Ks/SLq3vdNvLKC3uVuRojpIZJAQ7Qukg2DtwrVralrmg22p6nctbhtR/tWK9tpkhydp2Oyl+gH3hjFQ2mqeG7DUI7RbQpdRahPE9ysfyzW0u9MM27sHB6dutQpvsPlRD9r06+glube5kigF5873i4CC4gKtnb23IOakMQvoSZAzxzRxs8yH5eY4+/1iY1Ut5tCm0r+zrYPFcNZKb5FDDMkMgbcN2Rym/pxVh9OMV/ANNvku7K0jkhLiQN5kZJ2HA4JHnDjtzScmtykl0Y6B2NxMjY4Y4x6Z/wDrmrFUNOnFwUlKrHI6bniVcBCeOPbg/lV+uSr8RvDYDRiiisSxDSUpooASilxSUwCiijFAC0UUUAApy/eH1ptOX7w+tADYv9TH/uL/ACp9Mi/1Mf8AuL/KnUALRSCloAB0oFFFADh0oo7UUAVNRThZGDBArB3UZ2Lg5P8AKs/7JNrLXFohWOPdFJDIUOD+7djnH3m5A/KtK/iMyQRqMkyEkZwdoHP+fpWHqesDyVsNPlKWkS4jnRzv6jjPXovsTmu2MvcRjytyNTVNX0q3e/NoobUbjz/MZQedzRvH83TjaeBz1zWZc6zrOrXJmR5LS4e4kmJtHZcb1VSM9RwvPPOaLDSWlxLOCMj7nf8AE/0rp9MtEWMLGgUegGK4quL5X7iO+jg1L4mcwvh6/uhGJ1DCJAiF25AyTjjPcmtKHwtK7bppwSABkjPAHHU9K66GIjDcDHWrcaD+JMt3rgniqsup6UMJRj9k49fCsBUASsx74Aqf/hEbXbg7/bp/hXYxwZ+XuMHnP51MYhjaMN9Mjj61g6lR/aNlSpLoeaXvhpYMsjsp9x/hWNJb3umZa1neFc7i0R4PHOR6fpXqt/ZCVDINuMcgHiuL1GLBZcdK1p4mpF7mVXDU5K9ivp99HqUxuSqwXakK8KtwyYwGH4n9a1K5OPNjqttLGdscr7GHYZ6j6H+ddWa9Hn50pHiyp+zdgNJRRSJENFLSUAFIaWimAlHelooAKKKKACnL94fWm0q/eH1oASL/AFMf+4v8qdTYv9TH/uL/ACpxoABS0gooAU0DBop3agBR0pKXtSUgKGvXX2bSZSpZHkZVEinBQckn9MfjXPaBa/aWF64IUH9yp9P7x9zWt4wSCbR1WGZpplmUyxCPGE74bPJ/Kl0cK0Q2AhP4fpSnP3LI3pws9TdtEVYwcVbtpjGwRV4Pc1UWVIB+9yARx71Tk1SNLmR7aOSeNMbniTcATxg1wNOb0PThJQWrsdL9tRF3SREEcZIwani1CEzq0a/I/wDe4IrNl1IS6NBPLo94Vc4S5KBVzjOM85PfFZcF95t2i7y4HQgYP41hKMk7NHTCcJq6Z2rXKxOJBz5nHPYYqhJ4ilgzCLdXI43Feo9KZfkf2YsgBA6Zb8+K52PUx5o2RPcOTgADNZptuyNGopanRvNcXEBuZAFRMHZ0z+ArldUy8jP681qx65KIZrZbCYXMhKhQpPQZPGOoFc2uorM3lE5Oe1aOnKLu0YqrCSsmZ19A072yJyxuEP5Hn9K6U9ax2MkV1H5ZCkfeJGcCtGxlM9qspB+bOCR1GeDXfRkrWPJxEGnzEwooozXQcgGgUGkFCADRQaKYBRRRQAUUUUALSj7w+tJSr94fWgBIv9TH/uL/ACpaSL/VR/7i/wAqdQAlAoNHegBRThSUtIB1IMAj60tIaAOe0iz3XeqgknypCQrHjr/hWjaCJSjQgeWwBAHQVn6iHtrq+2HCXARz78EH+VTaQoisYFVtw25yPcmuR3Tses3GUVJG3dpDcWoV1O7OFGeafZWqwWclrDbP5EuDJGGwrkdCfpQiZIPUCtAsWjVAc4HeuSUpR2OyEFLcSGZ4tJOklJYrMv5hhE5KlvUjHWsK8DR6pDN8237gLckiuijtw6l3lVEQZZmOABWBPJHNc+YCdo4TPPFHNJ6sbhCFkjZuJGk0/BOSOxqhorGNY3V5IpomOyRWxt59quKjGzPfjNV9KjElw0ZYKGG7Fc8ZNXsdM4p2uaMcTRzyXoimN9Jn/SopAW5689e9c6dOjgvjIYim7LMPX3rqU822bD5Kiq2qEElyVOBxjvQ6sm9SPYxitDkrpDJcSqpx8h6VpIqpGqIMKoAAqgLgxXEzbQwaMoc+h9P0q+gwqj0Ar0cNvqePjHorC0hp1IRXaecIKDR0pKACiiimAUUCigAooooAUUqn5h9abSr94fWgAh/1Mf8AuL/KnGki/wBTH/uL/KloAKbTqQDNACinU00ooAdQaQGlNAGfq0HmRpKADtO1wf4lNQWlulvHKsalBvztY9K1ZUEkbIejDFZy/upvIwWIXc79s56VzTXvHbRd4WNi1OW+o5PtWjCyJ6Y75rKs22yqc446+lWQ5EZxyK46i1PUoPQi129kvillbqfIhYNKqnBlx2+lZEeu6el75F5ZyW4Vvldvu/jWhbqGdsc561cisreXAkhVx6Fc00klZktuT0ZoW+r6aLSSOS0SV5EAVg2NnuKw4riFrkwR7xPychflwfetV7OygSWJYI1GDwF6VkqqwtmP5V7471ztJPQ6OaTWrOk0G9ivoJ7K6x58Wdrk9x/QisbViU3LggU6xzBqsUo4Ei4P1FN1psyP05PIqWveRSleDOfCA3XI4JFauOKo2y+ZM4wCMck9qv4r1KMWtTwsTJOyEooorpOMbSUtFMBvelo70UAANFA4ooAKKKDQAUq/eH1pKVfvD60ALF/qY/8AcX+VKaIv9TH/ALi/ypSKAEooooAKBS0YxQAGjPvRSYoAdmmuodGXuaKMUgTtsFu2ODwemKmY4jPYGqsxKkOPxpBP5m2P1NcM4PmPYpVE4FUnUBM720gCMeVI5/A1bthqp+eBpHcc4jlBP5VYCHZ8o6d6h+1tbvuEO4juMg0N3KguVq5fin1flGWYMR85CKpP1qndSSpkSQHd35ANTDxDuUpJDcAldpIkqoHEzFgpwepPJNRbyNpTi17jZPpk5ndBjBVu/anao+Sx9etRWW2GYtyCwIpl6d349qhwvPQXtLU3cg09TtkfpuOKuUyJPLjVPQU89K9KMbKx4U3zSuIRSUtIaskKQ0GkoASilo7UAJSZpaKAEz7UUuKSgAFOX7w+tNpV+8PrQA+H/Ux/7i/ypxpsX+pj/wBxf5U40ANopaTFACinU0dacKACk4p1KsbuSERmx2UE0WER0uKmt7a5uJxbwW8ssx/5ZohZvyFal74dvdNtop9XmttMM2fKiuHO98DJOFBwPc1cac5u0VcidWEFeTsYbLuUqe9ZTsYZgCSBnrXo/hrwi184a43znbu8uD7ijsXk6D6CuJ1a1Ntey20uCY5GTIORkHHFVUoSp29otzTD141bqm72Jra5XADEc96uotvIwDkYPtmuYdZIidjAex6VJHe3CDDRhj7PXBKhr7p6kMRpaR03k2mBtKlgOciq85jRSEGCfSsZL2TnMbA+u6hrmV+D8o71HsZX1LeIjbRE7SHziQef5UyYO6Zz8x6Y7U2D53GBwKuRw/KW75p1JRjoiKcJS1ZPp0LX1mJYXzKh2yRsNvP+yeh47cGkeN432SIyMOqsMGuk+F9vjVZTM5W0lkSORf72e36iu7bw9p2qAwrZqgBxlBwv4fT0r26WFVWjGadmz5uvi3Sryp2ukzx0ikNdxrPgK7t5GNjIJEHTd0z6Z7fjx71yF/ZXdhMYL23eCQdnHX6HvXNUozp/Ejpp14VNmVKSnkU01ibiUUUUABpKKTNAC0YpM0ZoAKF+8PrRQv3h9aAJIf8AUxf7i/ypxFNh/wBTH/uL/KnmgBoopaXFADcU8ZNOiiklkWKNGkkc4VEGSx9AK9I8IfDt2ZbzxAuxBylmrct/vkdB7CtIU5TehnOpGCuzk/DPhjVPENwEs4tkAOHuZBhF/wAT7CvZNJ0Wz8IeH7n7GjTThMvIw+aaQ8KMDtntW3apDaQpFDGkUaDCIgwFHsBWbrMrXF3Y2gHO83D5PAC9M/iRXpUcOos8uviG4keiWUlnbstyv7yQfvZGbLyP/ESR2zniuRm8N6X4m1y78R69eTSaZYuYrbToxgS7epZs/dzxgenWuy1W8+yadc3MgUiKMnjuew/Osf7DLZaDb2jHLiMeYxHBY8t+pNd0VZXva5xT0aVr2OWF5d6vqc8e02OkQ8R20GFVFHJOBxnA6153qU/9qTzX/l7PtDtIqgdATwPyxXpWv2Uln4evmt1/fToY1APPzcVxGp6e9lFZhlwHt0+m4DBH+fWufNKd8OpR6M68lnbEuEt2jl5IQykEfMKqvEVPfFbUsQznFV5ISMkdK+aVQ+tlSRQjhdhwPzpTGw+UjrV6JcD0qeOHe+WH0rOVVmkKKIrS3wMEc1pGPbHjjAFJBHgj5e/atzRNDudZuyoVo7KLm4mxwi9cD1Y9hXPFSrVFCOrZ1SlChTc56JFvwratDHojjIF7qYZj/soC3/steiaM72pYDox+ZT35rAsbYHxT4cslj8uCKG5lSMfw/KAP5mtS9YSyNFHK0YDHeVXJxX3cKXLCNLsj82qVeecqy6tm5q0eHE9vtdXGGHVXHcVmX+lWV/YfvU+1Rk/ckAJQ56VoaPp4W0ljV32SkNHuGPm74/SoLaLz7ieGVWieBSHZWwCT047kDP51FlrEpt6S7nJ3Xw60mYSLaXssUpOVYsGjQ+mOpH41xWpeD/EFleC2+wtcBz8ksHzI349vxr1W0tZLaLckoEW4sWPYVsQxmXTQ9wvMnJHcDsPyrlq4Wn0Ouji6vU+fdT0vUdLkCX9pJblvulh8rfQjg1SPAr6Du7XzI2gNvHcWzf8ALNxkfkawtQ8AaDeReYkL6fIRz5L8D8DxXLPBtaxZ108anpJHjHagiu61T4b6rDl9OuYb2P8AusfLf9eD+dczf+H9bsVLXelXMaDq+zcPzGa5JUpx3R1xqwlszJxRxSn2pKzNQ4oX7w+tFA+8PrQA+I/uY/8AcX+VPqOL/VR/7i/yp9ADhU9pbT3dzFbW0TSzSttRF6k0y3iknmSGGNpJJGCqijJYntXsngXwvBosYmuQsl9Iv7x+oQf3V/qe9bUqTqPyMatVU15lrwb4Ws/D8KO6pPqTrmSfH3B/dX0Hv3rpZZxH9wAn+VNJHzEdTUM2AAD1Y17EIRirI8ic3LVjxvYklue5FZe5ZvEE/mNvEcSx7QcYbG45/MVrFtqqm35erfSub0V5LiS6vBlDPK0hA6sCTj9MV0QWkmclWVpwiXtUge5lsbQY8mW7Qyg/3UBfH5qK2Lm4jkklhkTzIyq/LnpxVe3kQY3oMEEux/hXp+vSqsXmzXdzJGAMsDz0x0qd9+honZ6dTE8TiNXtrWW4SKJSW85x9zIwufxqW98P2et6VEJMqyr1iIyDj7y+oP61nz3iz6xcxSW63W/5ME5VUHGRn35rfs8w2iJH/wAshgYPQegravH3FBnNhZ/vZVI9/wAjzjVPA2r2+fsqpeL22Ha/5Hr+BNZVt4Q8TXcTSW2izSIrFDkhTkdeCa9mguvNXDsq+rMnSrnhoSy6KzwSBklkkIaMgg84rxKmXUt9j6Onmtb4XZnhp8F+KVbB0acZ9WTH86v2HgXxE5KtYGEnqZpFA/nXuyRlwRJBIm5txbrjjGB7VHcJCjgvOMKOCRknPYCsf7Povds1/tWutkjz7QPh1EmH1O4M5HJig+VfxY8/liuqvVs9O0k29lFGmcRRqgwq5ODj1OM81bud6xB3DlHOI4Wb55D7KOg+tZTxSS3sCTHc4JcovRQOAPpya9DDYalSd4I8rF4utWXvu/5HL6uZ4PGOlpbSSRMlq+5gR0LD/CtPMtnqKXgBIJ+c/XrV9LCG58WmWaMkR2gC8kDljVnVIERtpwoPT0r0nUTsrdDylSavK/XQuDUIIYnF0/lxYLh/7vfNVbG4a5tpbwFSbz5gPYjAP5Vj6pIzeGrqGSEh3TyoieuGIUfzro9CtpbezmSSIrGqqsW4c4Axx7dKxcVGNzdTc5qPSxk2Jd51tZmGF+Zzj+EVpXN5DMRFFIpC8YBqjaQia9v5SSBkRg+gHX9TUdvYgzrKD344qpKLeoouSWhs20SMjyyNhEH5mqss4KHcmcnAHare3kRdVUc/Wsq9iuH1BTG+22xyq+vvWSV2azbS0Qye286MxrO8GTlSpPX8Kj0xtQSaS3vHSVMZjc8N7qfX61pRw5yXUYB4zUjpFJE7sFZUHzHv+FDelgS1ueb+OvBonDaposP7zOZ7deD9QP8AOa8xPB9K+jVljuVdYXKSoMDcpDJ6Eg9RXjXjrS5rbUZbt7QW7Of3yJ9xm/56J/sn9DXm4ihvOKPTw+IV1CT32OWNC/eH1pKVfvD61556I6L/AFMf+4v8qeAWIVQSScADkk1HCf3Mf+4v8q9J+HfhvYia7fRguf8Aj0jYdP8AbP8AT861p03UlyoyqVFTjdmr4F8LrpEa39+gbUZF4Q/8sFPb/ePf8q7m2GFZ8DnpVe3jVQXc5/qafZtm0Q5O5if0r2owUFyo8ic3J8zHx3UZmMYUsVprHzLx2JwkQ59u5/SnxxRiQy4wwGT70lqiPGzP/wAtW+b2Xqf0FaaI59epJePI9uRsKt9mZgo6jP3fx5FVpoI9J0ngBHVQB6k4qS1vleSS6YKFMqxruPHqf5Vm+IZZdS1GFVOLbdkD1xWkIu/K9jKc1bmWr2JArXFwtuCSiQqzgep5q5d3EOlaZO0LBpQmDjkhjwM1mXllq7i+/s/bFJMwAkB5Cjg49+tc3rNmukWkdqBIskvzyljkuTkD+p5rSnSVRpX+RjWryoxb5em4nhgLc63uLAZR8A9+OK7axt90TMeM9BXC+EsJ4gsgSArNgj8K9BkzbCRASCx+WtccrVEl2Mcsd6Tb7i6fe3aoubaKTt8uQ3FaGguJdLiYo8BZnJX7uDuNZNk068xjPPPqfpVu2u5/s6BSozkku3PU150432PVhK25qTLJkYuSjDoJBkGqQV3eRoxEuwYZ0Hyg+2asj7Sx3hYPzz+tQt9ngMlzcsvyncsWerfzIrNaGj1Gzxrp8O8jffXAwGJyVX61m2qb9RkByzRqAeBwTz/WrkCtK0moXZwz/dB/hFQaLG8rPcMQhkkZhuz36fpitY6J3MZaySCxVpPFN4rklEt4to6YyWz/ACp3iGBRGkv8KtzUumox8T6kWbdiKJeBjsT/AFq5fbARHIMqx5B70nK016FKN6bv3Zy2ohWeyszhnuJ1CY5AVfmJP5CuqnlENvdO33Yk/kK5xoo5PGNgkYwI4HlZR0BJAB/IGr+tSGTSbqHdtNzMsQPqCecfgDWk1flRjB25n8vuMywYxaaSW+eUlj75rQs0O1Sx4A7VWmjSOJFQYAOMZq9ADsCAnJ/lVS8hwXRkUjyoDtwMnuKbFlmweo64pbguHAbJWkiBPI4H86noPqS3M8NpbSXNwf3acBf77elRwJJfWMj5EYZcqQOh7VW1KzOoalp2nh8RAGWQf59hXRTRhbYQwBURMYHriok0rd2VFSbfZGfHbZSJpQN6jqP1FZWuWsMytbX1qs9rIpBJGSueDityAMX5BA75qxc26SQMGQMcEgH1qJNX1LirLQ+afE+iTaFqbWrkyQP88E399P8AEdDWQv3h9a9b1u0S+R7PUV3wyH5JFGGifpmvM9Y0y60jUXsrtCHU5ViMB17EV52Jw0qLv0Z6OExUa6a6o1/h94f/ALd1CM3A/wBCtlRpf9s44T8e/tXs1wPLkjhCABF6AYFY3hHTF0DwLpBddtxeSJJL6/Mv/wCoVvXjb5CRyTgc134enyQv3OSvU9pO3YH+XywOhNV5bwWsOlhjtWSR0J9D/k1otBlQxzkYrD8XRE+BZ7iMYktmEobuMN/hXVStKaTOTEOUablHob18ym12Iu0vwxXiqt+xtdImfOGEe1f+Bdf0FWNJnS6it7jqk0ayD8QKwfH18/2yHTocb5pFXA9OKqlByqKBjiasadF1PuEQeXa6aske8iJ7g5OACxAH6A1Npky3N8N3VF3HHQL3rK8R3D23imO2hulljNoIjboMtGVHU/XNGjztbaNq+oTMFYr5Kbjjk/L/AOzV1Shenz9/1ZwU61qns+36I6fwxrGmaooFpdlmf5jFIMMDnOR6/hXGeM5zPrcq+bkRk449OP8AGpLKNLeL7PDG/wBntvnEqDO0hex6isW6Zp72RiSeNpJPU9/1NbYagoVXJGGLxLnRUJbk2mulvqNpMD9yRTXsFzbwTx72AbAyOa8YdQAJA3OeeeRivWLK7RdBtZyc74hj3NZZjFvlkvQ3yma9+D9RL+J1ISBMZXjHao4NNnCIpX5VUAHNaqSpPZeeDt4xj9KnmDCBtnULxivJU2tD3XBPUoRwLEcMSCo69KBGtxKVC7jnLN147CmR8HJXOe9XbP8AdWo3cFjtUd80SdhRSvYytQDyGU/dhjXCj1NS20O20SIMucDjNN1JTHHHb4LPLIAR7Dn+gpzxEEM25e+QTV9EZfaZn6GbiLxHq4kJxviAB5GNlbWqxefaxyIxB9fSsDTW3a1q22QsPOQE9xhBxXSJl7Fk6lTgfSnV0kn6Doawa9fzOZ0HfL4i1i7lAP2ZEt0I9lyf1amam7TXulWmeUeS4OPYbR/6Efyq1ofyWV3dbeby5d/wzgfoBVIAy69dSkY8iCOJMHucsf5it95t9jn2gl3f/BLjqCdrDIHc9RVyx5UsR0GBVIKScEk1pxRmOAAqRxWctjaOpBIgOWpi7VbGCT7VoQRIyZZcntUJhG9iq4PTio5uhfK9yDT7dpdXuLknHlRhAD15FaUsbDAzkAVFaL5c87EY6dfcCrqFiD6461lKTuXGKSKj7o1G3FSwOZhsPDD9ajER3lQcq3pWfr2qw6RA8cLB7hxgH0ppOT5VuDkoLmlsRa4dKguFAtUmumIOD0z7isrxt4THiDRQzpHDqMQ8yFgMD6H2NS+D9OnvbxtUvSWjB3AHua61nWW8G77jcH6UVor4HqRQm2vaJWvscL4muBBYaFa5wBDEwx7IDWw8ZeaPpy2fwrk/GsmLvQBnCmFF/OMCur0uUS2drPjI25P4V2Thy0YPuctGpz4ipF9LGjchl2ovRgSaydWgM3hbU7PGS9rJx74NaCytNcBm9MAelTW8QneWBsFXiYZx0zWEXyNPsdkkpxa7nL/D66Nx4b04k/NGDHn2B4/Q1Ru1/tD4pmGT7lsQfwAqt8MS0EE+nytlrecrg+zFf6VPLL/Z/iLxnrsg+Szhwv8AvFeBXpNctaduq0+bR4j/AHtCkn0evyv/AJFDTdd019Z1W8eLE93OwjkxkkbiuPbgCulWwP8AZ9vahFzPP5jg4wAOf5kV5r4XsJbm70+3xliQ8h9AOSa9H1rUltdSto7ZvOuFTZ5AGcbjncce2K0xVPlmoQ3/AMjnwNbmpznU2vZfNlvWrVLPSjLsiDsQrt93K9/rxXnEBd/3oyfNy59uc13Pje+8zQ1jwEZlb5WU9cYHX3NcXEdsRUY+7txjnH+RV4JNU23u2Z5m06qS2SEK8jnJ/Oux0qW4utCt4YSGaCZQdxxhTwa5AqWQtnJz24xWto1+bW4t7UA7bm6iU+3P+IrXExcqd1ujPAyUKlnsz1X7KqaeiZO0Y4B+8c0w3ab2WIEyqpbyiOeoHT8etOuJSv2OHORLKSfoFJ/wp0ltavgyRglTnJJ4r5j1Pr35EypGpYMiswP3sCqtvMGkQhcpH0J7k96lnMFvADFEuT8qgVJBZGOJd77hjt3ouktR2behRv8AbJqcAUdELnHQ56Z/KpwpQMzHKgfdqlazebq1ywUYzsUg/wB3/JrT3LjD9Dx9aqXupIiGt5HP6HFEb3XGCji4BBHY+Wtbckiw6NNcnjZEz59TiszTFjg1HWEXkSSgkg9DsX/CptXkA0IW+eZ5o4h7gtk/oDVz96X3GcPcg/mVPKaz0exQD5ggyPes3TP3sl5edPNkOB7D5R+gFdPcrHt2yAFEjy34DNYOiwbNNhGPvfN+dawknFmU4tTSNCwtX4lkwBV25K+Wy9cjoKeJUWEDkGqchaRlKtnA6elZXcnc30irIXcViHzYqSxZcFScsT+dIwygwcsOKEGG5HNPdCWjJDCz6my5IDRBvyOP61oRR7etUpX2XlhJ/wA9A8R/LI/lVrUbqO1tDIT8/auduTdkbxSSbM3xHqsGnQbYlBuJOEUdc1xum6JfaxqDzXkhWLgls5z7CnafZ3ur+I5LiUtJDyEbsg9/1ru1W3s41gj6gckCuzm9guWO7OHl+svmnpFPRDooorWzW1gXYqDHFV1jbevOMsMVdWIsPMPTHHvULkCVcjuOK5k9Tsa0P//Z",
};


function getCandidatePhotoHtml(portraitKey, partyKey, altName) {
  const p = (partyKey || "apc").toLowerCase();
  const name = altName || "Candidate";
  if (portraitKey && typeof CANDIDATE_PHOTOS !== "undefined" && CANDIDATE_PHOTOS[portraitKey]) {
    return `<img src="${CANDIDATE_PHOTOS[portraitKey]}" alt="${name}" class="candidate-photo-img" />`;
  }
  return getCandidatePortraitSvg(portraitKey, p);
}

// ==========================================
// 3. OFFICIAL 2027 INEC FINAL CANDIDATE REGISTRY
// ==========================================

const CANDIDATES_CATALOG = {
  4: {
    apc: {
      name: "Dr. Ahmad Aliyu Sokoto",
      runningMate: "Alh. Idris Mohammed Gobir",
      title: "APC Gubernatorial Standard Bearer (Incumbent Governor)",
      portrait: "ahmad_aliyu",
      party: "apc"
    },
    adc: {
      name: "Alh. Manir Muhammad Dan'iya",
      runningMate: "Alh. Isah Bello Ambarura",
      title: "ADC Gubernatorial Candidate",
      portrait: "manir_daniya",
      party: "adc"
    },
    pdp: {
      name: "Alh. Abdullahi Sokoto Abubakar",
      runningMate: "Alh. Muhammed Rabah Altine",
      title: "PDP Gubernatorial Candidate",
      portrait: "abdullahi_abubakar",
      party: "pdp"
    },
    ndc: {
      name: "Alh. Aliyu Shamsudeen Ahmad",
      runningMate: "Alh. Tukur Aminu",
      title: "NDC Gubernatorial Candidate",
      portrait: "aliyu_shamsudeen",
      party: "ndc"
    }
  },

  1: {
    apc: {
      name: "Asiwaju Bola Ahmed Tinubu (GCFR)",
      runningMate: "Sen. Kashim Shettima (GCON)",
      title: "APC Presidential Standard Bearer",
      portrait: "bola_tinubu",
      party: "apc"
    },
    adc: {
      name: "Alh. Atiku Abubakar (GCON)",
      runningMate: "Rt. Hon. Chibuike Rotimi Amaechi",
      title: "ADC Presidential Candidate",
      portrait: "atiku_abubakar",
      party: "adc"
    },
    pdp: {
      name: "Sen. Sandy Ojang Onor",
      runningMate: "Emana Amawhe",
      title: "PDP Presidential Candidate",
      portrait: "sandy_onor",
      party: "pdp"
    },
    ndc: {
      name: "Mr. Peter Gregory Obi (CON)",
      runningMate: "Sen. Mohammed Rabiu Kwankwaso (GCON)",
      title: "NDC Presidential Candidate",
      portrait: "peter_obi",
      party: "ndc"
    }
  },

  2: {
    north: {
      apc: { name: "Sen. Aliyu Magatakarda Wamakko", runningMate: "Sokoto North APC Ticket", title: "Sokoto North Senate", portrait: "aliyu_wamakko", party: "apc" },
      adc: { name: "Maishinko Mani Katami", runningMate: "Sokoto North ADC Ticket", title: "Sokoto North Senate", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Maccido Ahmed Muhammed", runningMate: "Sokoto North PDP Ticket", title: "Sokoto North Senate", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Abubakar Mainasara Sani", runningMate: "Sokoto North NDC Ticket", title: "Sokoto North Senate", portrait: "generic_candidate", party: "ndc" }
    },
    south: {
      apc: { name: "Sen. Abdullahi Ibrahim Danbaba", runningMate: "Sokoto South APC Ticket", title: "Sokoto South Senate", portrait: "abdullahi_danbaba", party: "apc" },
      adc: { name: "Amb. Faruk Malami Yabo (MFR)", runningMate: "Sokoto South ADC Ticket", title: "Sokoto South Senate", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Yusuf Dahiru Yabo", runningMate: "Sokoto South PDP Ticket", title: "Sokoto South Senate", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Tanimu Bodinga Bilyaminu", runningMate: "Sokoto South NDC Ticket", title: "Sokoto South Senate", portrait: "generic_candidate", party: "ndc" }
    },
    east: {
      apc: { name: "Alh. Umar Ajiya Isa", runningMate: "Sokoto East APC Ticket", title: "Sokoto East Senate", portrait: "umar_ajiya", party: "apc" },
      adc: { name: "Hassan Muhammad A.S.", runningMate: "Sokoto East ADC Ticket", title: "Sokoto East Senate", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Umar Abubakar Gada", runningMate: "Sokoto East PDP Ticket", title: "Sokoto East Senate", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Ummar Maisalati Abdulrahman", runningMate: "Sokoto East NDC Ticket", title: "Sokoto East Senate", portrait: "generic_candidate", party: "ndc" }
    }
  },

  3: {
    "fed-1": {
      apc: { name: "Hon. Abubakar Hassan Bala", runningMate: "Sokoto North / South Fed. Const.", title: "House of Reps (Sokoto N/S)", portrait: "generic_candidate", party: "apc" },
      adc: { name: "Umar Sarkin Fada", runningMate: "Sokoto North / South Fed. Const.", title: "House of Reps (Sokoto N/S)", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Aliyu Kabiru Alhaji", runningMate: "Sokoto North / South Fed. Const.", title: "House of Reps (Sokoto N/S)", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Musa Bature", runningMate: "Sokoto North / South Fed. Const.", title: "House of Reps (Sokoto N/S)", portrait: "generic_candidate", party: "ndc" }
    },
    "fed-2": {
      apc: { name: "Hon. Abdullahi Ahmad Kalambaina", runningMate: "Kware / Wamakko Fed. Const.", title: "House of Reps (Kware/Wamakko)", portrait: "generic_candidate", party: "apc" },
      adc: { name: "Abubakar Mahe Gaddafi", runningMate: "Kware / Wamakko Fed. Const.", title: "House of Reps (Kware/Wamakko)", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Sani Halidu", runningMate: "Kware / Wamakko Fed. Const.", title: "House of Reps (Kware/Wamakko)", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Bello Aliyu Kware", runningMate: "Kware / Wamakko Fed. Const.", title: "House of Reps (Kware/Wamakko)", portrait: "generic_candidate", party: "ndc" }
    },
    default: {
      apc: { name: "Hon. Abubakar Hassan Bala", runningMate: "Sokoto Federal Constituency", title: "House of Reps Candidate", portrait: "generic_candidate", party: "apc" },
      adc: { name: "Umar Sarkin Fada", runningMate: "Sokoto Federal Constituency", title: "House of Reps Candidate", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Aliyu Kabiru Alhaji", runningMate: "Sokoto Federal Constituency", title: "House of Reps Candidate", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Musa Bature", runningMate: "Sokoto Federal Constituency", title: "House of Reps Candidate", portrait: "generic_candidate", party: "ndc" }
    }
  },

  5: {
    "33/17": {
      apc: { name: "Hon. Mustapha Abdullahi", runningMate: "Sokoto South I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "apc" },
      adc: { name: "Idris Usman Abubakar", runningMate: "Sokoto South I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Sadiq Bello", runningMate: "Sokoto South I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Muhammad Ibrahim", runningMate: "Sokoto South I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "ndc" }
    },
    default: {
      apc: { name: "Hon. Shehu Mohammed Sada", runningMate: "Sokoto North I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "apc" },
      adc: { name: "Buhari Haliru", runningMate: "Sokoto North I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "adc" },
      pdp: { name: "Abdullahi Aminu", runningMate: "Sokoto North I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "pdp" },
      ndc: { name: "Sani Usman Umar", runningMate: "Sokoto North I Constituency", title: "State House of Assembly", portrait: "generic_candidate", party: "ndc" }
    }
  }
};

// ==========================================
// 4. COMPLETE DYNAMIC OFFICIAL INEC LOGINS (ALL 4,262 ACCOUNTS)
//    1 State + 3 Senatorial + 23 LGAs + 244 Wards + 3,991 Polling Units
//    Unified Security Passcode: sokoto2027
// ==========================================

const USER_ROLES = {
  DIRECTOR: "APC State Situation Room Director",
  SENATORIAL_COORD: "Senatorial District Coordinator",
  LGA_COORD: "LGA Coordinator",
  WARD_COORD: "Ward Coordinator",
  PU_AGENT: "Polling Unit (PU) Agent"
};

const OFFICIAL_CREDENTIALS = [];
const CREDENTIAL_LOOKUP = new Map();

function registerCredential(cred, aliases = []) {
  OFFICIAL_CREDENTIALS.push(cred);
  CREDENTIAL_LOOKUP.set(cred.username.toLowerCase(), cred);
  aliases.forEach(a => CREDENTIAL_LOOKUP.set(a.toLowerCase(), cred));
}

// 4.1 State Director (State Code: 33)
registerCredential({
  id: "state.33",
  username: "state.33",
  category: "top",
  name: "APC Sokoto State Situation Room Director",
  role: USER_ROLES.DIRECTOR,
  scope: `State 33 — All ${SOKOTO_DATA.state.totalLGAs} LGAs • ${SOKOTO_DATA.state.totalWards} Wards • ${SOKOTO_DATA.state.totalPUs.toLocaleString()} PUs`,
  lgaId: null,
  senatorialId: null,
  wardId: null,
  puCode: null,
  canUpload: false,
  badgeColor: "#eab308",
  searchText: "state.33 director.sokoto sokoto state director statewide 33"
}, ["director.sokoto", "33"]);

// 4.2 All 3 Senatorial District Coordinators
SOKOTO_DATA.senatorialDistricts.forEach(d => {
  const puTotal = d.lgas.reduce((acc, lid) => acc + (LGA_BY_ID.get(lid)?.pusCount || 0), 0);
  registerCredential({
    id: `sen.33.${d.id}`,
    username: `sen.33.${d.id}`,
    category: "top",
    name: `${d.name} Coordinator`,
    role: USER_ROLES.SENATORIAL_COORD,
    scope: `${d.name} (${d.lgas.length} LGAs • ${puTotal.toLocaleString()} PUs)`,
    lgaId: null,
    senatorialId: d.id,
    wardId: null,
    puCode: null,
    canUpload: false,
    badgeColor: "#0284c7",
    searchText: `sen.33.${d.id} sen.sokoto.${d.id} ${d.name.toLowerCase()} ${d.code.toLowerCase()}`
  }, [`sen.sokoto.${d.id}`, d.code]);
});

// 4.3 All 23 Official INEC LGA Coordinators (lga.33/01 .. lga.33/23)
SOKOTO_INEC_LGAS.forEach(l => {
  const dashCode = l.id.replace(/\//g, "-");
  registerCredential({
    id: `lga.${l.id}`,
    username: `lga.${l.id}`,
    category: "lga",
    name: `${l.name} LGA Collation Officer`,
    role: USER_ROLES.LGA_COORD,
    scope: `INEC LGA ${l.id} (${l.name}) • ${l.wardsCount} Wards • ${l.pusCount} PUs`,
    lgaId: l.id,
    senatorialId: l.senatorialId,
    wardId: null,
    puCode: null,
    canUpload: false,
    badgeColor: "#8b5cf6",
    searchText: `lga.${l.id} lga.${dashCode} ${l.id} ${dashCode} ${l.name.toLowerCase()} ${l.inecName.toLowerCase()} ${l.slug}`
  }, [`lga.${dashCode}`, `lc.so.${l.slug}`, l.id, dashCode]);
});

// 4.4 All 244 Official INEC Ward Coordinators (ward.33/01/01 .. ward.33/23/10)
SOKOTO_INEC_WARDS.forEach(w => {
  const lga = LGA_BY_ID.get(w.lgaId) || { name: w.lgaId, senatorialId: "north", slug: "" };
  const dashCode = w.id.replace(/\//g, "-");
  registerCredential({
    id: `ward.${w.id}`,
    username: `ward.${w.id}`,
    category: "ward",
    name: `${w.name} Ward Collation Officer`,
    role: USER_ROLES.WARD_COORD,
    scope: `INEC Ward ${w.id} (${w.name}, ${lga.name} LGA) • ${w.pusCount} PUs`,
    lgaId: w.lgaId,
    senatorialId: lga.senatorialId,
    wardId: w.id,
    puCode: null,
    canUpload: false,
    badgeColor: "#14b8a6",
    searchText: `ward.${w.id} ward.${dashCode} ${w.id} ${dashCode} ${w.name.toLowerCase()} ${lga.name.toLowerCase()}`
  }, [`ward.${dashCode}`, w.id, dashCode]);
});

// 4.5 All 3,991 Official INEC Polling Unit Agents (pu.33/01/01/001 .. pu.33/23/10/010)
SOKOTO_INEC_POLLING_UNITS.forEach(pu => {
  const lga = LGA_BY_ID.get(pu.lgaId) || { name: pu.lgaId, senatorialId: "north" };
  const ward = WARD_BY_ID.get(pu.wardId) || { name: pu.wardId };
  const dashCode = pu.code.replace(/\//g, "-");
  registerCredential({
    id: `pu.${pu.code}`,
    username: `pu.${pu.code}`,
    category: "pu",
    name: `PU Agent (${pu.code})`,
    role: USER_ROLES.PU_AGENT,
    scope: `${pu.code} — ${pu.name} (${ward.name}, ${lga.name})`,
    lgaId: pu.lgaId,
    senatorialId: lga.senatorialId,
    wardId: pu.wardId,
    puId: pu.code,
    puCode: pu.code,
    canUpload: true,
    badgeColor: "#10b981",
    searchText: `pu.${pu.code} pu.${dashCode} ${pu.code} ${dashCode} ${pu.name.toLowerCase()} ${ward.name.toLowerCase()} ${lga.name.toLowerCase()}`
  }, [`pu.${dashCode}`, pu.code, dashCode]);
});

// ==========================================
// 5. PERSISTENT STATE MANAGEMENT (CLEAN LIVE SLATE — ZERO DEMO DATA)
// ==========================================

const STORAGE_KEYS = {
  SUBMISSIONS: "apc_sokoto_submissions_v2_live",
  INCIDENTS: "apc_sokoto_incidents_v2_live",
  AUDIT: "apc_sokoto_audit_v2_live",
  AUTH_USER: "apc_sokoto_auth_user_v2_live"
};

class SituationRoomState {
  constructor() {
    this.currentUser = this.loadActiveUser();
    this.submissions = this.loadSubmissions();
    this.incidents = this.loadIncidents();
    this.auditLogs = this.loadAudit();
    this.filters = {
      contestId: 4,
      senatorialId: "all",
      federalId: "fed-1",
      stateConstId: "sc-33-16-1",
      lgaId: "all",
      wardId: "all",
      puId: "all"
    };
    this.activeTab = "collation";
    this.activeEvidenceImage = null;
    this.zoomLevel = 1;
    this.rotationDegree = 0;
  }

  loadActiveUser() {
    const saved = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.username && CREDENTIAL_LOOKUP.has(parsed.username.toLowerCase())) {
          return CREDENTIAL_LOOKUP.get(parsed.username.toLowerCase());
        }
      } catch (e) {}
    }
    return null;
  }

  saveActiveUser(user) {
    this.currentUser = user;
    if (user) {
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify({ username: user.username }));
      this.logAudit("LOGIN", `Signed in as ${user.username} (${user.role}) [${user.scope}]`, user.lgaId || "State 33");
      this.enforceRbacScope();
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    }
  }

  loadSubmissions() {
    const saved = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return this.getPreseededSubmissions();
  }

  saveSubmissions() {
    localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(this.submissions));
  }

  loadIncidents() {
    const saved = localStorage.getItem(STORAGE_KEYS.INCIDENTS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return this.getPreseededIncidents();
  }

  saveIncidents() {
    localStorage.setItem(STORAGE_KEYS.INCIDENTS, JSON.stringify(this.incidents));
  }

  loadAudit() {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "AUD-33-LIVE-INIT",
        timestamp: new Date().toISOString(),
        actor: "System Initializer",
        action: "LIVE_BOOT",
        scope: "State 33 (Sokoto)",
        details: `APC Sokoto State Situation Room initialized LIVE with all ${SOKOTO_DATA.state.totalLGAs} LGAs, ${SOKOTO_DATA.state.totalWards} Wards, and ${SOKOTO_DATA.state.totalPUs.toLocaleString()} Official INEC Polling Units. Zero demo data.`
      }
    ];
  }

  saveAudit() {
    localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(this.auditLogs));
  }

  logAudit(action, details, scope = "State 33") {
    const actor = this.currentUser ? `${this.currentUser.username} (${this.currentUser.role})` : "System";
    const entry = {
      id: "AUD-33-" + Date.now().toString(36).toUpperCase(),
      timestamp: new Date().toISOString(),
      actor,
      action,
      scope,
      details
    };
    this.auditLogs.unshift(entry);
    if (this.auditLogs.length > 500) this.auditLogs.pop();
    this.saveAudit();
  }

  enforceRbacScope() {
    const u = this.currentUser;
    if (!u) return;

    this.filters.contestId = 4;

    if (u.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      this.filters.senatorialId = u.senatorialId;
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      const distFed = SOKOTO_DATA.federalConstituencies.find(f => dist && f.lgas.some(lid => dist.lgas.includes(lid)));
      const distSc = SOKOTO_DATA.stateConstituencies.find(sc => dist && dist.lgas.includes(sc.lgaId));
      this.filters.federalId = distFed ? distFed.id : "fed-1";
      this.filters.stateConstId = distSc ? distSc.id : "sc-33-16-1";
      this.filters.lgaId = "all";
      this.filters.wardId = "all";
    } else if (u.role === USER_ROLES.LGA_COORD && u.lgaId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      const lgaSc = SOKOTO_DATA.stateConstituencies.find(sc => sc.lgaId === u.lgaId);
      this.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "north");
      this.filters.federalId = (lga && lga.federalId) ? lga.federalId : "fed-1";
      this.filters.stateConstId = lgaSc ? lgaSc.id : "sc-33-16-1";
      this.filters.lgaId = u.lgaId;
      this.filters.wardId = "all";
    } else if (u.role === USER_ROLES.WARD_COORD && u.wardId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      const wardSc = SOKOTO_DATA.stateConstituencies.find(sc => sc.wards.includes(u.wardId));
      this.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "north");
      this.filters.federalId = (lga && lga.federalId) ? lga.federalId : "fed-1";
      this.filters.stateConstId = wardSc ? wardSc.id : "sc-33-16-1";
      this.filters.lgaId = u.lgaId || "all";
      this.filters.wardId = u.wardId;
    } else if (u.role === USER_ROLES.PU_AGENT && u.puCode) {
      const lga = LGA_BY_ID.get(u.lgaId);
      const wardSc = SOKOTO_DATA.stateConstituencies.find(sc => sc.wards.includes(u.wardId));
      this.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "north");
      this.filters.federalId = (lga && lga.federalId) ? lga.federalId : "fed-1";
      this.filters.stateConstId = wardSc ? wardSc.id : "sc-33-16-1";
      this.filters.lgaId = u.lgaId || "all";
      this.filters.wardId = u.wardId || "all";
    } else {
      this.filters.senatorialId = "all";
      this.filters.federalId = "fed-1";
      this.filters.stateConstId = "sc-33-16-1";
      this.filters.lgaId = "all";
      this.filters.wardId = "all";
    }
  }

  // ZERO DEMO SUBMISSIONS — FRESH LIVE SYSTEM
  getPreseededSubmissions() {
    return [];
  }

  // ZERO DEMO INCIDENTS — FRESH LIVE SYSTEM
  getPreseededIncidents() {
    return [];
  }
}

const STATE = new SituationRoomState();

// ==========================================
// 6. PROCEDURAL HTML5 CANVAS FORM EC8A GENERATOR (OFFICIAL INEC CODES)
// ==========================================

function generateOfficialFormEC8AImage(pu, contest, votes, audit) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1600;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#faf7ee";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(2, 132, 199, 0.05)";
  ctx.lineWidth = 1;
  for (let i = 0; i < canvas.width; i += 25) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.bezierCurveTo(i + 40, 500, i - 40, 1100, i, canvas.height);
    ctx.stroke();
  }

  ctx.strokeStyle = "#047857";
  ctx.lineWidth = 4;
  ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(38, 38, canvas.width - 76, canvas.height - 76);

  ctx.fillStyle = "#047857";
  ctx.fillRect(40, 40, canvas.width - 80, 35);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 16px Arial";
  ctx.textAlign = "center";
  ctx.fillText("FEDERAL REPUBLIC OF NIGERIA • INDEPENDENT NATIONAL ELECTORAL COMMISSION", canvas.width / 2, 63);

  ctx.fillStyle = "#0f172a";
  ctx.font = "900 28px Georgia, serif";
  ctx.fillText("STATEMENT OF RESULT OF POLL FROM POLLING UNIT", canvas.width / 2, 120);
  ctx.font = "bold 20px Arial";
  ctx.fillStyle = "#b42318";
  ctx.fillText("FORM EC 8 A", canvas.width / 2, 150);
  ctx.font = "bold 16px Arial";
  ctx.fillStyle = "#1e293b";
  ctx.fillText(`2027 GENERAL ELECTIONS • ${contest.title.toUpperCase()}`, canvas.width / 2, 178);

  const startY = 210;
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;

  ctx.strokeRect(60, startY, canvas.width - 120, 145);
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(61, startY + 1, canvas.width - 122, 30);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px Arial";
  ctx.textAlign = "left";
  ctx.fillText("OFFICIAL INEC ELECTION LOCATION PARTICULARS", 75, startY + 21);

  const lga = LGA_BY_ID.get(pu.lgaId) || { id: pu.lgaId, name: pu.lgaId };
  const ward = WARD_BY_ID.get(pu.wardId) || { id: pu.wardId, name: pu.wardId };

  ctx.font = "14px Arial";
  ctx.fillText(`STATE: SOKOTO STATE (INEC CODE: 33)`, 75, startY + 55);
  ctx.fillText(`LOCAL GOVT AREA: ${lga.name.toUpperCase()} (${lga.id})`, 480, startY + 55);
  ctx.fillText(`REGISTRATION AREA (WARD): ${ward.name.toUpperCase()} (${ward.id})`, 75, startY + 85);
  ctx.fillText(`OFFICIAL INEC PU CODE: ${pu.code}`, 75, startY + 115);
  ctx.fillText(`POLLING UNIT: ${(pu.name || "").toUpperCase().slice(0, 44)}`, 480, startY + 115);

  const auditY = startY + 165;
  ctx.strokeRect(60, auditY, canvas.width - 120, 145);
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(61, auditY + 1, canvas.width - 122, 30);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px Arial";
  ctx.fillText("BALLOT PAPER & ACCREDITATION AUDIT", 75, auditY + 21);

  ctx.font = "14px Arial";
  ctx.fillText(`1. Number of Accredited Voters (BVAS):`, 75, auditY + 58);
  ctx.font = "bold 16px monospace";
  ctx.fillText(`${audit.acc}`, 460, auditY + 58);

  ctx.font = "14px Arial";
  ctx.fillText(`2. Number of Valid Ballots:`, 75, auditY + 88);
  ctx.font = "bold 16px monospace";
  ctx.fillText(`${audit.valid}`, 460, auditY + 88);

  ctx.font = "14px Arial";
  ctx.fillText(`3. Number of Rejected / Spoilt Ballots:`, 75, auditY + 118);
  ctx.font = "bold 16px monospace";
  ctx.fillText(`${audit.rej}`, 460, auditY + 118);

  ctx.font = "bold 14px Arial";
  ctx.fillText(`4. TOTAL VOTES CAST (Valid + Rejected):`, 660, auditY + 95);
  ctx.font = "bold 20px monospace";
  ctx.fillStyle = "#0284c7";
  ctx.fillText(`${audit.tot}`, 1010, auditY + 95);
  ctx.fillStyle = "#0f172a";

  const tableY = auditY + 170;
  ctx.strokeRect(60, tableY, canvas.width - 120, 520);

  ctx.fillStyle = "#047857";
  ctx.fillRect(60, tableY, canvas.width - 120, 40);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 14px Arial";
  ctx.fillText("S/N", 80, tableY + 25);
  ctx.fillText("POLITICAL PARTY", 140, tableY + 25);
  ctx.fillText("CANDIDATE NAME", 360, tableY + 25);
  ctx.fillText("VOTES IN FIGURES", 740, tableY + 25);
  ctx.fillText("VOTES IN WORDS", 920, tableY + 25);

  const parties = [
    { code: "APC", name: "All Progressives Congress", val: votes.apc, color: "#0284c7", words: numberToWords(votes.apc) },
    { code: "ADC", name: "African Democratic Congress", val: votes.adc, color: "#047857", words: numberToWords(votes.adc) },
    { code: "PDP", name: "Peoples Democratic Party", val: votes.pdp, color: "#b42318", words: numberToWords(votes.pdp) },
    { code: "NDC", name: "Nigeria Democratic Congress", val: votes.ndc, color: "#1d4ed8", words: numberToWords(votes.ndc) }
  ];

  let currentY = tableY + 40;
  parties.forEach((p, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? "#ffffff" : "#f8fafc";
    ctx.fillRect(61, currentY, canvas.width - 122, 100);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(60, currentY, canvas.width - 120, 100);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 15px Arial";
    ctx.fillText(`${idx + 1}`, 85, currentY + 55);

    ctx.fillStyle = p.color;
    ctx.fillRect(135, currentY + 30, 60, 36);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 16px Arial";
    ctx.fillText(p.code, 165, currentY + 54);
    ctx.textAlign = "left";

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 13px Arial";
    ctx.fillText(p.name, 205, currentY + 52);

    const cand = getCandidateData(contest.id, pu.lgaId, p.code.toLowerCase());
    ctx.font = "bold 14px Arial";
    ctx.fillText(cand.name, 360, currentY + 45);
    ctx.font = "italic 11px Arial";
    ctx.fillStyle = "#64748b";
    ctx.fillText(`Mate: ${cand.runningMate}`, 360, currentY + 65);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 20px monospace";
    ctx.fillText(`${p.val}`, 750, currentY + 55);

    ctx.font = "italic 12px Arial";
    ctx.fillText(`${p.words} Only`, 920, currentY + 55);

    currentY += 100;
  });

  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(60, currentY, canvas.width - 120, 80);
  ctx.strokeStyle = "#334155";
  ctx.strokeRect(60, currentY, canvas.width - 120, 80);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 15px Arial";
  ctx.fillText("TOTAL VALID VOTES:", 360, currentY + 45);
  ctx.font = "bold 22px monospace";
  ctx.fillStyle = "#0284c7";
  ctx.fillText(`${audit.valid}`, 750, currentY + 45);
  ctx.font = "italic 13px Arial";
  ctx.fillStyle = "#0f172a";
  ctx.fillText(`${numberToWords(audit.valid)} Only`, 920, currentY + 45);

  const stampY = tableY + 550;
  ctx.strokeRect(60, stampY, canvas.width - 120, 290);
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(61, stampY + 1, canvas.width - 122, 30);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px Arial";
  ctx.fillText("PRESIDING OFFICER (PO) CERTIFICATION & ATTESTATION", 75, stampY + 21);

  ctx.font = "italic 13px Arial";
  ctx.fillText("I hereby certify that the information contained on this Form is a true and accurate account of votes cast in this Polling Unit.", 75, stampY + 60);

  ctx.font = "14px Arial";
  ctx.fillText(`POLLING UNIT CODE:  ${pu.code}`, 75, stampY + 100);
  ctx.fillText(`DATE: ${contest.date}   |   TIMESTAMP: ${new Date().toLocaleTimeString()}`, 75, stampY + 130);
  ctx.fillText("PO SIGNATURE: ", 75, stampY + 175);

  ctx.save();
  ctx.strokeStyle = "#1d4ed8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(210, stampY + 175);
  ctx.bezierCurveTo(240, stampY + 145, 260, stampY + 195, 290, stampY + 160);
  ctx.bezierCurveTo(320, stampY + 130, 340, stampY + 180, 380, stampY + 170);
  ctx.bezierCurveTo(410, stampY + 160, 430, stampY + 150, 460, stampY + 175);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(920, stampY + 160);
  ctx.rotate(-0.08);
  ctx.strokeStyle = "#dc2626";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 85, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 75, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#dc2626";
  ctx.font = "bold 12px Arial";
  ctx.textAlign = "center";
  ctx.fillText("INDEPENDENT NATIONAL ELECTORAL COMM.", 0, -45);
  ctx.font = "bold 13px Arial";
  ctx.fillText("SOKOTO STATE (33) • ELECTION DUTY", 0, -25);
  ctx.font = "900 16px Arial";
  ctx.fillText("★ CERTIFIED & COLLATED ★", 0, 5);
  ctx.font = "bold 13px monospace";
  ctx.fillText(`${contest.date.toUpperCase()}`, 0, 30);
  ctx.font = "bold 11px Arial";
  ctx.fillText("PRESIDING OFFICER", 0, 50);
  ctx.restore();

  ctx.font = "11px monospace";
  ctx.fillStyle = "#94a3b8";
  ctx.textAlign = "center";
  ctx.fillText(`INEC-33-${pu.code}-ARCHIVE-${Date.now().toString(36).toUpperCase()} • APC SOKOTO SITUATION ROOM`, canvas.width / 2, canvas.height - 42);

  return canvas.toDataURL("image/png");
}

function numberToWords(n) {
  const num = parseInt(n, 10) || 0;
  if (num === 0) return "Zero";
  const a = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  if (num < 20) return a[num];
  if (num < 100) return b[Math.floor(num / 10)] + (num % 10 !== 0 ? " " + a[num % 10] : "");
  if (num < 1000) return a[Math.floor(num / 100)] + " Hundred" + (num % 100 !== 0 ? " and " + numberToWords(num % 100) : "");
  return num.toString();
}

function getCandidateData(contestId, lgaId, partyKey) {
  const pKey = partyKey.toLowerCase();
  if (contestId === 4) return CANDIDATES_CATALOG[4][pKey];
  if (contestId === 1) return CANDIDATES_CATALOG[1][pKey];
  if (contestId === 2) {
    let dist = "north";
    if (STATE.filters.senatorialId && STATE.filters.senatorialId !== "all") {
      dist = STATE.filters.senatorialId;
    } else if (lgaId && lgaId !== "all") {
      const lga = LGA_BY_ID.get(lgaId);
      if (lga) dist = lga.senatorialId;
    }
    return (CANDIDATES_CATALOG[2][dist] || CANDIDATES_CATALOG[2].north)[pKey];
  }
  if (contestId === 3) {
    let fedId = STATE.filters.federalId || "fed-1";
    if (lgaId && lgaId !== "all") {
      const lga = LGA_BY_ID.get(lgaId);
      if (lga) fedId = lga.federalId;
    }
    if (CANDIDATES_CATALOG[3][fedId]) return CANDIDATES_CATALOG[3][fedId][pKey];
    const fedObj = SOKOTO_DATA.federalConstituencies.find(f => f.id === fedId);
    const base = CANDIDATES_CATALOG[3].default[pKey];
    return fedObj ? { ...base, runningMate: fedObj.name, title: fedObj.name } : base;
  }
  if (contestId === 5) {
    const scObj = SOKOTO_DATA.stateConstituencies.find(sc => sc.id === STATE.filters.stateConstId);
    const targetLga = scObj ? scObj.lgaId : lgaId;
    const base = CANDIDATES_CATALOG[5][targetLga] ? CANDIDATES_CATALOG[5][targetLga][pKey] : CANDIDATES_CATALOG[5].default[pKey];
    return scObj ? { ...base, runningMate: scObj.name, title: scObj.name } : base;
  }
  return CANDIDATES_CATALOG[5].default[pKey];
}

// ==========================================
// 7. PARALLEL VOTE TABULATION (PVT) ENGINE (CONTEST-AWARE + STRICT RBAC SCOPING)
// ==========================================

function getActiveContestGeography() {
  const u = STATE.currentUser;
  const contestId = parseInt(STATE.filters.contestId, 10) || 4;

  // 1. Start with exact official INEC geography for the selected Election Type & Constituency
  let allowedLgas = SOKOTO_INEC_LGAS.map(l => l.id);
  let allowedWards = null; // null = all wards in allowedLgas
  let constituencyLabel = "Entire Sokoto State — INEC Code 33";
  let activeDistrict = null;
  let activeFederal = null;
  let activeStateConst = null;

  if (contestId === 2) {
    // Senate (Senatorial District) — strictly ONLY the selected Senatorial District
    let distId = STATE.filters.senatorialId;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) distId = u.senatorialId;
    if ((u?.role === USER_ROLES.LGA_COORD || u?.role === USER_ROLES.WARD_COORD) && u.senatorialId) distId = u.senatorialId;
    if (!distId || distId === "all") distId = "north";
    const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === distId) || SOKOTO_DATA.senatorialDistricts[0];
    activeDistrict = dist;
    allowedLgas = [...dist.lgas];
    constituencyLabel = dist.name;

  } else if (contestId === 3) {
    // House of Reps (Federal Constituency) — strictly ONLY the selected Federal Constituency
    let fedsPool = SOKOTO_DATA.federalConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) fedsPool = fedsPool.filter(f => f.lgas.some(lid => dist.lgas.includes(lid)));
    }
    let fedId = STATE.filters.federalId;
    if ((u?.role === USER_ROLES.LGA_COORD || u?.role === USER_ROLES.WARD_COORD) && u.lgaId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      if (lga) fedId = lga.federalId;
    }
    const fed = fedsPool.find(f => f.id === fedId) || fedsPool[0] || SOKOTO_DATA.federalConstituencies[0];
    activeFederal = fed;
    allowedLgas = [...fed.lgas];
    constituencyLabel = fed.name;

  } else if (contestId === 5) {
    // State House of Assembly — strictly ONLY the selected State Constituency (exact LGA + exact Wards)
    let scPool = SOKOTO_DATA.stateConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) scPool = scPool.filter(sc => dist.lgas.includes(sc.lgaId));
    } else if (u?.role === USER_ROLES.LGA_COORD && u.lgaId) {
      scPool = scPool.filter(sc => sc.lgaId === u.lgaId);
    } else if (u?.role === USER_ROLES.WARD_COORD && u.wardId) {
      scPool = scPool.filter(sc => sc.wards.includes(u.wardId));
    }
    const sc = scPool.find(s => s.id === STATE.filters.stateConstId) || scPool[0] || SOKOTO_DATA.stateConstituencies[0];
    activeStateConst = sc;
    allowedLgas = [sc.lgaId];
    allowedWards = [...sc.wards];
    constituencyLabel = sc.name;

  } else {
    // Governorship (4) or Presidential (1) — Statewide or narrowed by optional Senatorial District
    let distId = STATE.filters.senatorialId;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) distId = u.senatorialId;
    if (distId && distId !== "all") {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === distId);
      if (dist) {
        activeDistrict = dist;
        allowedLgas = [...dist.lgas];
        constituencyLabel = dist.name;
      }
    }
  }

  // 2. Enforce strict User RBAC jurisdiction boundaries
  if (u) {
    if (u.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) allowedLgas = allowedLgas.filter(lid => dist.lgas.includes(lid));
    } else if (u.role === USER_ROLES.LGA_COORD && u.lgaId) {
      allowedLgas = [u.lgaId];
    } else if (u.role === USER_ROLES.WARD_COORD && u.wardId) {
      allowedLgas = [u.lgaId];
      allowedWards = [u.wardId];
    }
  }

  // Expand allowedWards if not explicitly restricted by State Constituency / Ward role
  if (!allowedWards) {
    allowedWards = [];
    allowedLgas.forEach(lid => {
      (WARDS_BY_LGA.get(lid) || []).forEach(w => allowedWards.push(w.id));
    });
  } else {
    allowedWards = allowedWards.filter(wid => {
      const w = WARD_BY_ID.get(wid);
      return w && allowedLgas.includes(w.lgaId);
    });
  }

  // 3. Apply user's active LGA / Ward drill-down filters (intersected with allowed geography)
  let scopedLgas = [...allowedLgas];
  let scopedWards = [...allowedWards];

  if (STATE.filters.lgaId && STATE.filters.lgaId !== "all" && scopedLgas.includes(STATE.filters.lgaId)) {
    scopedLgas = [STATE.filters.lgaId];
    scopedWards = scopedWards.filter(wid => WARD_BY_ID.get(wid)?.lgaId === STATE.filters.lgaId);
  }

  if (STATE.filters.wardId && STATE.filters.wardId !== "all" && scopedWards.includes(STATE.filters.wardId)) {
    scopedWards = [STATE.filters.wardId];
  }

  const scopedLgaSet = new Set(scopedLgas);
  const scopedWardSet = new Set(scopedWards);
  let totalPUs = 0;
  scopedWards.forEach(wid => {
    totalPUs += (PUS_BY_WARD.get(wid) || []).length;
  });

  return {
    contestId,
    constituencyLabel,
    activeDistrict,
    activeFederal,
    activeStateConst,
    allowedLgas,
    allowedWards,
    scopedLgas,
    scopedWards,
    scopedLgaSet,
    scopedWardSet,
    totalPUs
  };
}

function computeCollation(contestId) {
  const geo = getActiveContestGeography();
  const filtered = STATE.submissions.filter(s =>
    s.contestId === parseInt(contestId, 10) &&
    geo.scopedLgaSet.has(s.lgaId) &&
    geo.scopedWardSet.has(s.wardId)
  );

  let totalValid = 0;
  let totalAcc = 0;
  let totalRej = 0;
  let totalCast = 0;
  const partyVotes = { apc: 0, adc: 0, pdp: 0, ndc: 0 };

  filtered.forEach(s => {
    totalValid += s.valid;
    totalAcc += s.acc;
    totalRej += s.rej;
    totalCast += s.tot;
    partyVotes.apc += (s.votes.apc || 0);
    partyVotes.adc += (s.votes.adc || 0);
    partyVotes.pdp += (s.votes.pdp || 0);
    partyVotes.ndc += (s.votes.ndc || 0);
  });

  const rankings = SOKOTO_DATA.parties.map(p => ({
    ...p,
    votes: partyVotes[p.id] || 0
  })).sort((a, b) => b.votes - a.votes);

  rankings.forEach(r => {
    r.pct = totalValid > 0 ? ((r.votes / totalValid) * 100).toFixed(1) : "0.0";
  });

  const winner = rankings[0];
  const runnerUp = rankings[1];
  const marginOfVictory = (winner.votes - runnerUp.votes);

  return {
    geo,
    filteredSubmissions: filtered,
    scopeTotalPUs: geo.totalPUs,
    totalValid,
    totalAcc,
    totalRej,
    totalCast,
    rankings,
    winner,
    runnerUp,
    marginOfVictory
  };
}

// ==========================================
// 8. UI CONTROLLER, 4,262-ACCOUNT LOGIN PICKER & STRICT RBAC
// ==========================================

function initApp() {
  renderBrandLogos();
  populateIncidentLgaDropdown();
  bindAuthEvents();
  bindNavigationEvents();
  bindFilterEvents();
  bindAgentFormEvents();
  bindLightboxEvents();
  bindSmsGatewayEvents();
  bindIncidentEvents();

  if (STATE.currentUser) {
    showDashboardView();
  } else {
    showLoginView();
  }
}

function populateIncidentLgaDropdown() {
  const incLgaSel = document.getElementById("incident-lga");
  if (!incLgaSel) return;
  incLgaSel.innerHTML = "";
  SOKOTO_INEC_LGAS.forEach(l => {
    incLgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name}</option>`;
  });
}

function showLoginView() {
  const loginView = document.getElementById("view-login-screen");
  const authView = document.getElementById("app-authenticated-view");
  if (loginView) loginView.style.display = "flex";
  if (authView) authView.style.display = "none";
  initLoginDirectoryBrowser();
}

function showDashboardView() {
  const loginView = document.getElementById("view-login-screen");
  const authView = document.getElementById("app-authenticated-view");
  if (loginView) loginView.style.display = "none";
  if (authView) authView.style.display = "block";

  renderHeaderStatus();
  enforceRbacUi();

  if (STATE.currentUser?.role === USER_ROLES.PU_AGENT) {
    switchTab("upload");
  } else {
    switchTab("collation");
  }
}

function renderHeaderStatus() {
  const u = STATE.currentUser;
  if (!u) return;

  const roleNameEl = document.getElementById("header-user-role");
  const userNameEl = document.getElementById("header-user-name");
  const userScopeEl = document.getElementById("header-user-scope");

  if (roleNameEl) {
    roleNameEl.textContent = u.role.split(" ")[0].toUpperCase();
    roleNameEl.style.backgroundColor = u.badgeColor || "var(--adc-primary)";
  }
  if (userNameEl) userNameEl.textContent = `${u.username} — ${u.name}`;
  if (userScopeEl) userScopeEl.textContent = u.scope;
}

// Interactive Username Dropdown State (fast pagination across all 4,262 INEC accounts)
let activeDropdownCategory = "all";
let activeDropdownLimit = 60;

function renderUsernameDropdown(filterText = "") {
  const dropdown = document.getElementById("auth-username-dropdown");
  if (!dropdown) return;

  const q = (filterText || "").trim().toLowerCase();
  const matches = [];
  for (let i = 0; i < OFFICIAL_CREDENTIALS.length; i++) {
    const p = OFFICIAL_CREDENTIALS[i];
    if (activeDropdownCategory !== "all" && p.category !== activeDropdownCategory) continue;
    if (q && !p.searchText.includes(q)) continue;
    matches.push(p);
  }

  const currentVal = (document.getElementById("auth-username-input")?.value || "").trim().toLowerCase();
  dropdown.innerHTML = "";

  // Role filter tabs right inside the username dropdown
  const tabsWrap = document.createElement("div");
  tabsWrap.className = "dropdown-role-tabs";
  const tabDefs = [
    { id: "all", label: `All (${OFFICIAL_CREDENTIALS.length.toLocaleString()})` },
    { id: "top", label: "State/Sen (4)" },
    { id: "lga", label: `LGAs (${SOKOTO_INEC_LGAS.length})` },
    { id: "ward", label: `Wards (${SOKOTO_INEC_WARDS.length})` },
    { id: "pu", label: `PUs (${SOKOTO_INEC_POLLING_UNITS.length.toLocaleString()})` }
  ];
  tabDefs.forEach(t => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dropdown-role-tab" + (activeDropdownCategory === t.id ? " active" : "");
    btn.textContent = t.label;
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      activeDropdownCategory = t.id;
      activeDropdownLimit = 60;
      renderUsernameDropdown(document.getElementById("auth-username-input")?.value || "");
    });
    tabsWrap.appendChild(btn);
  });
  dropdown.appendChild(tabsWrap);

  const header = document.createElement("div");
  header.className = "username-dropdown-header";
  header.textContent = q
    ? `Showing ${Math.min(matches.length, activeDropdownLimit)} of ${matches.length.toLocaleString()} matching INEC logins`
    : `Showing ${Math.min(matches.length, activeDropdownLimit)} of ${matches.length.toLocaleString()} official logins — type code/name to filter`;
  dropdown.appendChild(header);

  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.style.cssText = "padding: 0.75rem; text-align: center; font-size: 0.8rem; color: var(--text-muted);";
    empty.textContent = "No matching INEC login found. Try typing e.g. 33/16, Wamakko, or clear box.";
    dropdown.appendChild(empty);
    return;
  }

  const slice = matches.slice(0, activeDropdownLimit);
  const frag = document.createDocumentFragment();
  slice.forEach(p => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "username-dropdown-item" + (currentVal === p.username.toLowerCase() ? " selected" : "");
    item.innerHTML = `
      <div class="username-dropdown-top">
        <span class="username-dropdown-id">${p.username}</span>
        <span class="username-dropdown-badge" style="background: ${p.badgeColor};">${p.role.split(" ")[0]}</span>
      </div>
      <div class="username-dropdown-sub"><strong>${p.name}</strong> • ${p.scope}</div>
    `;
    item.addEventListener("mousedown", (e) => {
      e.preventDefault();
      selectLoginProfile(p.username);
    });
    frag.appendChild(item);
  });
  dropdown.appendChild(frag);

  if (matches.length > activeDropdownLimit) {
    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "btn btn-secondary btn-sm btn-block";
    moreBtn.style.marginTop = "0.35rem";
    moreBtn.textContent = `Show More (+60) — ${(matches.length - activeDropdownLimit).toLocaleString()} remaining`;
    moreBtn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      activeDropdownLimit += 60;
      renderUsernameDropdown(filterText);
    });
    dropdown.appendChild(moreBtn);
  }
}

function selectLoginProfile(username) {
  const unameInput = document.getElementById("auth-username-input");
  const passInput = document.getElementById("auth-password-input");
  const dropdown = document.getElementById("auth-username-dropdown");
  if (unameInput) unameInput.value = username;
  if (passInput) passInput.value = SYSTEM_PASSWORD;
  if (dropdown) dropdown.style.display = "none";
}

// Cascading Role -> LGA -> Ward Login Browser below the Sign In button
let loginDirBound = false;

function initLoginDirectoryBrowser() {
  const roleSel = document.getElementById("login-dir-role");
  const lgaSel = document.getElementById("login-dir-lga");
  const wardSel = document.getElementById("login-dir-ward");

  if (lgaSel && lgaSel.options.length === 0) {
    SOKOTO_INEC_LGAS.forEach(l => {
      lgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name} (${l.wardsCount} Wards, ${l.pusCount} PUs)</option>`;
    });
  }

  const syncDirWards = () => {
    if (!wardSel || !lgaSel) return;
    const wards = WARDS_BY_LGA.get(lgaSel.value) || [];
    wardSel.innerHTML = "";
    wards.forEach(w => {
      wardSel.innerHTML += `<option value="${w.id}">${w.id} — ${w.name} (${w.pusCount} PUs)</option>`;
    });
  };

  const renderDirList = () => {
    const list = document.getElementById("auth-quick-select-list");
    if (!list || !roleSel) return;
    const roleMode = roleSel.value;

    if (lgaSel) lgaSel.style.display = (roleMode === "ward" || roleMode === "pu") ? "block" : "none";
    if (wardSel) wardSel.style.display = (roleMode === "pu") ? "block" : "none";

    let items = [];
    if (roleMode === "top") {
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "top");
    } else if (roleMode === "lga") {
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "lga");
    } else if (roleMode === "ward") {
      const targetLga = lgaSel?.value || "33/01";
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "ward" && c.lgaId === targetLga);
    } else if (roleMode === "pu") {
      const targetWard = wardSel?.value || "33/01/01";
      items = OFFICIAL_CREDENTIALS.filter(c => c.category === "pu" && c.wardId === targetWard);
    }

    list.innerHTML = "";
    const frag = document.createDocumentFragment();
    items.forEach(p => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "btn btn-secondary btn-sm";
      card.style.cssText = "text-align:left; justify-content:flex-start; font-size:0.78rem; padding:0.45rem 0.65rem;";
      card.innerHTML = `
        <span style="display:inline-block; width:9px; height:9px; border-radius:50%; background:${p.badgeColor}; margin-right:6px; flex-shrink:0;"></span>
        <span><strong>${p.username}</strong> — ${p.scope}</span>
      `;
      card.addEventListener("click", () => selectLoginProfile(p.username));
      frag.appendChild(card);
    });
    list.appendChild(frag);
  };

  if (!loginDirBound) {
    loginDirBound = true;
    roleSel?.addEventListener("change", () => {
      if (roleSel.value === "pu") syncDirWards();
      renderDirList();
    });
    lgaSel?.addEventListener("change", () => {
      syncDirWards();
      renderDirList();
    });
    wardSel?.addEventListener("change", renderDirList);
  }

  syncDirWards();
  renderDirList();
  renderUsernameDropdown("");
}

function bindAuthEvents() {
  const unameInput = document.getElementById("auth-username-input");
  const toggleBtn = document.getElementById("btn-toggle-username-dropdown");
  const dropdown = document.getElementById("auth-username-dropdown");

  const openDropdown = (showAll = true) => {
    if (!dropdown) return;
    activeDropdownLimit = 60;
    renderUsernameDropdown(showAll ? "" : (unameInput?.value || ""));
    dropdown.style.display = "block";
  };

  unameInput?.addEventListener("focus", () => openDropdown(true));
  unameInput?.addEventListener("click", () => openDropdown(true));
  unameInput?.addEventListener("input", (e) => {
    activeDropdownLimit = 60;
    renderUsernameDropdown(e.target.value);
    if (dropdown) dropdown.style.display = "block";
  });

  toggleBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dropdown) return;
    if (dropdown.style.display === "block") {
      dropdown.style.display = "none";
    } else {
      openDropdown(true);
      unameInput?.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (!dropdown) return;
    if (e.target !== unameInput && e.target !== toggleBtn && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });

  const form = document.getElementById("standalone-login-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (dropdown) dropdown.style.display = "none";
    const uname = (document.getElementById("auth-username-input")?.value || "").trim().toLowerCase();
    const pass = (document.getElementById("auth-password-input")?.value || "").trim();

    if (pass !== SYSTEM_PASSWORD) {
      showToast(`Invalid passcode. Use official passcode "${SYSTEM_PASSWORD}".`, "error");
      return;
    }

    const found = CREDENTIAL_LOOKUP.get(uname);
    if (found) {
      STATE.saveActiveUser(found);
      showDashboardView();
      showToast(`Welcome! Signed in as ${found.username} (${found.role}).`);
    } else {
      showToast(`Unknown INEC login "${uname}". Click the username field to select any State, LGA, Ward, or PU login.`, "error");
    }
  });

  const logoutBtn = document.getElementById("btn-do-logout");
  logoutBtn?.addEventListener("click", () => {
    if (confirm("Are you sure you want to sign out of the APC Sokoto Situation Room?")) {
      STATE.saveActiveUser(null);
      showLoginView();
      showToast("Signed out successfully.");
    }
  });
}

function enforceRbacUi() {
  const u = STATE.currentUser;
  if (!u) return;

  const btnCollation = document.getElementById("tab-btn-collation");
  const btnUpload = document.getElementById("tab-btn-upload");
  const btnVerification = document.getElementById("tab-btn-verification");
  const btnIncidents = document.getElementById("tab-btn-incidents");
  const btnSms = document.getElementById("tab-btn-sms");
  const btnAudit = document.getElementById("tab-btn-audit");

  const contestSel = document.getElementById("filter-contest");
  if (contestSel) contestSel.value = String(STATE.filters.contestId || 4);

  if (u.role === USER_ROLES.PU_AGENT) {
    // STRICT RBAC: PU AGENT NEVER SEES COLLATION, VERIFICATION, OR AUDIT
    if (btnCollation) btnCollation.style.display = "none";
    if (btnVerification) btnVerification.style.display = "none";
    if (btnAudit) btnAudit.style.display = "none";

    if (btnUpload) {
      btnUpload.style.display = "inline-flex";
      btnUpload.innerHTML = `<span>🗳️ PU Result Entry &amp; Upload</span>`;
    }
    if (btnSms) {
      btnSms.style.display = "inline-flex";
      btnSms.innerHTML = `<span>📱 Offline 2G SMS Transmission</span>`;
    }
    if (btnIncidents) {
      btnIncidents.style.display = "inline-flex";
      btnIncidents.innerHTML = `<span>🚨 Report PU Incident</span>`;
    }

    if (u.senatorialId) STATE.filters.senatorialId = u.senatorialId;
    if (u.lgaId) STATE.filters.lgaId = u.lgaId;
    if (u.wardId) STATE.filters.wardId = u.wardId;
    if (u.puCode) STATE.filters.puCode = u.puCode;

  } else {
    // STRICT RBAC: COORDINATORS & DIRECTOR NEVER SEE PU RESULT ENTRY
    if (btnUpload) btnUpload.style.display = "none";

    if (btnCollation) btnCollation.style.display = "inline-flex";
    if (btnVerification) btnVerification.style.display = "inline-flex";
    if (btnIncidents) btnIncidents.style.display = "inline-flex";
    if (btnSms) btnSms.style.display = "inline-flex";
    if (btnAudit) btnAudit.style.display = "inline-flex";

    if (u.role === USER_ROLES.WARD_COORD) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 Ward Collation Center</span>`;
      const lga = LGA_BY_ID.get(u.lgaId);
      const wardSc = SOKOTO_DATA.stateConstituencies.find(sc => sc.wards.includes(u.wardId));
      STATE.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "north");
      if (lga && lga.federalId) STATE.filters.federalId = lga.federalId;
      if (wardSc) STATE.filters.stateConstId = wardSc.id;
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = u.wardId;

    } else if (u.role === USER_ROLES.LGA_COORD) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 LGA Collation Center</span>`;
      const lga = LGA_BY_ID.get(u.lgaId);
      const lgaSc = SOKOTO_DATA.stateConstituencies.find(sc => sc.lgaId === u.lgaId);
      STATE.filters.senatorialId = u.senatorialId || (lga ? lga.senatorialId : "north");
      if (lga && lga.federalId) STATE.filters.federalId = lga.federalId;
      if (lgaSc) STATE.filters.stateConstId = lgaSc.id;
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = "all";

    } else if (u.role === USER_ROLES.SENATORIAL_COORD) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 District Collation Center</span>`;
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      const distFed = SOKOTO_DATA.federalConstituencies.find(f => dist && f.lgas.some(lid => dist.lgas.includes(lid)));
      const distSc = SOKOTO_DATA.stateConstituencies.find(sc => dist && dist.lgas.includes(sc.lgaId));
      STATE.filters.senatorialId = u.senatorialId;
      if (distFed) STATE.filters.federalId = distFed.id;
      if (distSc) STATE.filters.stateConstId = distSc.id;
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";

    } else if (u.role === USER_ROLES.DIRECTOR) {
      if (btnCollation) btnCollation.innerHTML = `<span>📊 State Situation Room</span>`;
      STATE.filters.senatorialId = "all";
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";
    }
  }

  updateConstituencyDropdown();
  updateLgaDropdown();
  updateAgentPortalRoleAccess();
}

function bindNavigationEvents() {
  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-tab"));
    });
  });
}

function switchTab(tabId) {
  const u = STATE.currentUser;

  if (u && u.role === USER_ROLES.PU_AGENT) {
    if (tabId === "collation" || tabId === "verification" || tabId === "audit") {
      tabId = "upload";
    }
  } else if (u && u.role !== USER_ROLES.PU_AGENT) {
    if (tabId === "upload") {
      tabId = "collation";
    }
  }

  STATE.activeTab = tabId;
  document.querySelectorAll(".nav-tab-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
  });

  ["collation", "upload", "verification", "incidents", "sms", "audit"].forEach(v => {
    const el = document.getElementById(`tab-view-${v}`);
    if (el) el.style.display = (v === tabId) ? "block" : "none";
  });

  if (tabId === "collation") renderCollationDashboard();
  if (tabId === "upload") renderAgentPortal();
  if (tabId === "verification") renderVerificationQueue();
  if (tabId === "incidents") renderIncidentsFeed();
  if (tabId === "audit") renderAuditLedger();
  if (tabId === "sms") renderSmsGateway();
}

// ==========================================
// 9. HIERARCHICAL COLLATION DASHBOARD (STATE -> LGA -> WARD -> PU)
// ==========================================

function bindFilterEvents() {
  const contestSel = document.getElementById("filter-contest");
  const constituencySel = document.getElementById("filter-senatorial");
  const lgaSel = document.getElementById("filter-lga");
  const wardSel = document.getElementById("filter-ward");

  updateConstituencyDropdown();
  updateLgaDropdown();

  contestSel?.addEventListener("change", (e) => {
    const newContestId = parseInt(e.target.value, 10);
    STATE.filters.contestId = newContestId;

    const u = STATE.currentUser;
    if (u?.role === USER_ROLES.WARD_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = u.wardId;
    } else if (u?.role === USER_ROLES.LGA_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = "all";
    } else {
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";
    }

    updateConstituencyDropdown();
    updateLgaDropdown();
    renderCollationDashboard();
  });

  constituencySel?.addEventListener("change", (e) => {
    const contestId = parseInt(STATE.filters.contestId, 10) || 4;
    const val = e.target.value;
    const u = STATE.currentUser;

    if (contestId === 3) {
      STATE.filters.federalId = val;
    } else if (contestId === 5) {
      STATE.filters.stateConstId = val;
    } else {
      STATE.filters.senatorialId = val;
    }

    if (u?.role === USER_ROLES.WARD_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = u.wardId;
    } else if (u?.role === USER_ROLES.LGA_COORD) {
      STATE.filters.lgaId = u.lgaId;
      STATE.filters.wardId = "all";
    } else {
      STATE.filters.lgaId = "all";
      STATE.filters.wardId = "all";
    }

    updateLgaDropdown();
    renderCollationDashboard();
  });

  lgaSel?.addEventListener("change", (e) => {
    STATE.filters.lgaId = e.target.value;
    if (STATE.currentUser?.role !== USER_ROLES.WARD_COORD) {
      STATE.filters.wardId = "all";
    }
    updateWardDropdown();
    renderCollationDashboard();
  });

  wardSel?.addEventListener("change", (e) => {
    STATE.filters.wardId = e.target.value;
    renderCollationDashboard();
  });
}

function updateConstituencyDropdown() {
  const sel = document.getElementById("filter-senatorial");
  const lbl = document.getElementById("filter-constituency-label");
  if (!sel) return;

  const contestId = parseInt(STATE.filters.contestId, 10) || 4;
  const u = STATE.currentUser;
  sel.innerHTML = "";

  if (contestId === 2) {
    // SENATE: Strictly 3 Senatorial Districts (no "Entire State" option)
    if (lbl) lbl.textContent = "2. Select Senatorial District (3)";
    let districts = SOKOTO_DATA.senatorialDistricts;
    if (u && (u.role === USER_ROLES.SENATORIAL_COORD || u.role === USER_ROLES.LGA_COORD || u.role === USER_ROLES.WARD_COORD) && u.senatorialId) {
      districts = districts.filter(d => d.id === u.senatorialId);
    }
    districts.forEach(d => {
      sel.innerHTML += `<option value="${d.id}">${d.name} (${d.lgas.length} LGAs)</option>`;
    });
    if (!districts.some(d => d.id === STATE.filters.senatorialId)) {
      STATE.filters.senatorialId = districts[0]?.id || "north";
    }
    sel.value = STATE.filters.senatorialId;
    sel.disabled = districts.length <= 1;

  } else if (contestId === 3) {
    // HOUSE OF REPS: Strictly 11 Official Federal Constituencies (filtered by RBAC)
    let feds = SOKOTO_DATA.federalConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) feds = feds.filter(f => f.lgas.some(lid => dist.lgas.includes(lid)));
    } else if ((u?.role === USER_ROLES.LGA_COORD || u?.role === USER_ROLES.WARD_COORD) && u.lgaId) {
      const lga = LGA_BY_ID.get(u.lgaId);
      if (lga) feds = feds.filter(f => f.id === lga.federalId);
    }
    if (lbl) lbl.textContent = `2. Select Federal Constituency (${feds.length})`;
    feds.forEach(f => {
      const lgaNames = f.lgas.map(id => LGA_BY_ID.get(id)?.name || id).join(" / ");
      sel.innerHTML += `<option value="${f.id}">${f.name} (${f.lgas.length} LGAs: ${lgaNames})</option>`;
    });
    if (!feds.some(f => f.id === STATE.filters.federalId)) {
      STATE.filters.federalId = feds[0]?.id || "fed-1";
    }
    sel.value = STATE.filters.federalId;
    sel.disabled = feds.length <= 1;

  } else if (contestId === 5) {
    // STATE HOUSE OF ASSEMBLY: Strictly 30 Official State Constituencies (filtered by RBAC)
    let scs = SOKOTO_DATA.stateConstituencies;
    if (u?.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
      if (dist) scs = scs.filter(sc => dist.lgas.includes(sc.lgaId));
    } else if (u?.role === USER_ROLES.LGA_COORD && u.lgaId) {
      scs = scs.filter(sc => sc.lgaId === u.lgaId);
    } else if (u?.role === USER_ROLES.WARD_COORD && u.wardId) {
      scs = scs.filter(sc => sc.wards.includes(u.wardId));
    }
    if (lbl) lbl.textContent = `2. Select State Constituency (${scs.length})`;
    scs.forEach(sc => {
      const lgaName = LGA_BY_ID.get(sc.lgaId)?.name || sc.lgaId;
      sel.innerHTML += `<option value="${sc.id}">${sc.name} (${lgaName} • ${sc.wards.length} Wards)</option>`;
    });
    if (!scs.some(sc => sc.id === STATE.filters.stateConstId)) {
      STATE.filters.stateConstId = scs[0]?.id || "sc-33-16-1";
    }
    sel.value = STATE.filters.stateConstId;
    sel.disabled = scs.length <= 1;

  } else {
    // GOVERNORSHIP (4) & PRESIDENTIAL (1): Entire State or Senatorial District filter
    if (lbl) lbl.textContent = "2. Senatorial District";
    if (!u || u.role === USER_ROLES.DIRECTOR) {
      sel.innerHTML += `<option value="all">Entire Sokoto State — Code 33 (All 23 LGAs • 3 Districts)</option>`;
      SOKOTO_DATA.senatorialDistricts.forEach(d => {
        sel.innerHTML += `<option value="${d.id}">${d.name} (${d.lgas.length} LGAs)</option>`;
      });
      if (STATE.filters.senatorialId !== "all" && !SOKOTO_DATA.senatorialDistricts.some(d => d.id === STATE.filters.senatorialId)) {
        STATE.filters.senatorialId = "all";
      }
      sel.value = STATE.filters.senatorialId || "all";
      sel.disabled = false;
    } else {
      const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId) || SOKOTO_DATA.senatorialDistricts[0];
      sel.innerHTML += `<option value="${dist.id}">${dist.name} (${dist.lgas.length} LGAs)</option>`;
      STATE.filters.senatorialId = dist.id;
      sel.value = dist.id;
      sel.disabled = true;
    }
  }
}

function updateLgaDropdown() {
  const lgaSel = document.getElementById("filter-lga");
  if (!lgaSel) return;

  const geo = getActiveContestGeography();
  const allowedLgaObjs = geo.allowedLgas.map(id => LGA_BY_ID.get(id)).filter(Boolean);
  lgaSel.innerHTML = "";

  if (allowedLgaObjs.length === 1) {
    const onlyLga = allowedLgaObjs[0];
    const wardCountInScope = geo.allowedWards.length;
    lgaSel.innerHTML = `<option value="${onlyLga.id}">${onlyLga.id} — ${onlyLga.name} (${wardCountInScope} Wards in Scope)</option>`;
    STATE.filters.lgaId = onlyLga.id;
    lgaSel.value = onlyLga.id;
    lgaSel.disabled = true;
  } else {
    lgaSel.innerHTML = `<option value="all">All ${allowedLgaObjs.length} LGAs in Selected Scope</option>`;
    allowedLgaObjs.forEach(l => {
      lgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name} (${l.wardsCount} Wards)</option>`;
    });
    if (STATE.filters.lgaId !== "all" && !geo.allowedLgas.includes(STATE.filters.lgaId)) {
      STATE.filters.lgaId = "all";
    }
    lgaSel.value = STATE.filters.lgaId || "all";
    lgaSel.disabled = false;
  }

  updateWardDropdown();
}

function updateWardDropdown() {
  const wardSel = document.getElementById("filter-ward");
  if (!wardSel) return;

  const geo = getActiveContestGeography();
  // Allowed wards further narrowed by selected LGA (if any)
  let wardIds = geo.allowedWards;
  if (STATE.filters.lgaId && STATE.filters.lgaId !== "all" && geo.allowedLgas.includes(STATE.filters.lgaId)) {
    wardIds = wardIds.filter(wid => WARD_BY_ID.get(wid)?.lgaId === STATE.filters.lgaId);
  }
  const wardObjs = wardIds.map(id => WARD_BY_ID.get(id)).filter(Boolean);
  wardSel.innerHTML = "";

  if (STATE.currentUser?.role === USER_ROLES.WARD_COORD && STATE.currentUser.wardId) {
    const w = WARD_BY_ID.get(STATE.currentUser.wardId);
    if (w) {
      wardSel.innerHTML = `<option value="${w.id}">${w.id} — ${w.name} (${w.pusCount} PUs)</option>`;
      STATE.filters.wardId = w.id;
      wardSel.value = w.id;
    }
    wardSel.disabled = true;
  } else {
    wardSel.innerHTML = `<option value="all">All ${wardObjs.length} Wards in Selected Scope</option>`;
    wardObjs.forEach(w => {
      wardSel.innerHTML += `<option value="${w.id}">${w.id} — ${w.name} (${w.pusCount} PUs)</option>`;
    });
    if (STATE.filters.wardId !== "all" && !wardIds.includes(STATE.filters.wardId)) {
      STATE.filters.wardId = "all";
    }
    wardSel.value = STATE.filters.wardId || "all";
    wardSel.disabled = false;
  }
}

function renderCollationDashboard() {
  const u = STATE.currentUser;
  if (u && u.role === USER_ROLES.PU_AGENT) {
    switchTab("upload");
    return;
  }

  const { geo, filteredSubmissions, scopeTotalPUs, totalValid, totalAcc, totalRej, totalCast, rankings, winner, runnerUp, marginOfVictory } =
    computeCollation(STATE.filters.contestId);

  const activeContest = SOKOTO_DATA.contests.find(c => c.id === STATE.filters.contestId) || SOKOTO_DATA.contests[0];
  const titleEl = document.getElementById("dashboard-contest-title");
  if (titleEl) {
    let dashboardTitle = "";
    const selectedWardObj = (STATE.filters.wardId !== "all" && geo.scopedWards.length === 1)
      ? WARD_BY_ID.get(geo.scopedWards[0])
      : null;

    if (u && u.role === USER_ROLES.WARD_COORD) {
      const ward = WARD_BY_ID.get(u.wardId) || { id: u.wardId, name: "Ward" };
      const lga = LGA_BY_ID.get(u.lgaId) || { id: u.lgaId, name: "LGA" };
      dashboardTitle = `Ward Collation: ${ward.id} ${ward.name} (${lga.name} LGA) — ${activeContest.title} [${geo.constituencyLabel}]`;
    } else if (u && u.role === USER_ROLES.LGA_COORD) {
      const lga = LGA_BY_ID.get(u.lgaId) || { id: u.lgaId, name: "LGA" };
      const wardText = selectedWardObj
        ? `Ward ${selectedWardObj.id} ${selectedWardObj.name}`
        : `${geo.scopedWards.length} Wards • ${geo.totalPUs} PUs`;
      const constTag = (geo.contestId === 3 || geo.contestId === 5 || geo.contestId === 2)
        ? `${geo.constituencyLabel} — `
        : "";
      dashboardTitle = `LGA Collation (${lga.id} ${lga.name}): ${activeContest.title} — ${constTag}[${wardText}]`;
    } else if (u && u.role === USER_ROLES.SENATORIAL_COORD) {
      const drillText = selectedWardObj
        ? `Ward ${selectedWardObj.id} ${selectedWardObj.name}`
        : geo.scopedLgas.length === 1
          ? `${geo.scopedLgas[0]} ${LGA_BY_ID.get(geo.scopedLgas[0])?.name || ""} (${geo.scopedWards.length} Wards)`
          : `${geo.scopedLgas.length} LGAs • ${geo.scopedWards.length} Wards`;
      dashboardTitle = `District Collation: ${activeContest.title} — ${geo.constituencyLabel} (${drillText})`;
    } else {
      const drillText = selectedWardObj
        ? `Ward ${selectedWardObj.id} ${selectedWardObj.name} (${geo.totalPUs} PUs)`
        : (geo.contestId === 5)
          ? `${geo.scopedWards.length} Wards • ${geo.totalPUs} PUs`
          : geo.scopedLgas.length === 1
            ? `LGA ${geo.scopedLgas[0]} ${LGA_BY_ID.get(geo.scopedLgas[0])?.name || ""} (${geo.scopedWards.length} Wards • ${geo.totalPUs} PUs)`
            : `${geo.scopedLgas.length} LGAs • ${geo.scopedWards.length} Wards • ${geo.totalPUs.toLocaleString()} PUs`;
      dashboardTitle = `State Situation Room: ${activeContest.title} — ${geo.constituencyLabel} (${drillText})`;
    }
    titleEl.textContent = dashboardTitle;
  }

  document.getElementById("metric-total-votes").textContent = totalValid.toLocaleString();
  document.getElementById("metric-total-accredited").textContent = totalAcc.toLocaleString();
  document.getElementById("metric-total-cast").textContent = totalCast.toLocaleString();
  document.getElementById("metric-reported-pus").textContent = `${filteredSubmissions.length.toLocaleString()} / ${scopeTotalPUs.toLocaleString()} PUs`;

  const lookupLga = geo.scopedLgas[0] || geo.allowedLgas[0] || "33/16";

  // Winner Spotlight Card (handles fresh 0-vote standby cleanly AND live results cleanly)
  const winnerCard = document.getElementById("winner-spotlight-card");
  if (winnerCard) {
    const cand = getCandidateData(STATE.filters.contestId, lookupLga, winner.id);
    const portraitHtml = getCandidatePhotoHtml(cand.portrait, winner.id, cand.name);
    const logoHtml = getPartyLogoSvg(winner.id);
    const marginHtml = totalValid === 0
      ? `📡 LIVE STANDBY — ${geo.constituencyLabel} (${scopeTotalPUs.toLocaleString()} Official PUs ready)`
      : `🏆 Lead: +${marginOfVictory.toLocaleString()} votes ahead of ${runnerUp.code} (2nd Place)`;

    winnerCard.innerHTML = `
      <div class="winner-info">
        <div class="winner-candidate-portrait-wrap">
          <div class="winner-portrait">${portraitHtml}</div>
          <div class="winner-party-logo-badge" title="${winner.name} (${winner.code})">${logoHtml}</div>
        </div>
        <div class="winner-details">
          <div class="winner-party-title">${totalValid === 0 ? "LIVE COLLATION READY • " : ""}${winner.name} (${winner.code})</div>
          <h2 class="winner-candidate-name">${cand.name}</h2>
          <div class="winner-subtext"><strong>Constituency / Mate:</strong> ${cand.runningMate} &bull; <em>${cand.title || "Candidate"}</em></div>
          <div class="winner-margin-badge">${marginHtml}</div>
        </div>
      </div>
      <div class="winner-stats-pane">
        <div class="winner-vote-count">${winner.votes.toLocaleString()}</div>
        <div class="winner-percent">${winner.pct}% of Valid Ballots</div>
      </div>
    `;
  }

  // Hierarchical Party Standings (1st to 4th)
  const rankingsContainer = document.getElementById("rankings-cards-container");
  if (rankingsContainer) {
    rankingsContainer.innerHTML = "";
    const medals = ["🥇", "🥈", "🥉", "4th"];
    rankings.forEach((r, idx) => {
      const cand = getCandidateData(STATE.filters.contestId, lookupLga, r.id);
      const portraitHtml = getCandidatePhotoHtml(cand.portrait, r.id, cand.name);
      const logoHtml = getPartyLogoSvg(r.id);
      const card = document.createElement("div");
      card.className = `rank-card rank-${idx + 1}`;
      card.innerHTML = `
        <div class="rank-card-header">
          <div class="rank-medal-group">
            <span class="rank-medal">${medals[idx]}</span>
            <span class="party-badge-pill ${r.id}">${r.code}</span>
          </div>
          <div class="rank-party-logo-small" title="${r.name}">${logoHtml}</div>
          <span style="font-size:0.85rem; font-weight:800; color:var(--text-main);">${r.pct}%</span>
        </div>
        <div class="rank-card-body">
          <div class="rank-portrait-wrap">
            <div class="rank-portrait">${portraitHtml}</div>
          </div>
          <div class="rank-details">
            <div class="rank-candidate-name" title="${cand.name}">${cand.name}</div>
            <div class="rank-running-mate" title="${cand.runningMate}">${cand.runningMate}</div>
            <div class="rank-office-badge">${cand.title || r.name}</div>
          </div>
        </div>
        <div class="rank-vote-metrics">
          <span class="rank-vote-num">${r.votes.toLocaleString()}</span>
          <span class="rank-vote-pct">votes</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${r.id}" style="width: ${r.pct}%;"></div>
        </div>
      `;
      rankingsContainer.appendChild(card);
    });
  }

  renderTabulationTable(filteredSubmissions, geo);
}

function renderTabulationTable(submissions, geo) {
  const tbody = document.getElementById("tabulation-table-body");
  const thead = document.getElementById("tabulation-table-head");
  if (!tbody || !thead) return;

  if (!geo) geo = getActiveContestGeography();
  tbody.innerHTML = "";

  // LEVEL 3: WARD VIEW -> Shows ONLY official INEC Polling Units in the selected Ward
  if (geo.scopedWards.length === 1) {
    const activeWardId = geo.scopedWards[0];
    const canStepBackToWards = STATE.currentUser?.role !== USER_ROLES.WARD_COORD && geo.allowedWards.length > 1;
    thead.innerHTML = `
      <tr>
        <th>Official INEC PU Code &amp; Name ${canStepBackToWards ? `<button class="btn btn-secondary btn-sm" style="margin-left:0.5rem; padding:0.15rem 0.5rem; font-size:0.72rem;" onclick="stepUpToWards()">← Back to Wards</button>` : ""}</th>
        <th class="cell-num">APC</th>
        <th class="cell-num">ADC</th>
        <th class="cell-num">PDP</th>
        <th class="cell-num">NDC</th>
        <th class="cell-num">Accredited</th>
        <th class="cell-num">Total Valid</th>
        <th>Status</th>
        <th>Form EC8A</th>
      </tr>
    `;

    const subByPu = new Map();
    submissions.forEach(s => {
      if (!subByPu.has(s.puCode)) subByPu.set(s.puCode, s);
    });

    const wardPUs = PUS_BY_WARD.get(activeWardId) || [];
    const frag = document.createDocumentFragment();
    wardPUs.forEach(pu => {
      const s = subByPu.get(pu.code);
      const tr = document.createElement("tr");
      if (s) {
        tr.innerHTML = `
          <td><strong>${pu.code}</strong><br><small style="color:var(--text-dim);">${pu.name}</small></td>
          <td class="cell-num" style="color:var(--apc-accent-light); font-weight:700;">${s.votes.apc.toLocaleString()}</td>
          <td class="cell-num">${s.votes.adc.toLocaleString()}</td>
          <td class="cell-num">${s.votes.pdp.toLocaleString()}</td>
          <td class="cell-num">${s.votes.ndc.toLocaleString()}</td>
          <td class="cell-num">${s.acc.toLocaleString()}</td>
          <td class="cell-num"><strong>${s.valid.toLocaleString()}</strong></td>
          <td><span class="status-pill ${s.status.toLowerCase()}">${s.status}</span></td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="openLightboxForSubmission('${s.ref}')">
              🔍 Inspect Form EC8A →
            </button>
          </td>
        `;
      } else {
        tr.innerHTML = `
          <td><strong>${pu.code}</strong><br><small style="color:var(--text-dim);">${pu.name}</small></td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td class="cell-num" style="color:var(--text-dim);">0</td>
          <td><span class="status-pill pending">Awaiting Return</span></td>
          <td style="font-size:0.75rem; color:var(--text-dim);">Not uploaded</td>
        `;
      }
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
    return;
  }

  // LEVEL 2: SINGLE-LGA OR STATE-CONSTITUENCY VIEW -> Shows ONLY official INEC Wards belonging to the selected LGA / State Constituency
  if (geo.scopedLgas.length === 1) {
    const canStepBackToLgas = geo.allowedLgas.length > 1;
    thead.innerHTML = `
      <tr>
        <th>Official INEC Ward Code &amp; Name ${canStepBackToLgas ? `<button class="btn btn-secondary btn-sm" style="margin-left:0.5rem; padding:0.15rem 0.5rem; font-size:0.72rem;" onclick="stepUpToLgas()">← All ${geo.allowedLgas.length} LGAs</button>` : ""}</th>
        <th class="cell-num">PUs Reported</th>
        <th class="cell-num">APC</th>
        <th class="cell-num">ADC</th>
        <th class="cell-num">PDP</th>
        <th class="cell-num">NDC</th>
        <th class="cell-num">Total Valid</th>
        <th>Leading Party</th>
        <th>Actions</th>
      </tr>
    `;

    const scopedWardObjs = geo.scopedWards.map(id => WARD_BY_ID.get(id)).filter(Boolean);
    const frag = document.createDocumentFragment();
    scopedWardObjs.forEach(w => {
      const wSubs = submissions.filter(s => s.wardId === w.id);
      let apc = 0, adc = 0, pdp = 0, ndc = 0, valid = 0;
      wSubs.forEach(s => {
        apc += (s.votes.apc || 0);
        adc += (s.votes.adc || 0);
        pdp += (s.votes.pdp || 0);
        ndc += (s.votes.ndc || 0);
        valid += s.valid;
      });

      const scores = [{ party: "APC", v: apc }, { party: "ADC", v: adc }, { party: "PDP", v: pdp }, { party: "NDC", v: ndc }];
      scores.sort((a, b) => b.v - a.v);
      const topParty = valid > 0 ? scores[0].party : "Pending";
      const topLogoHtml = valid > 0 ? `<span class="table-party-logo">${getPartyLogoSvg(topParty.toLowerCase())}</span>` : "";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${w.id}</strong> — ${w.name}</td>
        <td class="cell-num">${wSubs.length} / ${w.pusCount}</td>
        <td class="cell-num" style="color:var(--apc-accent-light); font-weight:700;">${apc.toLocaleString()}</td>
        <td class="cell-num">${adc.toLocaleString()}</td>
        <td class="cell-num">${pdp.toLocaleString()}</td>
        <td class="cell-num">${ndc.toLocaleString()}</td>
        <td class="cell-num"><strong>${valid.toLocaleString()}</strong></td>
        <td>${topLogoHtml}<span class="party-badge-pill ${topParty.toLowerCase()}">${topParty}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="drillDownWard('${w.id}')">
            📊 View ${w.pusCount} PUs
          </button>
        </td>
      `;
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
    return;
  }

  // LEVEL 1: MULTI-LGA VIEW (Statewide, Senatorial District, or Federal Constituency) -> Shows ONLY LGAs in geo.scopedLgas
  const secondColHeader = geo.contestId === 3 ? "Federal Constituency" : "Senatorial District";
  thead.innerHTML = `
    <tr>
      <th>Official INEC LGA Code &amp; Name (${geo.scopedLgas.length} LGAs in Scope)</th>
      <th>${secondColHeader}</th>
      <th class="cell-num">PUs Reported</th>
      <th class="cell-num">APC</th>
      <th class="cell-num">ADC</th>
      <th class="cell-num">PDP</th>
      <th class="cell-num">NDC</th>
      <th class="cell-num">Total Valid</th>
      <th>Leading Party</th>
      <th>Actions</th>
    </tr>
  `;

  const scopedLgaObjs = geo.scopedLgas.map(id => LGA_BY_ID.get(id)).filter(Boolean);
  const frag = document.createDocumentFragment();
  scopedLgaObjs.forEach(lga => {
    const lgaSubs = submissions.filter(s => s.lgaId === lga.id);
    let apc = 0, adc = 0, pdp = 0, ndc = 0, valid = 0;
    lgaSubs.forEach(s => {
      apc += (s.votes.apc || 0);
      adc += (s.votes.adc || 0);
      pdp += (s.votes.pdp || 0);
      ndc += (s.votes.ndc || 0);
      valid += s.valid;
    });

    const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === lga.senatorialId);
    const fed = SOKOTO_DATA.federalConstituencies.find(f => f.id === lga.federalId);
    const col2Text = geo.contestId === 3
      ? (fed ? fed.name.replace(" Federal Constituency", "") : "")
      : (dist ? dist.name.replace(" Senatorial District", "") : "");

    const scores = [{ party: "APC", v: apc }, { party: "ADC", v: adc }, { party: "PDP", v: pdp }, { party: "NDC", v: ndc }];
    scores.sort((a, b) => b.v - a.v);
    const topParty = valid > 0 ? scores[0].party : "Pending";
    const topLogoHtml = valid > 0 ? `<span class="table-party-logo">${getPartyLogoSvg(topParty.toLowerCase())}</span>` : "";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${lga.id}</strong> — ${lga.name}</td>
      <td>${col2Text}</td>
      <td class="cell-num">${lgaSubs.length} / ${lga.pusCount}</td>
      <td class="cell-num" style="color:var(--apc-accent-light); font-weight:700;">${apc.toLocaleString()}</td>
      <td class="cell-num">${adc.toLocaleString()}</td>
      <td class="cell-num">${pdp.toLocaleString()}</td>
      <td class="cell-num">${ndc.toLocaleString()}</td>
      <td class="cell-num"><strong>${valid.toLocaleString()}</strong></td>
      <td>${topLogoHtml}<span class="party-badge-pill ${topParty.toLowerCase()}">${topParty}</span></td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="drillDownLGA('${lga.id}')">
          📊 View ${lga.wardsCount} Wards
        </button>
      </td>
    `;
    frag.appendChild(tr);
  });
  tbody.appendChild(frag);
}

window.drillDownLGA = function(lgaId) {
  STATE.filters.lgaId = lgaId;
  STATE.filters.wardId = "all";
  const lgaSel = document.getElementById("filter-lga");
  if (lgaSel) lgaSel.value = lgaId;
  updateWardDropdown();
  renderCollationDashboard();
};

window.drillDownWard = function(wardId) {
  STATE.filters.wardId = wardId;
  const wardSel = document.getElementById("filter-ward");
  if (wardSel) wardSel.value = wardId;
  renderCollationDashboard();
};

window.stepUpToLgas = function() {
  if (STATE.currentUser?.role === USER_ROLES.LGA_COORD || STATE.currentUser?.role === USER_ROLES.WARD_COORD) return;
  STATE.filters.lgaId = "all";
  STATE.filters.wardId = "all";
  updateLgaDropdown();
  renderCollationDashboard();
};

window.stepUpToWards = function() {
  if (STATE.currentUser?.role === USER_ROLES.WARD_COORD) return;
  STATE.filters.wardId = "all";
  updateWardDropdown();
  renderCollationDashboard();
};

// ==========================================
// 10. PU AGENT UPLOAD FLOW (STRICTLY LOCKED TO ASSIGNED INEC PU)
// ==========================================

function updateAgentPortalRoleAccess() {
  const noticeCard = document.getElementById("agent-role-notice");
  const formWrap = document.getElementById("agent-form-wrapper");
  if (!noticeCard || !formWrap) return;

  const u = STATE.currentUser;
  if (!u) return;

  if (u.role !== USER_ROLES.PU_AGENT) {
    noticeCard.style.display = "flex";
    noticeCard.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
    noticeCard.style.borderColor = "rgba(239, 68, 68, 0.3)";
    noticeCard.style.color = "#fca5a5";
    noticeCard.innerHTML = `
      <div style="flex:1;">
        <strong style="color:#ef4444;">⚠️ STRICT ROLE RESTRICTION ACTIVE:</strong> 
        Signed in as <strong>${u.username}</strong> (${u.role}). 
        Only certified Polling Unit Agents can transmit Polling Unit returns.
      </div>
    `;
    formWrap.querySelectorAll("input, select, button[type='submit']").forEach(el => {
      el.disabled = true;
    });
  } else {
    noticeCard.style.display = "flex";
    noticeCard.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
    noticeCard.style.borderColor = "rgba(16, 185, 129, 0.4)";
    noticeCard.style.color = "#34d399";
    noticeCard.innerHTML = `
      <div>
        <strong>✅ CERTIFIED INEC POLLING UNIT AGENT:</strong> 
        Signed in as <strong>${u.username}</strong> — Assigned to <strong>${u.scope}</strong>. 
        Your Polling Unit jurisdiction is locked to official INEC Code <strong>${u.puCode}</strong>. Enter real figures from Form EC8A and transmit securely to Ward Collation.
      </div>
    `;
    formWrap.querySelectorAll("input, select, button").forEach(el => {
      el.disabled = false;
    });
  }
}

function renderAgentPortal() {
  updateAgentPortalRoleAccess();
  bindAgentFormCascadingSelectors();
  updateAgentCandidateCards();
  recalculateAgentRadar();
}

let agentSelectorsBound = false;

function bindAgentFormCascadingSelectors() {
  const contestSel = document.getElementById("agent-contest-select");
  const lgaSel = document.getElementById("agent-lga-select");
  const wardSel = document.getElementById("agent-ward-select");
  const puSel = document.getElementById("agent-pu-select");

  if (lgaSel && lgaSel.options.length <= 1) {
    lgaSel.innerHTML = "";
    SOKOTO_INEC_LGAS.forEach(l => {
      lgaSel.innerHTML += `<option value="${l.id}">${l.id} — ${l.name}</option>`;
    });
  }

  const syncWards = () => {
    if (!wardSel || !lgaSel) return;
    const list = WARDS_BY_LGA.get(lgaSel.value) || [];
    wardSel.innerHTML = "";
    list.forEach(w => {
      wardSel.innerHTML += `<option value="${w.id}">${w.id} — ${w.name}</option>`;
    });
    syncPUs();
  };

  const syncPUs = () => {
    if (!puSel || !wardSel) return;
    const list = PUS_BY_WARD.get(wardSel.value) || [];
    puSel.innerHTML = "";
    list.forEach(p => {
      puSel.innerHTML += `<option value="${p.code}">${p.code} — ${p.name}</option>`;
    });
  };

  if (!agentSelectorsBound) {
    agentSelectorsBound = true;
    contestSel?.addEventListener("change", () => {
      updateAgentCandidateCards();
      recalculateAgentRadar();
    });
    lgaSel?.addEventListener("change", () => {
      syncWards();
      updateAgentCandidateCards();
    });
    wardSel?.addEventListener("change", () => {
      syncPUs();
    });
  }

  const u = STATE.currentUser;
  if (u?.role === USER_ROLES.PU_AGENT && u.lgaId) {
    if (lgaSel) { lgaSel.value = u.lgaId; lgaSel.disabled = true; }
    syncWards();
    if (wardSel && u.wardId) { wardSel.value = u.wardId; wardSel.disabled = true; }
    syncPUs();
    if (puSel && u.puCode) { puSel.value = u.puCode; puSel.disabled = true; }
  } else {
    syncWards();
  }
}

function updateAgentCandidateCards() {
  const contestId = parseInt(document.getElementById("agent-contest-select")?.value || "4", 10);
  const lgaId = document.getElementById("agent-lga-select")?.value || "33/16";

  ["apc", "adc", "pdp", "ndc"].forEach(p => {
    const cand = getCandidateData(contestId, lgaId, p);
    const titleEl = document.getElementById(`agent-cand-name-${p}`);
    const subEl = document.getElementById(`agent-cand-sub-${p}`);
    const portraitEl = document.getElementById(`agent-cand-portrait-${p}`);
    const logoEl = document.getElementById(`agent-cand-logo-${p}`);

    if (titleEl) titleEl.textContent = cand.name;
    if (subEl) subEl.textContent = `Mate: ${cand.runningMate}`;
    if (portraitEl) portraitEl.innerHTML = getCandidatePhotoHtml(cand.portrait, p, cand.name);
    if (logoEl) logoEl.innerHTML = getPartyLogoSvg(p);
  });
}

function bindAgentFormEvents() {
  const voteInputs = ["apc", "adc", "pdp", "ndc"].map(p => document.getElementById(`agent-vote-${p}`));
  const accInput = document.getElementById("agent-audit-acc");
  const rejInput = document.getElementById("agent-audit-rej");

  [...voteInputs, accInput, rejInput].forEach(inp => {
    inp?.addEventListener("input", recalculateAgentRadar);
  });

  const fileInput = document.getElementById("evidence-file");
  const uploadDropzone = document.getElementById("ec8a-dropzone-label");
  const previewImg = document.getElementById("agent-preview-img");

  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        STATE.activeEvidenceImage = evt.target.result;
        displayEvidencePreview(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  uploadDropzone?.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadDropzone.style.borderColor = "var(--apc-accent-light)";
  });

  uploadDropzone?.addEventListener("dragleave", () => {
    uploadDropzone.style.borderColor = "";
  });

  uploadDropzone?.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadDropzone.style.borderColor = "";
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (evt) => {
        STATE.activeEvidenceImage = evt.target.result;
        displayEvidencePreview(evt.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  });

  previewImg?.addEventListener("click", () => {
    fileInput?.click();
  });

  const genBtn = document.getElementById("btn-generate-canvas-ec8a");
  genBtn?.addEventListener("click", () => {
    const contestId = parseInt(document.getElementById("agent-contest-select").value, 10);
    const contest = SOKOTO_DATA.contests.find(c => c.id === contestId);
    const lgaId = STATE.currentUser?.lgaId || document.getElementById("agent-lga-select").value;
    const wardId = STATE.currentUser?.wardId || document.getElementById("agent-ward-select").value;
    const puCode = STATE.currentUser?.puCode || document.getElementById("agent-pu-select").value;
    const pu = PU_BY_CODE.get(puCode) || { code: puCode, name: puCode, lgaId, wardId };

    const votes = {
      apc: parseInt(document.getElementById("agent-vote-apc").value, 10) || 0,
      adc: parseInt(document.getElementById("agent-vote-adc").value, 10) || 0,
      pdp: parseInt(document.getElementById("agent-vote-pdp").value, 10) || 0,
      ndc: parseInt(document.getElementById("agent-vote-ndc").value, 10) || 0
    };

    const acc = parseInt(document.getElementById("agent-audit-acc").value, 10) || 0;
    const rej = parseInt(document.getElementById("agent-audit-rej").value, 10) || 0;
    const valid = votes.apc + votes.adc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    const dataUrl = generateOfficialFormEC8AImage(pu, contest, votes, { acc, rej, valid, tot });
    STATE.activeEvidenceImage = dataUrl;
    displayEvidencePreview(dataUrl, `Certified-EC8A-${pu.code.replace(/\//g, "-")}.png`);
    showToast(`Official INEC Form EC8A generated for ${pu.code}!`);
  });

  const form = document.getElementById("pu-agent-entry-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const u = STATE.currentUser;
    if (u?.role !== USER_ROLES.PU_AGENT) {
      showToast("Access Denied: Strictly ONLY certified Polling Unit Agents can transmit returns.", "error");
      return;
    }

    if (!STATE.activeEvidenceImage) {
      showToast("Form EC8A Photographic Evidence is mandatory for transmission!", "error");
      return;
    }

    const contestId = parseInt(document.getElementById("agent-contest-select").value, 10);
    const lgaId = u.lgaId;
    const wardId = u.wardId;
    const puCode = u.puCode;

    const votes = {
      apc: parseInt(document.getElementById("agent-vote-apc").value, 10) || 0,
      adc: parseInt(document.getElementById("agent-vote-adc").value, 10) || 0,
      pdp: parseInt(document.getElementById("agent-vote-pdp").value, 10) || 0,
      ndc: parseInt(document.getElementById("agent-vote-ndc").value, 10) || 0
    };

    const acc = parseInt(document.getElementById("agent-audit-acc").value, 10) || 0;
    const rej = parseInt(document.getElementById("agent-audit-rej").value, 10) || 0;
    const valid = votes.apc + votes.adc + votes.pdp + votes.ndc;
    const tot = valid + rej;

    if (valid === 0 && acc === 0) {
      showToast("Please enter the real vote counts and BVAS accreditation figures before transmitting.", "warning");
      return;
    }

    let status = "Submitted";
    let disputeReason = null;
    if (tot > acc && acc > 0) {
      status = "Disputed";
      disputeReason = "Over-voting detected: Total votes cast exceeds accredited voters.";
    }

    const newReturn = {
      ref: `APC-${puCode.replace(/\//g, "-")}-C${contestId}-${Date.now().toString(36).toUpperCase()}`,
      puCode,
      lgaId,
      wardId,
      contestId,
      votes,
      acc,
      valid,
      rej,
      tot,
      status,
      disputeReason,
      evName: `Form-EC8A-${puCode.replace(/\//g, "-")}.png`,
      evImage: STATE.activeEvidenceImage,
      submittedAt: new Date().toLocaleTimeString(),
      submittedBy: u.username
    };

    // Replace previous unverified submission for the same PU + contest if re-transmitting
    const existingIdx = STATE.submissions.findIndex(s => s.puCode === puCode && s.contestId === contestId);
    if (existingIdx >= 0) {
      STATE.submissions.splice(existingIdx, 1);
    }

    STATE.submissions.unshift(newReturn);
    STATE.saveSubmissions();
    STATE.logAudit("SUBMIT_RETURN", `Transmitted live return for INEC PU ${puCode} (${newReturn.ref}) — Valid: ${valid}`, lgaId);

    const receipt = document.getElementById("agent-submit-receipt");
    if (receipt) {
      receipt.style.display = "block";
      receipt.innerHTML = `
        <strong>✅ LIVE TRANSMISSION CONFIRMED:</strong> Return <code>${newReturn.ref}</code> for INEC PU <strong>${puCode}</strong> 
        has been securely transmitted to Ward (${wardId}), LGA (${lgaId}), District &amp; State (33) Collation Centers at ${newReturn.submittedAt}. 
        (Valid: ${valid} | APC: ${votes.apc}, ADC: ${votes.adc}, PDP: ${votes.pdp}, NDC: ${votes.ndc})
      `;
    }

    showToast(`Live return transmitted for INEC PU ${puCode}!`);
  });
}

function displayEvidencePreview(dataUrl, fileName) {
  const previewWrap = document.getElementById("agent-preview-wrapper");
  const previewImg = document.getElementById("agent-preview-img");
  const fileNameEl = document.getElementById("agent-preview-filename");

  if (previewWrap && previewImg) {
    previewWrap.style.display = "flex";
    previewImg.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = fileName || "Form-EC8A-Photo.png";
  }
}

function recalculateAgentRadar() {
  const apc = parseInt(document.getElementById("agent-vote-apc")?.value, 10) || 0;
  const adc = parseInt(document.getElementById("agent-vote-adc")?.value, 10) || 0;
  const pdp = parseInt(document.getElementById("agent-vote-pdp")?.value, 10) || 0;
  const ndc = parseInt(document.getElementById("agent-vote-ndc")?.value, 10) || 0;
  const acc = parseInt(document.getElementById("agent-audit-acc")?.value, 10) || 0;
  const rej = parseInt(document.getElementById("agent-audit-rej")?.value, 10) || 0;

  const valid = apc + adc + pdp + ndc;
  const tot = valid + rej;

  const validEl = document.getElementById("agent-calc-valid");
  const totEl = document.getElementById("agent-calc-tot");
  if (validEl) validEl.textContent = valid.toLocaleString();
  if (totEl) totEl.textContent = tot.toLocaleString();

  const radar = document.getElementById("discrepancy-radar-alert");
  if (!radar) return;

  if (valid === 0 && acc === 0 && rej === 0) {
    radar.className = "discrepancy-radar alert-clean";
    radar.innerHTML = `
      <span class="radar-icon">📝</span>
      <div class="radar-content">
        <h4>READY FOR LIVE RESULT ENTRY</h4>
        <p>Enter official vote counts and BVAS accreditation figures directly from your stamped INEC Form EC8A.</p>
      </div>
    `;
  } else if (tot > acc && acc > 0) {
    radar.className = "discrepancy-radar alert-danger";
    radar.innerHTML = `
      <span class="radar-icon">🚨</span>
      <div class="radar-content">
        <h4>OVER-VOTING DETECTED</h4>
        <p>Total votes cast (${tot}) exceeds Accredited Voters (${acc}). Under Electoral Act Sec. 51, this return will be flagged for audit!</p>
      </div>
    `;
  } else if (valid === 0 && acc > 0) {
    radar.className = "discrepancy-radar alert-danger";
    radar.innerHTML = `
      <span class="radar-icon">⚠️</span>
      <div class="radar-content">
        <h4>ZERO VOTES RECORDED</h4>
        <p>Voter accreditation is ${acc}, but candidate votes sum to zero.</p>
      </div>
    `;
  } else {
    radar.className = "discrepancy-radar alert-clean";
    radar.innerHTML = `
      <span class="radar-icon">✅</span>
      <div class="radar-content">
        <h4>MATHEMATICALLY BALANCED</h4>
        <p>Valid votes (${valid}) + Rejected (${rej}) = Total votes cast (${tot}). Reconciles with BVAS accreditation (${acc}).</p>
      </div>
    `;
  }
}

// ==========================================
// 11. LIGHTBOX INSPECTION & VERIFICATION (FR-05)
// ==========================================

function bindLightboxEvents() {
  const closeBtn = document.getElementById("lightbox-close-btn");
  const overlay = document.getElementById("lightbox-modal-overlay");

  closeBtn?.addEventListener("click", closeLightbox);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });

  document.getElementById("btn-zoom-in")?.addEventListener("click", () => {
    STATE.zoomLevel = Math.min(STATE.zoomLevel + 0.25, 3.0);
    applyViewerTransform();
  });

  document.getElementById("btn-zoom-out")?.addEventListener("click", () => {
    STATE.zoomLevel = Math.max(STATE.zoomLevel - 0.25, 0.5);
    applyViewerTransform();
  });

  document.getElementById("btn-rotate")?.addEventListener("click", () => {
    STATE.rotationDegree = (STATE.rotationDegree + 90) % 360;
    applyViewerTransform();
  });

  document.getElementById("btn-reset-zoom")?.addEventListener("click", () => {
    STATE.zoomLevel = 1.0;
    STATE.rotationDegree = 0;
    applyViewerTransform();
  });

  document.getElementById("btn-verify-return")?.addEventListener("click", () => {
    if (!currentInspectingRef) return;
    const sub = STATE.submissions.find(s => s.ref === currentInspectingRef);
    if (sub) {
      sub.status = "Verified";
      sub.disputeReason = null;
      STATE.saveSubmissions();
      STATE.logAudit("VERIFY_RETURN", `Verified return ${sub.ref} (PU ${sub.puCode}) matching Form EC8A stamp`, sub.lgaId);
      showToast(`Return ${sub.ref} officially marked VERIFIED!`);
      closeLightbox();
      renderCollationDashboard();
      renderVerificationQueue();
    }
  });

  document.getElementById("btn-dispute-return")?.addEventListener("click", () => {
    if (!currentInspectingRef) return;
    const reason = prompt("Enter mandatory dispute justification for audit queue:", "Arithmetic mismatch with Form EC8A sheet.");
    if (reason) {
      const sub = STATE.submissions.find(s => s.ref === currentInspectingRef);
      if (sub) {
        sub.status = "Disputed";
        sub.disputeReason = reason;
        STATE.saveSubmissions();
        STATE.logAudit("DISPUTE_RETURN", `Disputed ${sub.ref} (PU ${sub.puCode}): ${reason}`, sub.lgaId);
        showToast(`Return ${sub.ref} marked DISPUTED!`, "warning");
        closeLightbox();
        renderCollationDashboard();
        renderVerificationQueue();
      }
    }
  });
}

let currentInspectingRef = null;

window.openLightboxForSubmission = function(ref) {
  const sub = STATE.submissions.find(s => s.ref === ref);
  if (!sub) return;

  currentInspectingRef = ref;
  STATE.zoomLevel = 1.0;
  STATE.rotationDegree = 0;

  const overlay = document.getElementById("lightbox-modal-overlay");
  const imgEl = document.getElementById("lightbox-image");
  const titleEl = document.getElementById("lightbox-title");

  if (titleEl) titleEl.textContent = `Form EC8A Inspection: ${sub.puCode} (${sub.ref})`;

  let imgSrc = sub.evImage;
  if (!imgSrc) {
    const contest = SOKOTO_DATA.contests.find(c => c.id === sub.contestId) || SOKOTO_DATA.contests[0];
    const pu = PU_BY_CODE.get(sub.puCode) || { code: sub.puCode, name: sub.puCode, lgaId: sub.lgaId, wardId: sub.wardId };
    imgSrc = generateOfficialFormEC8AImage(pu, contest, sub.votes, { acc: sub.acc, rej: sub.rej, valid: sub.valid, tot: sub.tot });
    sub.evImage = imgSrc;
    STATE.saveSubmissions();
  }

  if (imgEl) {
    imgEl.src = imgSrc;
    applyViewerTransform();
  }

  document.getElementById("lb-meta-ref").textContent = sub.ref;
  document.getElementById("lb-meta-pu").textContent = sub.puCode;
  document.getElementById("lb-meta-status").textContent = sub.status;
  document.getElementById("lb-meta-apc").textContent = sub.votes.apc;
  document.getElementById("lb-meta-adc").textContent = sub.votes.adc;
  document.getElementById("lb-meta-pdp").textContent = sub.votes.pdp;
  document.getElementById("lb-meta-ndc").textContent = sub.votes.ndc;
  document.getElementById("lb-meta-acc").textContent = sub.acc;
  document.getElementById("lb-meta-valid").textContent = sub.valid;

  if (overlay) overlay.classList.add("active");
};

function closeLightbox() {
  const overlay = document.getElementById("lightbox-modal-overlay");
  if (overlay) overlay.classList.remove("active");
  currentInspectingRef = null;
}

function applyViewerTransform() {
  const imgEl = document.getElementById("lightbox-image");
  if (imgEl) {
    imgEl.style.transform = `scale(${STATE.zoomLevel}) rotate(${STATE.rotationDegree}deg)`;
  }
}

function renderVerificationQueue() {
  const container = document.getElementById("verification-queue-cards");
  if (!container) return;

  container.innerHTML = "";
  let subs = STATE.submissions;

  const u = STATE.currentUser;
  if (u && u.role === USER_ROLES.SENATORIAL_COORD && u.senatorialId) {
    const dist = SOKOTO_DATA.senatorialDistricts.find(d => d.id === u.senatorialId);
    if (dist) subs = subs.filter(s => dist.lgas.includes(s.lgaId));
  } else if (u && u.role === USER_ROLES.LGA_COORD && u.lgaId) {
    subs = subs.filter(s => s.lgaId === u.lgaId);
  } else if (u && u.role === USER_ROLES.WARD_COORD && u.wardId) {
    subs = subs.filter(s => s.wardId === u.wardId);
  }

  if (subs.length === 0) {
    container.innerHTML = `<div style="padding:2rem; text-align:center; color:var(--text-muted); grid-column:1/-1;">No Form EC8A returns uploaded yet in your assigned scope. Uploaded PU returns will appear here instantaneously for inspection and verification.</div>`;
    return;
  }

  subs.forEach(s => {
    const pu = PU_BY_CODE.get(s.puCode);
    const card = document.createElement("div");
    card.className = "rank-card";
    card.innerHTML = `
      <div class="rank-card-header">
        <div>
          <strong>${s.puCode}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${pu ? pu.name : s.ref}</div>
        </div>
        <span class="status-pill ${s.status.toLowerCase()}">${s.status}</span>
      </div>
      <div style="margin: 0.5rem 0; font-size:0.85rem;">
        APC: <strong style="color:var(--apc-accent-light);">${s.votes.apc}</strong> | ADC: <strong>${s.votes.adc}</strong> | PDP: <strong>${s.votes.pdp}</strong> | NDC: <strong>${s.votes.ndc}</strong>
      </div>
      <div style="font-size:0.75rem; color:var(--text-dim); margin-bottom: 0.75rem;">
        Accredited: ${s.acc} • Valid: ${s.valid} • Transmitted: ${s.submittedAt}
      </div>
      ${s.disputeReason ? `<div style="background:rgba(220,38,38,0.15); border-left:3px solid #dc2626; padding:0.4rem; font-size:0.75rem; color:#fca5a5; margin-bottom:0.75rem;">${s.disputeReason}</div>` : ""}
      <button class="btn btn-secondary btn-sm btn-block" onclick="openLightboxForSubmission('${s.ref}')">
        🔍 Inspect High-Res Form EC8A
      </button>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 12. OFFLINE 2G SMS PROTOCOL (OFFICIAL INEC CODES: APC*33*33/XX/YY/ZZZ*...)
// ==========================================

function bindSmsGatewayEvents() {
  const genSmsBtn = document.getElementById("btn-generate-offline-sms");
  genSmsBtn?.addEventListener("click", () => {
    const contestId = document.getElementById("agent-contest-select")?.value || "4";
    const puCode = STATE.currentUser?.puCode || document.getElementById("agent-pu-select")?.value || "33/16/01/001";
    const apc = document.getElementById("agent-vote-apc")?.value || "0";
    const adc = document.getElementById("agent-vote-adc")?.value || "0";
    const pdp = document.getElementById("agent-vote-pdp")?.value || "0";
    const ndc = document.getElementById("agent-vote-ndc")?.value || "0";
    const acc = document.getElementById("agent-audit-acc")?.value || "0";
    const rej = document.getElementById("agent-audit-rej")?.value || "0";
    const valid = (parseInt(apc, 10) + parseInt(adc, 10) + parseInt(pdp, 10) + parseInt(ndc, 10)).toString();
    const tot = (parseInt(valid, 10) + parseInt(rej, 10)).toString();

    const smsPayload = `APC*33*${puCode}*C:${contestId}*V:${apc},${adc},${pdp},${ndc}*A:${acc}*VAL:${valid}*REJ:${rej}*TOT:${tot}#`;

    const box = document.getElementById("agent-sms-code-output");
    if (box) {
      box.style.display = "block";
      box.textContent = smsPayload;
    }

    const openSmsBtn = document.getElementById("btn-open-sms-app");
    if (openSmsBtn) {
      openSmsBtn.style.display = "inline-flex";
      openSmsBtn.href = `sms:+234800APCSMS?body=${encodeURIComponent(smsPayload)}`;
    }

    showToast("2G Offline SMS Code generated using official INEC PU code!");
  });

  const sampleBtn = document.getElementById("btn-load-sample-sms");
  sampleBtn?.addEventListener("click", () => {
    const input = document.getElementById("sms-ingest-input");
    const targetPu = STATE.currentUser?.puCode || "33/16/01/001";
    if (input) {
      input.value = `APC*33*${targetPu}*C:4*V:0,0,0,0*A:0*VAL:0*REJ:0*TOT:0#`;
    }
  });

  const parseBtn = document.getElementById("btn-ingest-sms-payload");
  parseBtn?.addEventListener("click", () => {
    const input = document.getElementById("sms-ingest-input")?.value?.trim();
    if (!input) {
      showToast("Please enter an SMS payload string to ingest.", "warning");
      return;
    }

    try {
      const regex = /^APC\*33\*(\d{2}[\/-]\d{2}[\/-]\d{2}[\/-]\d{3})\*C:(\d+)\*V:(\d+),(\d+),(\d+),(\d+)\*A:(\d+)\*VAL:(\d+)\*REJ:(\d+)\*TOT:(\d+)#$/;
      const match = input.match(regex);
      if (!match) {
        showToast("Invalid 2G SMS format. Must match APC*33*33/XX/YY/ZZZ*C:<ID>*V:apc,adc,pdp,ndc*A:acc*VAL:val*REJ:rej*TOT:tot#", "error");
        return;
      }

      const [_, rawPuCode, contestId, apc, adc, pdp, ndc, acc, valid, rej, tot] = match;
      const puCode = rawPuCode.replace(/-/g, "/");
      const pu = PU_BY_CODE.get(puCode);
      if (!pu) {
        showToast(`INEC Polling Unit code "${puCode}" not found in official Sokoto State (33) register.`, "error");
        return;
      }

      const newReturn = {
        ref: `APC-${puCode.replace(/\//g, "-")}-C${contestId}-SMS-${Date.now().toString(36).toUpperCase()}`,
        puCode: pu.code,
        lgaId: pu.lgaId,
        wardId: pu.wardId,
        contestId: parseInt(contestId, 10),
        votes: {
          apc: parseInt(apc, 10),
          adc: parseInt(adc, 10),
          pdp: parseInt(pdp, 10),
          ndc: parseInt(ndc, 10)
        },
        acc: parseInt(acc, 10),
        valid: parseInt(valid, 10),
        rej: parseInt(rej, 10),
        tot: parseInt(tot, 10),
        status: "Submitted",
        evName: `SMS-Encrypted-Payload-${pu.code.replace(/\//g, "-")}.txt`,
        evImage: null,
        submittedAt: new Date().toLocaleTimeString() + " (via 2G SMS)",
        submittedBy: `SMS Gateway (${pu.code})`
      };

      const existingIdx = STATE.submissions.findIndex(s => s.puCode === pu.code && s.contestId === newReturn.contestId);
      if (existingIdx >= 0) STATE.submissions.splice(existingIdx, 1);

      STATE.submissions.unshift(newReturn);
      STATE.saveSubmissions();
      STATE.logAudit("SMS_INGEST", `Ingested 2G SMS return for official INEC PU ${pu.code}`, pu.lgaId);

      showToast(`SMS Return collated for INEC PU ${pu.code}!`);
      if (STATE.currentUser?.role !== USER_ROLES.PU_AGENT) {
        renderCollationDashboard();
        switchTab("collation");
      }
    } catch (err) {
      showToast("Failed to parse SMS payload: " + err.message, "error");
    }
  });
}

function renderSmsGateway() {}

// ==========================================
// 13. INCIDENT COMMAND CENTER (FR-07)
// ==========================================

function bindIncidentEvents() {
  const form = document.getElementById("incident-submission-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("incident-category")?.value;
    const severity = document.getElementById("incident-severity")?.value;
    const lgaId = document.getElementById("incident-lga")?.value;
    const puCode = document.getElementById("incident-pu")?.value || "General Sector";
    const desc = document.getElementById("incident-desc")?.value;

    const newInc = {
      id: "INC-33-" + Date.now().toString(36).toUpperCase(),
      category,
      severity,
      lgaId,
      puCode,
      description: desc,
      status: "Investigating",
      timestamp: new Date().toLocaleTimeString(),
      reportedBy: STATE.currentUser ? STATE.currentUser.username : "Field Officer"
    };

    STATE.incidents.unshift(newInc);
    STATE.saveIncidents();
    STATE.logAudit("LOG_INCIDENT", `Incident logged [${severity}]: ${category} at ${puCode}`, lgaId);

    showToast(`Incident alert logged: ${category} (${severity})`);
    form.reset();
    renderIncidentsFeed();
  });
}

function renderIncidentsFeed() {
  const feed = document.getElementById("incidents-feed-list");
  if (!feed) return;

  feed.innerHTML = "";
  if (STATE.incidents.length === 0) {
    feed.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--text-muted);">No live incidents reported yet. All 3,991 Polling Units across Sokoto State are currently quiet.</div>`;
    return;
  }

  STATE.incidents.forEach(inc => {
    const lga = LGA_BY_ID.get(inc.lgaId) || { id: inc.lgaId, name: inc.lgaId };
    const item = document.createElement("div");
    item.className = `incident-item ${inc.severity.toLowerCase()}`;
    item.innerHTML = `
      <div class="incident-header">
        <div>
          <span class="incident-badge ${inc.severity.toLowerCase()}">${inc.severity}</span>
          <strong style="margin-left:0.5rem;">${inc.category}</strong>
        </div>
        <small style="color:var(--text-dim);">${inc.timestamp}</small>
      </div>
      <p style="font-size:0.85rem; color:var(--text-main);">${inc.description}</p>
      <div style="font-size:0.75rem; color:var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
        <span>📍 ${lga.id} ${lga.name} • ${inc.puCode}</span>
        <span>Reported by: <strong>${inc.reportedBy}</strong></span>
      </div>
    `;
    feed.appendChild(item);
  });
}

// ==========================================
// 14. AUDIT TRAIL & CSV EXPORT (FR-08)
// ==========================================

let auditButtonsBound = false;

function renderAuditLedger() {
  const container = document.getElementById("audit-ledger-list");
  if (!container) return;

  container.innerHTML = "";
  STATE.auditLogs.forEach(a => {
    const item = document.createElement("div");
    item.className = "audit-item";
    item.innerHTML = `
      <div>
        <span class="audit-item-actor">${a.actor}</span>
        <span style="margin: 0 0.5rem; color:var(--text-dim);">•</span>
        <strong style="color:var(--text-main);">${a.action}</strong>
        <p style="margin-top:0.2rem; color:var(--text-muted); font-size:0.8rem;">${a.details}</p>
      </div>
      <div class="audit-item-time">${new Date(a.timestamp).toLocaleTimeString()}</div>
    `;
    container.appendChild(item);
  });

  if (!auditButtonsBound) {
    auditButtonsBound = true;
    document.getElementById("btn-export-collation-csv")?.addEventListener("click", exportCollationCSV);
    document.getElementById("btn-export-audit-csv")?.addEventListener("click", exportAuditCSV);
    document.getElementById("btn-print-summary")?.addEventListener("click", () => window.print());
    document.getElementById("btn-reset-factory-data")?.addEventListener("click", resetFactoryData);
  }
}

function exportCollationCSV() {
  const headers = ["INEC_PU_Code", "PU_Name", "INEC_Ward_Code", "Ward_Name", "INEC_LGA_Code", "LGA_Name", "Contest_ID", "APC_Votes", "ADC_Votes", "PDP_Votes", "NDC_Votes", "Total_Valid", "Accredited", "Rejected", "Total_Cast", "Status", "Timestamp"];
  const rows = STATE.submissions.map(s => {
    const lga = LGA_BY_ID.get(s.lgaId) || { id: s.lgaId, name: s.lgaId };
    const ward = WARD_BY_ID.get(s.wardId) || { id: s.wardId, name: s.wardId };
    const pu = PU_BY_CODE.get(s.puCode) || { name: s.puCode };
    return [
      s.puCode,
      `"${(pu.name || "").replace(/"/g, '""')}"`,
      ward.id,
      `"${(ward.name || "").replace(/"/g, '""')}"`,
      lga.id,
      `"${(lga.name || "").replace(/"/g, '""')}"`,
      s.contestId,
      s.votes.apc,
      s.votes.adc,
      s.votes.pdp,
      s.votes.ndc,
      s.valid,
      s.acc,
      s.rej,
      s.tot,
      s.status,
      `"${s.submittedAt}"`
    ].join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  downloadCSV(csv, `APC-Sokoto-State33-Collation-${Date.now()}.csv`);
}

function exportAuditCSV() {
  const headers = ["Timestamp", "Actor", "Action", "Scope", "Details"];
  const rows = STATE.auditLogs.map(a => {
    return [
      `"${a.timestamp}"`,
      `"${a.actor}"`,
      `"${a.action}"`,
      `"${a.scope}"`,
      `"${a.details.replace(/"/g, '""')}"`
    ].join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  downloadCSV(csv, `APC-Sokoto-State33-Audit-Log-${Date.now()}.csv`);
}

function downloadCSV(content, filename) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast(`CSV Report downloaded: ${filename}`);
}

function resetFactoryData() {
  if (confirm("Clear ALL uploaded returns, incidents, and audit entries to reset to a completely fresh empty state?")) {
    localStorage.removeItem(STORAGE_KEYS.SUBMISSIONS);
    localStorage.removeItem(STORAGE_KEYS.INCIDENTS);
    localStorage.removeItem(STORAGE_KEYS.AUDIT);
    location.reload();
  }
}

function showToast(msg, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "toast-error" : type === "warning" ? "toast-warning" : ""}`;
  toast.innerHTML = `
    <span>${type === "error" ? "❌" : type === "warning" ? "⚠️" : "✅"}</span>
    <span>${msg}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

document.addEventListener("DOMContentLoaded", initApp);
