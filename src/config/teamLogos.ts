// AUTO-GENERATED — do not edit by hand.
// The bundled files under assets/logos/ are generated two-tone silhouettes
// (outline shape + extracted team colors, no trademarked artwork); the
// original crests live in assets/logos-original/, which app code must never
// require so it stays out of the binary. Regenerate the silhouettes with
// `node scripts/silhouette-crests.mjs` after adding originals, then update
// this map (all bundled files are .png, including former .svg sources).
// Layout: assets/logos/national/<country>, assets/logos/clubs/<country>.

export interface TeamLogoEntry {
  /** English display name, used for picker search. */
  name: string;
  /** Bundled asset (Metro require id). */
  source: number;
}

/**
 * Bundled crest library (national teams + seeded club leagues). Keys are
 * team ids where a seed team exists (e.g. "argentina", "boca-juniors"), so
 * seeded teams resolve their crest by id with no stored value.
 */
export const TEAM_LOGOS: Record<string, TeamLogoEntry> = {
  "aek-athens": {
    name: "AEK Athens",
    source: require("../../assets/logos/clubs/greece/aek-athens.png") as number,
  },
  afghanistan: {
    name: "Afghanistan",
    source: require("../../assets/logos/national/afghanistan.png") as number,
  },
  ajax: {
    name: "Ajax",
    source: require("../../assets/logos/clubs/netherlands/ajax.png") as number,
  },
  "al-ahli": {
    name: "Al Ahli",
    source:
      require("../../assets/logos/clubs/saudi-arabia/al-ahli.png") as number,
  },
  "al-ahly": {
    name: "Al Ahly SC",
    source: require("../../assets/logos/clubs/egypt/al-ahly.png") as number,
  },
  "al-hilal": {
    name: "Al Hilal",
    source:
      require("../../assets/logos/clubs/saudi-arabia/al-hilal.png") as number,
  },
  "al-ittihad": {
    name: "Al Ittihad",
    source:
      require("../../assets/logos/clubs/saudi-arabia/al-ittihad.png") as number,
  },
  "al-nassr": {
    name: "Al Nassr",
    source:
      require("../../assets/logos/clubs/saudi-arabia/al-nassr.png") as number,
  },
  albania: {
    name: "Albania",
    source: require("../../assets/logos/national/albania.png") as number,
  },
  albion: {
    name: "Albion Rovers",
    source: require("../../assets/logos/clubs/uruguay/albion.png") as number,
  },
  aldosivi: {
    name: "Aldosivi",
    source:
      require("../../assets/logos/clubs/argentina/aldosivi.png") as number,
  },
  algeria: {
    name: "Algeria",
    source: require("../../assets/logos/national/algeria.png") as number,
  },
  "alianza-lima": {
    name: "Alianza Lima",
    source: require("../../assets/logos/clubs/peru/alianza-lima.png") as number,
  },
  "all-boys": {
    name: "All Boys",
    source:
      require("../../assets/logos/clubs/argentina/all-boys.png") as number,
  },
  "america-de-cali": {
    name: "América de Cali",
    source:
      require("../../assets/logos/clubs/colombia/america-de-cali.png") as number,
  },
  "american-samoa": {
    name: "American Samoa",
    source: require("../../assets/logos/national/american-samoa.png") as number,
  },
  andorra: {
    name: "Andorra",
    source: require("../../assets/logos/national/andorra.png") as number,
  },
  angers: {
    name: "Angers",
    source: require("../../assets/logos/clubs/france/angers.png") as number,
  },
  angola: {
    name: "Angola",
    source: require("../../assets/logos/national/angola.png") as number,
  },
  anguilla: {
    name: "Anguilla",
    source: require("../../assets/logos/national/anguilla.png") as number,
  },
  "antigua-and-barbuda": {
    name: "Antigua and Barbuda",
    source:
      require("../../assets/logos/national/antigua-and-barbuda.png") as number,
  },
  argentina: {
    name: "Argentina",
    source: require("../../assets/logos/national/argentina.png") as number,
  },
  "argentinos-juniors": {
    name: "Argentinos Juniors",
    source:
      require("../../assets/logos/clubs/argentina/argentinos-juniors.png") as number,
  },
  armenia: {
    name: "Armenia",
    source: require("../../assets/logos/national/armenia.png") as number,
  },
  arsenal: {
    name: "Arsenal",
    source: require("../../assets/logos/clubs/england/arsenal.png") as number,
  },
  "arsenal-de-sarandi": {
    name: "Arsenal de Sarandí",
    source:
      require("../../assets/logos/clubs/argentina/arsenal-de-sarandi.png") as number,
  },
  aruba: {
    name: "Aruba",
    source: require("../../assets/logos/national/aruba.png") as number,
  },
  "as-monaco": {
    name: "AS Monaco",
    source: require("../../assets/logos/clubs/france/as-monaco.png") as number,
  },
  "aston-villa": {
    name: "Aston Villa",
    source:
      require("../../assets/logos/clubs/england/aston-villa.png") as number,
  },
  atalanta: {
    name: "Atalanta",
    source: require("../../assets/logos/clubs/italy/atalanta.png") as number,
  },
  "athletic-club": {
    name: "Athletic Club Bilbao",
    source:
      require("../../assets/logos/clubs/spain/athletic-club.png") as number,
  },
  "athletico-paranaense": {
    name: "Athletico Paranaense",
    source:
      require("../../assets/logos/clubs/brazil/athletico-paranaense.png") as number,
  },
  "atlanta-united": {
    name: "Atlanta United",
    source:
      require("../../assets/logos/clubs/usa/atlanta-united.png") as number,
  },
  "atletico-atlanta": {
    name: "Atlético Atlanta",
    source:
      require("../../assets/logos/clubs/argentina/atletico-atlanta.png") as number,
  },
  "atletico-junior": {
    name: "Atlético Junior",
    source:
      require("../../assets/logos/clubs/colombia/atletico-junior.png") as number,
  },
  "atletico-madrid": {
    name: "Atletico Madrid",
    source:
      require("../../assets/logos/clubs/spain/atletico-madrid.png") as number,
  },
  "atletico-mineiro": {
    name: "Atlético Mineiro",
    source:
      require("../../assets/logos/clubs/brazil/atletico-mineiro.png") as number,
  },
  "atletico-nacional": {
    name: "Atlético Nacional",
    source:
      require("../../assets/logos/clubs/colombia/atletico-nacional.png") as number,
  },
  "atletico-tucuman": {
    name: "Atlético Tucumán",
    source:
      require("../../assets/logos/clubs/argentina/atletico-tucuman.png") as number,
  },
  "audax-italiano": {
    name: "Audax Italiano",
    source:
      require("../../assets/logos/clubs/chile/audax-italiano.png") as number,
  },
  augsburg: {
    name: "Augsburg",
    source: require("../../assets/logos/clubs/germany/augsburg.png") as number,
  },
  "austins-fc": {
    name: "Austin FC",
    source: require("../../assets/logos/clubs/usa/austins-fc.png") as number,
  },
  australia: {
    name: "Australia",
    source: require("../../assets/logos/national/australia.png") as number,
  },
  austria: {
    name: "Austria",
    source: require("../../assets/logos/national/austria.png") as number,
  },
  auxerre: {
    name: "Auxerre",
    source: require("../../assets/logos/clubs/france/auxerre.png") as number,
  },
  azerbaijan: {
    name: "Azerbaijan",
    source: require("../../assets/logos/national/azerbaijan.png") as number,
  },
  bahamas: {
    name: "Bahamas",
    source: require("../../assets/logos/national/bahamas.png") as number,
  },
  bahia: {
    name: "Bahia",
    source: require("../../assets/logos/clubs/brazil/bahia.png") as number,
  },
  bahrain: {
    name: "Bahrain",
    source: require("../../assets/logos/national/bahrain.png") as number,
  },
  banfield: {
    name: "Banfield",
    source:
      require("../../assets/logos/clubs/argentina/banfield.png") as number,
  },
  bangladesh: {
    name: "Bangladesh",
    source: require("../../assets/logos/national/bangladesh.png") as number,
  },
  barbados: {
    name: "Barbados",
    source: require("../../assets/logos/national/barbados.png") as number,
  },
  barcelona: {
    name: "Barcelona",
    source: require("../../assets/logos/clubs/spain/barcelona.png") as number,
  },
  "barcelona-sc": {
    name: "Barcelona SC",
    source:
      require("../../assets/logos/clubs/ecuador/barcelona-sc.png") as number,
  },
  "barracas-central": {
    name: "Barracas Central",
    source:
      require("../../assets/logos/clubs/argentina/barracas-central.png") as number,
  },
  "bayer-leverkusen": {
    name: "Bayer Leverkusen",
    source:
      require("../../assets/logos/clubs/germany/bayer-leverkusen.png") as number,
  },
  "bayern-munchen": {
    name: "Bayern Munich",
    source:
      require("../../assets/logos/clubs/germany/bayern-munchen.png") as number,
  },
  belarus: {
    name: "Belarus",
    source: require("../../assets/logos/national/belarus.png") as number,
  },
  belgium: {
    name: "Belgium",
    source: require("../../assets/logos/national/belgium.png") as number,
  },
  belgrano: {
    name: "Belgrano",
    source:
      require("../../assets/logos/clubs/argentina/belgrano.png") as number,
  },
  belize: {
    name: "Belize",
    source: require("../../assets/logos/national/belize.png") as number,
  },
  benfica: {
    name: "Benfica",
    source: require("../../assets/logos/clubs/portugal/benfica.png") as number,
  },
  benin: {
    name: "Benin",
    source: require("../../assets/logos/national/benin.png") as number,
  },
  bermuda: {
    name: "Bermuda",
    source: require("../../assets/logos/national/bermuda.png") as number,
  },
  besiktas: {
    name: "Beşiktaş",
    source: require("../../assets/logos/clubs/turkey/besiktas.png") as number,
  },
  bhutan: {
    name: "Bhutan",
    source: require("../../assets/logos/national/bhutan.png") as number,
  },
  "boca-juniors": {
    name: "Boca Juniors",
    source:
      require("../../assets/logos/clubs/argentina/boca-juniors.png") as number,
  },
  bolivar: {
    name: "Bolívar",
    source: require("../../assets/logos/clubs/bolivia/bolivar.png") as number,
  },
  bolivia: {
    name: "Bolivia",
    source: require("../../assets/logos/national/bolivia.png") as number,
  },
  bologna: {
    name: "Bologna",
    source: require("../../assets/logos/clubs/italy/bologna.png") as number,
  },
  bonaire: {
    name: "Bonaire",
    source: require("../../assets/logos/national/bonaire.png") as number,
  },
  "borussia-dortmund": {
    name: "Borussia Dortmund",
    source:
      require("../../assets/logos/clubs/germany/borussia-dortmund.png") as number,
  },
  "borussia-monchengladbach": {
    name: "Borussia Mönchengladbach",
    source:
      require("../../assets/logos/clubs/germany/borussia-monchengladbach.png") as number,
  },
  "bosnia-and-herzegovina": {
    name: "Bosnia and Herzegovina",
    source:
      require("../../assets/logos/national/bosnia-and-herzegovina.png") as number,
  },
  "boston-river": {
    name: "Boston River",
    source:
      require("../../assets/logos/clubs/uruguay/boston-river.png") as number,
  },
  botafogo: {
    name: "Botafogo FR",
    source: require("../../assets/logos/clubs/brazil/botafogo.png") as number,
  },
  botswana: {
    name: "Botswana",
    source: require("../../assets/logos/national/botswana.png") as number,
  },
  bournemouth: {
    name: "Bournemouth",
    source:
      require("../../assets/logos/clubs/england/bournemouth.png") as number,
  },
  brazil: {
    name: "Brazil",
    source: require("../../assets/logos/national/brazil.png") as number,
  },
  brentford: {
    name: "Brentford",
    source: require("../../assets/logos/clubs/england/brentford.png") as number,
  },
  brest: {
    name: "Brest",
    source: require("../../assets/logos/clubs/france/brest.png") as number,
  },
  brighton: {
    name: "Brighton",
    source: require("../../assets/logos/clubs/england/brighton.png") as number,
  },
  "british-virgin-islands": {
    name: "British Virgin Islands",
    source:
      require("../../assets/logos/national/british-virgin-islands.png") as number,
  },
  brunei: {
    name: "Brunei",
    source: require("../../assets/logos/national/brunei.png") as number,
  },
  bulgaria: {
    name: "Bulgaria",
    source: require("../../assets/logos/national/bulgaria.png") as number,
  },
  "burkina-faso": {
    name: "Burkina Faso",
    source: require("../../assets/logos/national/burkina-faso.png") as number,
  },
  burundi: {
    name: "Burundi",
    source: require("../../assets/logos/national/burundi.png") as number,
  },
  "cabo-verde": {
    name: "Cabo Verde",
    source: require("../../assets/logos/national/cabo-verde.png") as number,
  },
  cagliari: {
    name: "Cagliari",
    source: require("../../assets/logos/clubs/italy/cagliari.png") as number,
  },
  cambodia: {
    name: "Cambodia",
    source: require("../../assets/logos/national/cambodia.png") as number,
  },
  cameroon: {
    name: "Cameroon",
    source: require("../../assets/logos/national/cameroon.png") as number,
  },
  canada: {
    name: "Canada",
    source: require("../../assets/logos/national/canada.png") as number,
  },
  catalonia: {
    name: "Catalonia",
    source: require("../../assets/logos/national/catalonia.png") as number,
  },
  "cayman-islands": {
    name: "Cayman Islands",
    source: require("../../assets/logos/national/cayman-islands.png") as number,
  },
  "cd-guadalajara": {
    name: "CD Guadalajara",
    source:
      require("../../assets/logos/clubs/mexico/cd-guadalajara.png") as number,
  },
  celta: {
    name: "Celta",
    source: require("../../assets/logos/clubs/spain/celta.png") as number,
  },
  celtic: {
    name: "Celtic",
    source: require("../../assets/logos/clubs/scotland/celtic.png") as number,
  },
  "central-african-republic": {
    name: "Central African Republic",
    source:
      require("../../assets/logos/national/central-african-republic.png") as number,
  },
  "central-cordoba": {
    name: "Central Córdoba",
    source:
      require("../../assets/logos/clubs/argentina/central-cordoba.png") as number,
  },
  "central-espanol": {
    name: "Central Español",
    source:
      require("../../assets/logos/clubs/uruguay/central-espanol.png") as number,
  },
  cerro: {
    name: "Cerro",
    source: require("../../assets/logos/clubs/uruguay/cerro.png") as number,
  },
  "cerro-largo": {
    name: "Cerro Largo",
    source:
      require("../../assets/logos/clubs/uruguay/cerro-largo.png") as number,
  },
  "cerro-porteno": {
    name: "Cerro Porteño",
    source:
      require("../../assets/logos/clubs/paraguay/cerro-porteno.png") as number,
  },
  "cf-montreal": {
    name: "CF Montréal",
    source: require("../../assets/logos/clubs/usa/cf-montreal.png") as number,
  },
  "chacarita-juniors": {
    name: "Chacarita Juniors",
    source:
      require("../../assets/logos/clubs/argentina/chacarita-juniors.png") as number,
  },
  chad: {
    name: "Chad",
    source: require("../../assets/logos/national/chad.png") as number,
  },
  chapecoense: {
    name: "Chapecoense",
    source:
      require("../../assets/logos/clubs/brazil/chapecoense.png") as number,
  },
  "charlotte-fc": {
    name: "Charlotte FC",
    source: require("../../assets/logos/clubs/usa/charlotte-fc.png") as number,
  },
  chelsea: {
    name: "Chelsea",
    source: require("../../assets/logos/clubs/england/chelsea.png") as number,
  },
  "chicago-fire-fc": {
    name: "Chicago Fire FC",
    source:
      require("../../assets/logos/clubs/usa/chicago-fire-fc.png") as number,
  },
  chile: {
    name: "Chile",
    source: require("../../assets/logos/national/chile.png") as number,
  },
  china: {
    name: "China",
    source: require("../../assets/logos/national/china.png") as number,
  },
  "club-america": {
    name: "Club America",
    source:
      require("../../assets/logos/clubs/mexico/club-america.png") as number,
  },
  "club-atletico-platanense": {
    name: "Club Atlético Platanense",
    source:
      require("../../assets/logos/clubs/argentina/club-atletico-platanense.png") as number,
  },
  "clube-do-remo": {
    name: "Clube do Remo",
    source:
      require("../../assets/logos/clubs/brazil/clube-do-remo.png") as number,
  },
  cobresal: {
    name: "Cobresal",
    source: require("../../assets/logos/clubs/chile/cobresal.png") as number,
  },
  "colo-colo": {
    name: "Colo Colo",
    source: require("../../assets/logos/clubs/chile/colo-colo.png") as number,
  },
  colombia: {
    name: "Colombia",
    source: require("../../assets/logos/national/colombia.png") as number,
  },
  colon: {
    name: "Club Atlético Colón",
    source: require("../../assets/logos/clubs/argentina/colon.png") as number,
  },
  "colorado-rapids": {
    name: "Colorado Rapids",
    source:
      require("../../assets/logos/clubs/usa/colorado-rapids.png") as number,
  },
  "columbus-crew": {
    name: "Columbus Crew",
    source: require("../../assets/logos/clubs/usa/columbus-crew.png") as number,
  },
  "como-1907": {
    name: "Como 1907",
    source: require("../../assets/logos/clubs/italy/como-1907.png") as number,
  },
  comoros: {
    name: "Comoros",
    source: require("../../assets/logos/national/comoros.png") as number,
  },
  congo: {
    name: "Congo",
    source: require("../../assets/logos/national/congo.png") as number,
  },
  "congo-dr": {
    name: "Congo DR",
    source: require("../../assets/logos/national/congo-dr.png") as number,
  },
  "cook-islands": {
    name: "Cook Islands",
    source: require("../../assets/logos/national/cook-islands.png") as number,
  },
  "coquimbo-unido": {
    name: "Coquimbo Unido",
    source:
      require("../../assets/logos/clubs/chile/coquimbo-unido.png") as number,
  },
  corinthians: {
    name: "Corinthians",
    source:
      require("../../assets/logos/clubs/brazil/corinthians.png") as number,
  },
  coritiba: {
    name: "Coritiba",
    source: require("../../assets/logos/clubs/brazil/coritiba.png") as number,
  },
  "costa-rica": {
    name: "Costa Rica",
    source: require("../../assets/logos/national/costa-rica.png") as number,
  },
  "cote-d-ivoire": {
    name: "Côte d'Ivoire",
    source: require("../../assets/logos/national/cote-d-ivoire.png") as number,
  },
  "coventry-city": {
    name: "Coventry City",
    source:
      require("../../assets/logos/clubs/england/coventry-city.png") as number,
  },
  croatia: {
    name: "Croatia",
    source: require("../../assets/logos/national/croatia.png") as number,
  },
  "cruz-azul": {
    name: "Cruz Azul",
    source: require("../../assets/logos/clubs/mexico/cruz-azul.png") as number,
  },
  cruzeiro: {
    name: "Cruzeiro",
    source: require("../../assets/logos/clubs/brazil/cruzeiro.png") as number,
  },
  "crystal-palace": {
    name: "Crystal Palace",
    source:
      require("../../assets/logos/clubs/england/crystal-palace.png") as number,
  },
  cuba: {
    name: "Cuba",
    source: require("../../assets/logos/national/cuba.png") as number,
  },
  curacao: {
    name: "Curacao",
    source: require("../../assets/logos/national/curacao.png") as number,
  },
  cyprus: {
    name: "Cyprus",
    source: require("../../assets/logos/national/cyprus.png") as number,
  },
  "czech-republic": {
    name: "Czech Republic",
    source: require("../../assets/logos/national/czech-republic.png") as number,
  },
  danubio: {
    name: "Danubio",
    source: require("../../assets/logos/clubs/uruguay/danubio.png") as number,
  },
  "dc-united": {
    name: "DC United",
    source: require("../../assets/logos/clubs/usa/dc-united.png") as number,
  },
  "defensa-y-justicia": {
    name: "Defensa y Justicia",
    source:
      require("../../assets/logos/clubs/argentina/defensa-y-justicia.png") as number,
  },
  "defensor-sporting": {
    name: "Defensor Sporting",
    source:
      require("../../assets/logos/clubs/uruguay/defensor-sporting.png") as number,
  },
  denmark: {
    name: "Denmark",
    source: require("../../assets/logos/national/denmark.png") as number,
  },
  "deportes-concepcion": {
    name: "Deportes Concepción",
    source:
      require("../../assets/logos/clubs/chile/deportes-concepcion.png") as number,
  },
  "deportes-limache": {
    name: "Deportes Limache",
    source:
      require("../../assets/logos/clubs/chile/deportes-limache.png") as number,
  },
  deportivo: {
    name: "Deportivo Alavés",
    source: require("../../assets/logos/clubs/spain/deportivo.png") as number,
  },
  "deportivo-cali": {
    name: "Deportivo Cali",
    source:
      require("../../assets/logos/clubs/colombia/deportivo-cali.png") as number,
  },
  "deportivo-la-coruna": {
    name: "Deportivo La Coruña",
    source:
      require("../../assets/logos/clubs/spain/deportivo-la-coruna.png") as number,
  },
  "deportivo-maldonado": {
    name: "Deportivo Maldonado",
    source:
      require("../../assets/logos/clubs/uruguay/deportivo-maldonado.png") as number,
  },
  "deportivo-moron": {
    name: "Deportivo Morón",
    source:
      require("../../assets/logos/clubs/argentina/deportivo-moron.png") as number,
  },
  "deportivo-riestra": {
    name: "Deportivo Riestra",
    source:
      require("../../assets/logos/clubs/argentina/deportivo-riestra.png") as number,
  },
  djibouti: {
    name: "Djibouti",
    source: require("../../assets/logos/national/djibouti.png") as number,
  },
  dominica: {
    name: "Dominica",
    source: require("../../assets/logos/national/dominica.png") as number,
  },
  "dominican-republic": {
    name: "Dominican Republic",
    source:
      require("../../assets/logos/national/dominican-republic.png") as number,
  },
  ecuador: {
    name: "Ecuador",
    source: require("../../assets/logos/national/ecuador.png") as number,
  },
  egypt: {
    name: "Egypt",
    source: require("../../assets/logos/national/egypt.png") as number,
  },
  "eintracht-frankfurt": {
    name: "Eintracht Frankfurt",
    source:
      require("../../assets/logos/clubs/germany/eintracht-frankfurt.png") as number,
  },
  "el-salvador": {
    name: "El Salvador",
    source: require("../../assets/logos/national/el-salvador.png") as number,
  },
  elche: {
    name: "Elche",
    source: require("../../assets/logos/clubs/spain/elche.png") as number,
  },
  emelec: {
    name: "Emelec",
    source: require("../../assets/logos/clubs/ecuador/emelec.png") as number,
  },
  england: {
    name: "England",
    source: require("../../assets/logos/national/england.png") as number,
  },
  "equatorial-guinea": {
    name: "Equatorial Guinea",
    source:
      require("../../assets/logos/national/equatorial-guinea.png") as number,
  },
  eritrea: {
    name: "Eritrea",
    source: require("../../assets/logos/national/eritrea.png") as number,
  },
  espanyol: {
    name: "Espanyol",
    source: require("../../assets/logos/clubs/spain/espanyol.png") as number,
  },
  estonia: {
    name: "Estonia",
    source: require("../../assets/logos/national/estonia.png") as number,
  },
  "estudiantes-de-rio-cuarto": {
    name: "Estudiantes de Rio Cuarto",
    source:
      require("../../assets/logos/clubs/argentina/estudiantes-de-rio-cuarto.png") as number,
  },
  "estudiantes-lp": {
    name: "Estudiantes Lp",
    source:
      require("../../assets/logos/clubs/argentina/estudiantes-lp.png") as number,
  },
  eswatini: {
    name: "Eswatini",
    source: require("../../assets/logos/national/eswatini.png") as number,
  },
  ethiopia: {
    name: "Ethiopia",
    source: require("../../assets/logos/national/ethiopia.png") as number,
  },
  everton: {
    name: "Everton de Viña del Mar",
    source: require("../../assets/logos/clubs/england/everton.png") as number,
  },
  "everton-vina": {
    name: "Everton de Viña del Mar",
    source:
      require("../../assets/logos/clubs/chile/everton-vina.png") as number,
  },
  "faroe-islands": {
    name: "Faroe Islands",
    source: require("../../assets/logos/national/faroe-islands.png") as number,
  },
  "fc-cincinnati": {
    name: "FC Cincinnati",
    source: require("../../assets/logos/clubs/usa/fc-cincinnati.png") as number,
  },
  "fc-dallas": {
    name: "FC Dallas",
    source: require("../../assets/logos/clubs/usa/fc-dallas.png") as number,
  },
  "fc-porto": {
    name: "FC Porto",
    source: require("../../assets/logos/clubs/portugal/fc-porto.png") as number,
  },
  fenerbahce: {
    name: "Fenerbahçe",
    source: require("../../assets/logos/clubs/turkey/fenerbahce.png") as number,
  },
  "ferro-carril-oeste": {
    name: "Ferro Carril Oeste",
    source:
      require("../../assets/logos/clubs/argentina/ferro-carril-oeste.png") as number,
  },
  feyenoord: {
    name: "Feyenoord",
    source:
      require("../../assets/logos/clubs/netherlands/feyenoord.png") as number,
  },
  fiji: {
    name: "Fiji",
    source: require("../../assets/logos/national/fiji.png") as number,
  },
  finland: {
    name: "Finland",
    source: require("../../assets/logos/national/finland.png") as number,
  },
  fiorentina: {
    name: "Fiorentina",
    source: require("../../assets/logos/clubs/italy/fiorentina.png") as number,
  },
  flamengo: {
    name: "Flamengo",
    source: require("../../assets/logos/clubs/brazil/flamengo.png") as number,
  },
  fluminense: {
    name: "Fluminense",
    source: require("../../assets/logos/clubs/brazil/fluminense.png") as number,
  },
  france: {
    name: "France",
    source: require("../../assets/logos/national/france.png") as number,
  },
  freiburg: {
    name: "Freiburg",
    source: require("../../assets/logos/clubs/germany/freiburg.png") as number,
  },
  "french-guiana": {
    name: "French Guiana",
    source: require("../../assets/logos/national/french-guiana.png") as number,
  },
  frosinone: {
    name: "Frosinone Calcio",
    source: require("../../assets/logos/clubs/italy/frosinone.png") as number,
  },
  fulham: {
    name: "Fulham",
    source: require("../../assets/logos/clubs/england/fulham.png") as number,
  },
  gabon: {
    name: "Gabon",
    source: require("../../assets/logos/national/gabon.png") as number,
  },
  galatasaray: {
    name: "Galatasaray",
    source:
      require("../../assets/logos/clubs/turkey/galatasaray.png") as number,
  },
  gambia: {
    name: "Gambia",
    source: require("../../assets/logos/national/gambia.png") as number,
  },
  genoa: {
    name: "Genoa",
    source: require("../../assets/logos/clubs/italy/genoa.png") as number,
  },
  georgia: {
    name: "Georgia",
    source: require("../../assets/logos/national/georgia.png") as number,
  },
  germany: {
    name: "Germany",
    source: require("../../assets/logos/national/germany.png") as number,
  },
  getafe: {
    name: "Getafe",
    source: require("../../assets/logos/clubs/spain/getafe.png") as number,
  },
  ghana: {
    name: "Ghana",
    source: require("../../assets/logos/national/ghana.png") as number,
  },
  gibraltar: {
    name: "Gibraltar",
    source: require("../../assets/logos/national/gibraltar.png") as number,
  },
  "gimnasia-lp": {
    name: "Gimnasia LP",
    source:
      require("../../assets/logos/clubs/argentina/gimnasia-lp.png") as number,
  },
  "gimnasia-y-esgrima": {
    name: "Gimnasia y Esgrima",
    source:
      require("../../assets/logos/clubs/argentina/gimnasia-y-esgrima.png") as number,
  },
  "godoy-cruz": {
    name: "Godoy Cruz",
    source:
      require("../../assets/logos/clubs/argentina/godoy-cruz.png") as number,
  },
  greece: {
    name: "Greece",
    source: require("../../assets/logos/national/greece.png") as number,
  },
  greenland: {
    name: "Greenland",
    source: require("../../assets/logos/national/greenland.png") as number,
  },
  gremio: {
    name: "Grêmio",
    source: require("../../assets/logos/clubs/brazil/gremio.png") as number,
  },
  grenada: {
    name: "Grenada",
    source: require("../../assets/logos/national/grenada.png") as number,
  },
  guadeloupe: {
    name: "Guadeloupe",
    source: require("../../assets/logos/national/guadeloupe.png") as number,
  },
  guam: {
    name: "Guam",
    source: require("../../assets/logos/national/guam.png") as number,
  },
  guatemala: {
    name: "Guatemala",
    source: require("../../assets/logos/national/guatemala.png") as number,
  },
  guinea: {
    name: "Guinea",
    source: require("../../assets/logos/national/guinea.png") as number,
  },
  "guinea-bissau": {
    name: "Guinea-Bissau",
    source: require("../../assets/logos/national/guinea-bissau.png") as number,
  },
  guyana: {
    name: "Guyana",
    source: require("../../assets/logos/national/guyana.png") as number,
  },
  haiti: {
    name: "Haiti",
    source: require("../../assets/logos/national/haiti.png") as number,
  },
  "hamburger-sv": {
    name: "Hamburger SV",
    source:
      require("../../assets/logos/clubs/germany/hamburger-sv.png") as number,
  },
  hoffenheim: {
    name: "Hoffenheim",
    source:
      require("../../assets/logos/clubs/germany/hoffenheim.png") as number,
  },
  honduras: {
    name: "Honduras",
    source: require("../../assets/logos/national/honduras.png") as number,
  },
  "hong-kong": {
    name: "Hong Kong",
    source: require("../../assets/logos/national/hong-kong.png") as number,
  },
  "houston-dynamo": {
    name: "Houston Dynamo FC",
    source:
      require("../../assets/logos/clubs/usa/houston-dynamo.png") as number,
  },
  huachipato: {
    name: "Huachipato",
    source: require("../../assets/logos/clubs/chile/huachipato.png") as number,
  },
  "hull-city": {
    name: "Hull City",
    source: require("../../assets/logos/clubs/england/hull-city.png") as number,
  },
  hungary: {
    name: "Hungary",
    source: require("../../assets/logos/national/hungary.png") as number,
  },
  huracan: {
    name: "Huracan",
    source: require("../../assets/logos/clubs/argentina/huracan.png") as number,
  },
  iceland: {
    name: "Iceland",
    source: require("../../assets/logos/national/iceland.png") as number,
  },
  independiente: {
    name: "Independiente",
    source:
      require("../../assets/logos/clubs/argentina/independiente.png") as number,
  },
  "independiente-rivadavia": {
    name: "Independiente Rivadavia",
    source:
      require("../../assets/logos/clubs/argentina/independiente-rivadavia.png") as number,
  },
  india: {
    name: "India",
    source: require("../../assets/logos/national/india.png") as number,
  },
  indonesia: {
    name: "Indonesia",
    source: require("../../assets/logos/national/indonesia.png") as number,
  },
  "instituto-cordoba": {
    name: "Instituto Córdoba",
    source:
      require("../../assets/logos/clubs/argentina/instituto-cordoba.png") as number,
  },
  inter: {
    name: "Inter",
    source: require("../../assets/logos/clubs/italy/inter.png") as number,
  },
  "inter-miami-cf": {
    name: "Inter Miami CF",
    source:
      require("../../assets/logos/clubs/usa/inter-miami-cf.png") as number,
  },
  internacional: {
    name: "Internacional",
    source:
      require("../../assets/logos/clubs/brazil/internacional.png") as number,
  },
  ipswich: {
    name: "Ipswich",
    source: require("../../assets/logos/clubs/england/ipswich.png") as number,
  },
  iran: {
    name: "Iran",
    source: require("../../assets/logos/national/iran.png") as number,
  },
  iraq: {
    name: "Iraq",
    source: require("../../assets/logos/national/iraq.png") as number,
  },
  israel: {
    name: "Israel",
    source: require("../../assets/logos/national/israel.png") as number,
  },
  italy: {
    name: "Italy",
    source: require("../../assets/logos/national/italy.png") as number,
  },
  jamaica: {
    name: "Jamaica",
    source: require("../../assets/logos/national/jamaica.png") as number,
  },
  japan: {
    name: "Japan",
    source: require("../../assets/logos/national/japan.png") as number,
  },
  jordan: {
    name: "Jordan",
    source: require("../../assets/logos/national/jordan.png") as number,
  },
  juventud: {
    name: "Juventud",
    source: require("../../assets/logos/clubs/uruguay/juventud.png") as number,
  },
  juventus: {
    name: "Juventus",
    source: require("../../assets/logos/clubs/italy/juventus.png") as number,
  },
  "kaizer-chiefs": {
    name: "Kaizer Chiefs",
    source:
      require("../../assets/logos/clubs/south-africa/kaizer-chiefs.png") as number,
  },
  "kashima-antlers": {
    name: "Kashima Antlers",
    source:
      require("../../assets/logos/clubs/japan/kashima-antlers.png") as number,
  },
  kazakhstan: {
    name: "Kazakhstan",
    source: require("../../assets/logos/national/kazakhstan.png") as number,
  },
  kenya: {
    name: "Kenya",
    source: require("../../assets/logos/national/kenya.png") as number,
  },
  kiribati: {
    name: "Kiribati",
    source: require("../../assets/logos/national/kiribati.png") as number,
  },
  koln: {
    name: "Cologne",
    source: require("../../assets/logos/clubs/germany/koln.png") as number,
  },
  kosovo: {
    name: "Kosovo",
    source: require("../../assets/logos/national/kosovo.png") as number,
  },
  kurdistan: {
    name: "Kurdistan",
    source: require("../../assets/logos/national/kurdistan.png") as number,
  },
  kuwait: {
    name: "Kuwait",
    source: require("../../assets/logos/national/kuwait.png") as number,
  },
  kyrgyzstan: {
    name: "Kyrgyzstan",
    source: require("../../assets/logos/national/kyrgyzstan.png") as number,
  },
  "la-galaxy": {
    name: "Los Angeles Galaxy",
    source: require("../../assets/logos/clubs/usa/la-galaxy.png") as number,
  },
  "la-serena": {
    name: "La Serena",
    source: require("../../assets/logos/clubs/chile/la-serena.png") as number,
  },
  lanus: {
    name: "Lanús",
    source: require("../../assets/logos/clubs/argentina/lanus.png") as number,
  },
  laos: {
    name: "Laos",
    source: require("../../assets/logos/national/laos.png") as number,
  },
  latvia: {
    name: "Latvia",
    source: require("../../assets/logos/national/latvia.png") as number,
  },
  lazio: {
    name: "Lazio",
    source: require("../../assets/logos/clubs/italy/lazio.png") as number,
  },
  "le-havre-ac": {
    name: "Le Havre AC",
    source:
      require("../../assets/logos/clubs/france/le-havre-ac.png") as number,
  },
  "le-mans": {
    name: "Le Mans FC",
    source: require("../../assets/logos/clubs/france/le-mans.png") as number,
  },
  lebanon: {
    name: "Lebanon",
    source: require("../../assets/logos/national/lebanon.png") as number,
  },
  lecce: {
    name: "Lecce",
    source: require("../../assets/logos/clubs/italy/lecce.png") as number,
  },
  "leeds-united": {
    name: "Leeds United",
    source:
      require("../../assets/logos/clubs/england/leeds-united.png") as number,
  },
  lesotho: {
    name: "Lesotho",
    source: require("../../assets/logos/national/lesotho.png") as number,
  },
  levante: {
    name: "Levante",
    source: require("../../assets/logos/clubs/spain/levante.png") as number,
  },
  liberia: {
    name: "Liberia",
    source: require("../../assets/logos/national/liberia.png") as number,
  },
  libertad: {
    name: "Libertad Fútbol Club",
    source: require("../../assets/logos/clubs/paraguay/libertad.png") as number,
  },
  libya: {
    name: "Libya",
    source: require("../../assets/logos/national/libya.png") as number,
  },
  liechtenstein: {
    name: "Liechtenstein",
    source: require("../../assets/logos/national/liechtenstein.png") as number,
  },
  "liga-de-quito": {
    name: "Liga de Quito",
    source:
      require("../../assets/logos/clubs/ecuador/liga-de-quito.png") as number,
  },
  lille: {
    name: "Lille",
    source: require("../../assets/logos/clubs/france/lille.png") as number,
  },
  lithuania: {
    name: "Lithuania",
    source: require("../../assets/logos/national/lithuania.png") as number,
  },
  liverpool: {
    name: "Liverpool FC",
    source: require("../../assets/logos/clubs/england/liverpool.png") as number,
  },
  "liverpool-montevideo": {
    name: "Liverpool FC",
    source:
      require("../../assets/logos/clubs/uruguay/liverpool-montevideo.png") as number,
  },
  lorient: {
    name: "Lorient FC",
    source: require("../../assets/logos/clubs/france/lorient.png") as number,
  },
  "los-angeles-fc": {
    name: "Los Angeles Football Club",
    source:
      require("../../assets/logos/clubs/usa/los-angeles-fc.png") as number,
  },
  luxembourg: {
    name: "Luxembourg",
    source: require("../../assets/logos/national/luxembourg.png") as number,
  },
  lyon: {
    name: "Olympique Lyonnais",
    source: require("../../assets/logos/clubs/france/lyon.png") as number,
  },
  macau: {
    name: "Macau",
    source: require("../../assets/logos/national/macau.png") as number,
  },
  madagascar: {
    name: "Madagascar",
    source: require("../../assets/logos/national/madagascar.png") as number,
  },
  "mainz-05": {
    name: "Mainz 05",
    source: require("../../assets/logos/clubs/germany/mainz-05.png") as number,
  },
  malaga: {
    name: "Málaga",
    source: require("../../assets/logos/clubs/spain/malaga.png") as number,
  },
  malawi: {
    name: "Malawi",
    source: require("../../assets/logos/national/malawi.png") as number,
  },
  malaysia: {
    name: "Malaysia",
    source: require("../../assets/logos/national/malaysia.png") as number,
  },
  maldives: {
    name: "Maldives",
    source: require("../../assets/logos/national/maldives.png") as number,
  },
  mali: {
    name: "Mali",
    source: require("../../assets/logos/national/mali.png") as number,
  },
  malta: {
    name: "Malta",
    source: require("../../assets/logos/national/malta.png") as number,
  },
  "mamelodi-sundowns": {
    name: "Mamelodi Sundowns",
    source:
      require("../../assets/logos/clubs/south-africa/mamelodi-sundowns.png") as number,
  },
  "manchester-city": {
    name: "Manchester City",
    source:
      require("../../assets/logos/clubs/england/manchester-city.png") as number,
  },
  "manchester-united": {
    name: "Manchester United",
    source:
      require("../../assets/logos/clubs/england/manchester-united.png") as number,
  },
  marseille: {
    name: "Marseille",
    source: require("../../assets/logos/clubs/france/marseille.png") as number,
  },
  martinique: {
    name: "Martinique",
    source: require("../../assets/logos/national/martinique.png") as number,
  },
  mauritania: {
    name: "Mauritania",
    source: require("../../assets/logos/national/mauritania.png") as number,
  },
  mauritius: {
    name: "Mauritius",
    source: require("../../assets/logos/national/mauritius.png") as number,
  },
  mexico: {
    name: "Mexico",
    source: require("../../assets/logos/national/mexico.png") as number,
  },
  milan: {
    name: "Milan",
    source: require("../../assets/logos/clubs/italy/milan.png") as number,
  },
  millonarios: {
    name: "Millonarios",
    source:
      require("../../assets/logos/clubs/colombia/millonarios.png") as number,
  },
  "minnesota-united-fc": {
    name: "Minnesota United FC",
    source:
      require("../../assets/logos/clubs/usa/minnesota-united-fc.png") as number,
  },
  mirassol: {
    name: "Mirassol",
    source: require("../../assets/logos/clubs/brazil/mirassol.png") as number,
  },
  moldova: {
    name: "Moldova",
    source: require("../../assets/logos/national/moldova.png") as number,
  },
  mongolia: {
    name: "Mongolia",
    source: require("../../assets/logos/national/mongolia.png") as number,
  },
  montenegro: {
    name: "Montenegro",
    source: require("../../assets/logos/national/montenegro.png") as number,
  },
  monterrey: {
    name: "Monterrey",
    source: require("../../assets/logos/clubs/mexico/monterrey.png") as number,
  },
  "montevideo-city-torque": {
    name: "Montevideo City Torque",
    source:
      require("../../assets/logos/clubs/uruguay/montevideo-city-torque.png") as number,
  },
  "montevideo-wanderers": {
    name: "Montevideo Wanderers",
    source:
      require("../../assets/logos/clubs/uruguay/montevideo-wanderers.png") as number,
  },
  montserrat: {
    name: "Montserrat",
    source: require("../../assets/logos/national/montserrat.png") as number,
  },
  monza: {
    name: "AC Monza",
    source: require("../../assets/logos/clubs/italy/monza.png") as number,
  },
  morocco: {
    name: "Morocco",
    source: require("../../assets/logos/national/morocco.png") as number,
  },
  mozambique: {
    name: "Mozambique",
    source: require("../../assets/logos/national/mozambique.png") as number,
  },
  myanmar: {
    name: "Myanmar",
    source: require("../../assets/logos/national/myanmar.png") as number,
  },
  nacional: {
    name: "Nacional",
    source: require("../../assets/logos/clubs/uruguay/nacional.png") as number,
  },
  namibia: {
    name: "Namibia",
    source: require("../../assets/logos/national/namibia.png") as number,
  },
  napoli: {
    name: "Napoli",
    source: require("../../assets/logos/clubs/italy/napoli.png") as number,
  },
  "nashville-sc": {
    name: "Nashville SC",
    source: require("../../assets/logos/clubs/usa/nashville-sc.png") as number,
  },
  nauru: {
    name: "Nauru",
    source: require("../../assets/logos/national/nauru.png") as number,
  },
  nepal: {
    name: "Nepal",
    source: require("../../assets/logos/national/nepal.png") as number,
  },
  netherlands: {
    name: "Netherlands",
    source: require("../../assets/logos/national/netherlands.png") as number,
  },
  "new-caledonia": {
    name: "New Caledonia",
    source: require("../../assets/logos/national/new-caledonia.png") as number,
  },
  "new-england-revolution": {
    name: "New England Revolution",
    source:
      require("../../assets/logos/clubs/usa/new-england-revolution.png") as number,
  },
  "new-york-city-fc": {
    name: "New York City Football Club",
    source:
      require("../../assets/logos/clubs/usa/new-york-city-fc.png") as number,
  },
  "new-york-red-bulls": {
    name: "New York Red Bulls",
    source:
      require("../../assets/logos/clubs/usa/new-york-red-bulls.png") as number,
  },
  "new-zealand": {
    name: "New Zealand",
    source: require("../../assets/logos/national/new-zealand.png") as number,
  },
  newcastle: {
    name: "Newcastle",
    source: require("../../assets/logos/clubs/england/newcastle.png") as number,
  },
  newells: {
    name: "Newells",
    source: require("../../assets/logos/clubs/argentina/newells.png") as number,
  },
  nicaragua: {
    name: "Nicaragua",
    source: require("../../assets/logos/national/nicaragua.png") as number,
  },
  nice: {
    name: "Nice",
    source: require("../../assets/logos/clubs/france/nice.png") as number,
  },
  niger: {
    name: "Niger",
    source: require("../../assets/logos/national/niger.png") as number,
  },
  nigeria: {
    name: "Nigeria",
    source: require("../../assets/logos/national/nigeria.png") as number,
  },
  "north-korea": {
    name: "North Korea",
    source: require("../../assets/logos/national/north-korea.png") as number,
  },
  "north-macedonia": {
    name: "North Macedonia",
    source:
      require("../../assets/logos/national/north-macedonia.png") as number,
  },
  "northern-ireland": {
    name: "Northern Ireland",
    source:
      require("../../assets/logos/national/northern-ireland.png") as number,
  },
  "northern-mariana-islands": {
    name: "Northern Mariana Islands",
    source:
      require("../../assets/logos/national/northern-mariana-islands.png") as number,
  },
  norway: {
    name: "Norway",
    source: require("../../assets/logos/national/norway.png") as number,
  },
  "nottingham-forest": {
    name: "Nottingham Forest",
    source:
      require("../../assets/logos/clubs/england/nottingham-forest.png") as number,
  },
  nublense: {
    name: "Ñublense",
    source: require("../../assets/logos/clubs/chile/nublense.png") as number,
  },
  "nueva-chicago": {
    name: "Nueva Chicago",
    source:
      require("../../assets/logos/clubs/argentina/nueva-chicago.png") as number,
  },
  ohiggins: {
    name: "O'Higgins",
    source: require("../../assets/logos/clubs/chile/ohiggins.png") as number,
  },
  olimpia: {
    name: "Olimpia",
    source: require("../../assets/logos/clubs/paraguay/olimpia.png") as number,
  },
  olympiacos: {
    name: "Olympiacos",
    source: require("../../assets/logos/clubs/greece/olympiacos.png") as number,
  },
  oman: {
    name: "Oman",
    source: require("../../assets/logos/national/oman.png") as number,
  },
  "orlando-city": {
    name: "Orlando City",
    source: require("../../assets/logos/clubs/usa/orlando-city.png") as number,
  },
  "orlando-pirates": {
    name: "Orlando Pirates",
    source:
      require("../../assets/logos/clubs/south-africa/orlando-pirates.png") as number,
  },
  osasuna: {
    name: "Osasuna",
    source: require("../../assets/logos/clubs/spain/osasuna.png") as number,
  },
  paderborn: {
    name: "SC Paderborn",
    source: require("../../assets/logos/clubs/germany/paderborn.png") as number,
  },
  pakistan: {
    name: "Pakistan",
    source: require("../../assets/logos/national/pakistan.png") as number,
  },
  palau: {
    name: "Palau",
    source: require("../../assets/logos/national/palau.png") as number,
  },
  palestine: {
    name: "Palestine",
    source: require("../../assets/logos/national/palestine.png") as number,
  },
  palestino: {
    name: "Palestino",
    source: require("../../assets/logos/clubs/chile/palestino.png") as number,
  },
  palmeiras: {
    name: "Palmeiras",
    source: require("../../assets/logos/clubs/brazil/palmeiras.png") as number,
  },
  panama: {
    name: "Panama",
    source: require("../../assets/logos/national/panama.png") as number,
  },
  panathinaikos: {
    name: "Panathinaikos",
    source:
      require("../../assets/logos/clubs/greece/panathinaikos.png") as number,
  },
  "papua-new-guinea": {
    name: "Papua New Guinea",
    source:
      require("../../assets/logos/national/papua-new-guinea.png") as number,
  },
  paraguay: {
    name: "Paraguay",
    source: require("../../assets/logos/national/paraguay.png") as number,
  },
  "paris-fc": {
    name: "Paris FC",
    source: require("../../assets/logos/clubs/france/paris-fc.png") as number,
  },
  "paris-saint-germain": {
    name: "Paris Saint-Germain (PSG)",
    source:
      require("../../assets/logos/clubs/france/paris-saint-germain.png") as number,
  },
  parma: {
    name: "Parma",
    source: require("../../assets/logos/clubs/italy/parma.png") as number,
  },
  penarol: {
    name: "Peñarol",
    source: require("../../assets/logos/clubs/uruguay/penarol.png") as number,
  },
  peru: {
    name: "Peru",
    source: require("../../assets/logos/national/peru.png") as number,
  },
  "philadelphia-union": {
    name: "Philadelphia Union",
    source:
      require("../../assets/logos/clubs/usa/philadelphia-union.png") as number,
  },
  philippines: {
    name: "Philippines",
    source: require("../../assets/logos/national/philippines.png") as number,
  },
  poland: {
    name: "Poland",
    source: require("../../assets/logos/national/poland.png") as number,
  },
  "portland-timbers": {
    name: "Portland Timbers",
    source:
      require("../../assets/logos/clubs/usa/portland-timbers.png") as number,
  },
  portugal: {
    name: "Portugal",
    source: require("../../assets/logos/national/portugal.png") as number,
  },
  progreso: {
    name: "Progreso",
    source: require("../../assets/logos/clubs/uruguay/progreso.png") as number,
  },
  psv: {
    name: "PSV Eindhoven",
    source: require("../../assets/logos/clubs/netherlands/psv.png") as number,
  },
  "puerto-rico": {
    name: "Puerto Rico",
    source: require("../../assets/logos/national/puerto-rico.png") as number,
  },
  qatar: {
    name: "Qatar",
    source: require("../../assets/logos/national/qatar.png") as number,
  },
  quilmes: {
    name: "Quilmes",
    source: require("../../assets/logos/clubs/argentina/quilmes.png") as number,
  },
  racing: {
    name: "Racing Santander",
    source: require("../../assets/logos/clubs/spain/racing.png") as number,
  },
  "racing-club": {
    name: "Racing Club",
    source:
      require("../../assets/logos/clubs/argentina/racing-club.png") as number,
  },
  "racing-montevideo": {
    name: "Racing",
    source:
      require("../../assets/logos/clubs/uruguay/racing-montevideo.png") as number,
  },
  "raja-ca": {
    name: "Raja Casablanca",
    source: require("../../assets/logos/clubs/morocco/raja-ca.png") as number,
  },
  rangers: {
    name: "Rangers",
    source: require("../../assets/logos/clubs/scotland/rangers.png") as number,
  },
  "rayo-vallecano": {
    name: "Rayo Vallecano",
    source:
      require("../../assets/logos/clubs/spain/rayo-vallecano.png") as number,
  },
  "rb-bragantino": {
    name: "RB Bragantino",
    source:
      require("../../assets/logos/clubs/brazil/rb-bragantino.png") as number,
  },
  "rb-leipzig": {
    name: "RB Leipzig",
    source:
      require("../../assets/logos/clubs/germany/rb-leipzig.png") as number,
  },
  "rc-lens": {
    name: "RC Lens",
    source: require("../../assets/logos/clubs/france/rc-lens.png") as number,
  },
  "rc-strasbourg-alsace": {
    name: "RC Strasbourg Alsace",
    source:
      require("../../assets/logos/clubs/france/rc-strasbourg-alsace.png") as number,
  },
  "real-betis": {
    name: "Real Betis",
    source: require("../../assets/logos/clubs/spain/real-betis.png") as number,
  },
  "real-madrid": {
    name: "Real Madrid",
    source: require("../../assets/logos/clubs/spain/real-madrid.png") as number,
  },
  "real-salt-lake": {
    name: "Real Salt Lake",
    source:
      require("../../assets/logos/clubs/usa/real-salt-lake.png") as number,
  },
  "real-sociedad": {
    name: "Real Sociedad",
    source:
      require("../../assets/logos/clubs/spain/real-sociedad.png") as number,
  },
  rennes: {
    name: "Rennes",
    source: require("../../assets/logos/clubs/france/rennes.png") as number,
  },
  "republic-of-ireland": {
    name: "Republic of Ireland",
    source:
      require("../../assets/logos/national/republic-of-ireland.png") as number,
  },
  reunion: {
    name: "Réunion",
    source: require("../../assets/logos/national/reunion.png") as number,
  },
  "river-plate": {
    name: "River Plate",
    source:
      require("../../assets/logos/clubs/argentina/river-plate.png") as number,
  },
  roma: {
    name: "Roma",
    source: require("../../assets/logos/clubs/italy/roma.png") as number,
  },
  romania: {
    name: "Romania",
    source: require("../../assets/logos/national/romania.png") as number,
  },
  "rosario-central": {
    name: "Rosario Central",
    source:
      require("../../assets/logos/clubs/argentina/rosario-central.png") as number,
  },
  russia: {
    name: "Russia",
    source: require("../../assets/logos/national/russia.png") as number,
  },
  rwanda: {
    name: "Rwanda",
    source: require("../../assets/logos/national/rwanda.png") as number,
  },
  "saint-lucia": {
    name: "Saint Lucia",
    source: require("../../assets/logos/national/saint-lucia.png") as number,
  },
  "saint-martin": {
    name: "Saint Martin",
    source: require("../../assets/logos/national/saint-martin.png") as number,
  },
  "saint-vincent-and-the-grenadines": {
    name: "Saint Vincent and the Grenadines",
    source:
      require("../../assets/logos/national/saint-vincent-and-the-grenadines.png") as number,
  },
  samoa: {
    name: "Samoa",
    source: require("../../assets/logos/national/samoa.png") as number,
  },
  "san-diego-fc": {
    name: "San Diego Football Club",
    source: require("../../assets/logos/clubs/usa/san-diego-fc.png") as number,
  },
  "san-jose-earthquakes": {
    name: "San Jose Earthquakes",
    source:
      require("../../assets/logos/clubs/usa/san-jose-earthquakes.png") as number,
  },
  "san-lorenzo": {
    name: "San Lorenzo",
    source:
      require("../../assets/logos/clubs/argentina/san-lorenzo.png") as number,
  },
  "san-marino": {
    name: "San Marino",
    source: require("../../assets/logos/national/san-marino.png") as number,
  },
  santos: {
    name: "Santos FC",
    source: require("../../assets/logos/clubs/brazil/santos.png") as number,
  },
  "sao-paulo": {
    name: "São Paulo",
    source: require("../../assets/logos/clubs/brazil/sao-paulo.png") as number,
  },
  "sao-tome-and-principe": {
    name: "Sao Tome and Principe",
    source:
      require("../../assets/logos/national/sao-tome-and-principe.png") as number,
  },
  sarmiento: {
    name: "Sarmiento",
    source:
      require("../../assets/logos/clubs/argentina/sarmiento.png") as number,
  },
  sassuolo: {
    name: "Sassuolo",
    source: require("../../assets/logos/clubs/italy/sassuolo.png") as number,
  },
  "saudi-arabia": {
    name: "Saudi Arabia",
    source: require("../../assets/logos/national/saudi-arabia.png") as number,
  },
  "schalke-04": {
    name: "Schalke 04",
    source:
      require("../../assets/logos/clubs/germany/schalke-04.png") as number,
  },
  scotland: {
    name: "Scotland",
    source: require("../../assets/logos/national/scotland.png") as number,
  },
  "seattle-sounders-fc": {
    name: "Seattle Sounders FC",
    source:
      require("../../assets/logos/clubs/usa/seattle-sounders-fc.png") as number,
  },
  senegal: {
    name: "Senegal",
    source: require("../../assets/logos/national/senegal.png") as number,
  },
  serbia: {
    name: "Serbia",
    source: require("../../assets/logos/national/serbia.png") as number,
  },
  sevilla: {
    name: "Sevilla",
    source: require("../../assets/logos/clubs/spain/sevilla.png") as number,
  },
  seychelles: {
    name: "Seychelles",
    source: require("../../assets/logos/national/seychelles.png") as number,
  },
  "sierra-leone": {
    name: "Sierra Leone",
    source: require("../../assets/logos/national/sierra-leone.png") as number,
  },
  singapore: {
    name: "Singapore",
    source: require("../../assets/logos/national/singapore.png") as number,
  },
  "sint-maarten": {
    name: "Sint Maarten",
    source: require("../../assets/logos/national/sint-maarten.png") as number,
  },
  slovakia: {
    name: "Slovakia",
    source: require("../../assets/logos/national/slovakia.png") as number,
  },
  slovenia: {
    name: "Slovenia",
    source: require("../../assets/logos/national/slovenia.png") as number,
  },
  "solomon-islands": {
    name: "Solomon Islands",
    source:
      require("../../assets/logos/national/solomon-islands.png") as number,
  },
  somalia: {
    name: "Somalia",
    source: require("../../assets/logos/national/somalia.png") as number,
  },
  "south-africa": {
    name: "South Africa",
    source: require("../../assets/logos/national/south-africa.png") as number,
  },
  "south-korea": {
    name: "South Korea",
    source: require("../../assets/logos/national/south-korea.png") as number,
  },
  "south-sudan": {
    name: "South Sudan",
    source: require("../../assets/logos/national/south-sudan.png") as number,
  },
  spain: {
    name: "Spain",
    source: require("../../assets/logos/national/spain.png") as number,
  },
  "sporting-cp": {
    name: "Sporting CP",
    source:
      require("../../assets/logos/clubs/portugal/sporting-cp.png") as number,
  },
  "sporting-cristal": {
    name: "Sporting Cristal",
    source:
      require("../../assets/logos/clubs/peru/sporting-cristal.png") as number,
  },
  "sporting-kansas-city": {
    name: "Sporting Kansas City",
    source:
      require("../../assets/logos/clubs/usa/sporting-kansas-city.png") as number,
  },
  "sri-lanka": {
    name: "Sri Lanka",
    source: require("../../assets/logos/national/sri-lanka.png") as number,
  },
  "st-kitts-and-nevis": {
    name: "St Kitts and Nevis",
    source:
      require("../../assets/logos/national/st-kitts-and-nevis.png") as number,
  },
  "st-louis-city-sc": {
    name: "St. Louis CITY SC",
    source:
      require("../../assets/logos/clubs/usa/st-louis-city-sc.png") as number,
  },
  sudan: {
    name: "Sudan",
    source: require("../../assets/logos/national/sudan.png") as number,
  },
  sunderland: {
    name: "Sunderland",
    source:
      require("../../assets/logos/clubs/england/sunderland.png") as number,
  },
  suriname: {
    name: "Suriname",
    source: require("../../assets/logos/national/suriname.png") as number,
  },
  "sv-elversberg": {
    name: "SV Elversberg",
    source:
      require("../../assets/logos/clubs/germany/sv-elversberg.png") as number,
  },
  sweden: {
    name: "Sweden",
    source: require("../../assets/logos/national/sweden.png") as number,
  },
  switzerland: {
    name: "Switzerland",
    source: require("../../assets/logos/national/switzerland.png") as number,
  },
  syria: {
    name: "Syria",
    source: require("../../assets/logos/national/syria.png") as number,
  },
  tahiti: {
    name: "Tahiti",
    source: require("../../assets/logos/national/tahiti.png") as number,
  },
  taiwan: {
    name: "Taiwan",
    source: require("../../assets/logos/national/taiwan.png") as number,
  },
  tajikistan: {
    name: "Tajikistan",
    source: require("../../assets/logos/national/tajikistan.png") as number,
  },
  talleres: {
    name: "Talleres",
    source:
      require("../../assets/logos/clubs/argentina/talleres.png") as number,
  },
  tanzania: {
    name: "Tanzania",
    source: require("../../assets/logos/national/tanzania.png") as number,
  },
  temperley: {
    name: "Club Atlético Temperley",
    source:
      require("../../assets/logos/clubs/argentina/temperley.png") as number,
  },
  thailand: {
    name: "Thailand",
    source: require("../../assets/logos/national/thailand.png") as number,
  },
  "the-strongest": {
    name: "The Strongest",
    source:
      require("../../assets/logos/clubs/bolivia/the-strongest.png") as number,
  },
  tigre: {
    name: "Tigre",
    source: require("../../assets/logos/clubs/argentina/tigre.png") as number,
  },
  "tigres-uanl": {
    name: "Tigres UANL",
    source:
      require("../../assets/logos/clubs/mexico/tigres-uanl.png") as number,
  },
  "timor-leste": {
    name: "Timor-Leste",
    source: require("../../assets/logos/national/timor-leste.png") as number,
  },
  togo: {
    name: "Togo",
    source: require("../../assets/logos/national/togo.png") as number,
  },
  tonga: {
    name: "Tonga",
    source: require("../../assets/logos/national/tonga.png") as number,
  },
  torino: {
    name: "Torino",
    source: require("../../assets/logos/clubs/italy/torino.png") as number,
  },
  "toronto-fc": {
    name: "Toronto FC",
    source: require("../../assets/logos/clubs/usa/toronto-fc.png") as number,
  },
  tottenham: {
    name: "Tottenham",
    source: require("../../assets/logos/clubs/england/tottenham.png") as number,
  },
  toulouse: {
    name: "Toulouse",
    source: require("../../assets/logos/clubs/france/toulouse.png") as number,
  },
  "trinidad-and-tobago": {
    name: "Trinidad and Tobago",
    source:
      require("../../assets/logos/national/trinidad-and-tobago.png") as number,
  },
  troyes: {
    name: "Troyes",
    source: require("../../assets/logos/clubs/france/troyes.png") as number,
  },
  tunisia: {
    name: "Tunisia",
    source: require("../../assets/logos/national/tunisia.png") as number,
  },
  turkey: {
    name: "Turkey",
    source: require("../../assets/logos/national/turkey.png") as number,
  },
  turkmenistan: {
    name: "Turkmenistan",
    source: require("../../assets/logos/national/turkmenistan.png") as number,
  },
  "turks-and-caicos-islands": {
    name: "Turks and Caicos Islands",
    source:
      require("../../assets/logos/national/turks-and-caicos-islands.png") as number,
  },
  tuvalu: {
    name: "Tuvalu",
    source: require("../../assets/logos/national/tuvalu.png") as number,
  },
  uae: {
    name: "United Arab Emirates",
    source: require("../../assets/logos/national/uae.png") as number,
  },
  udinese: {
    name: "Udinese",
    source: require("../../assets/logos/clubs/italy/udinese.png") as number,
  },
  uganda: {
    name: "Uganda",
    source: require("../../assets/logos/national/uganda.png") as number,
  },
  ukraine: {
    name: "Ukraine",
    source: require("../../assets/logos/national/ukraine.png") as number,
  },
  "unam-pumas": {
    name: "UNAM Pumas",
    source: require("../../assets/logos/clubs/mexico/unam-pumas.png") as number,
  },
  union: {
    name: "Union",
    source: require("../../assets/logos/clubs/argentina/union.png") as number,
  },
  "union-berlin": {
    name: "Union Berlin",
    source:
      require("../../assets/logos/clubs/germany/union-berlin.png") as number,
  },
  "union-la-calera": {
    name: "Unión La Calera",
    source:
      require("../../assets/logos/clubs/chile/union-la-calera.png") as number,
  },
  "universidad-catolica": {
    name: "Universidad Católica",
    source:
      require("../../assets/logos/clubs/chile/universidad-catolica.png") as number,
  },
  "universidad-de-chile": {
    name: "Universidad de Chile",
    source:
      require("../../assets/logos/clubs/chile/universidad-de-chile.png") as number,
  },
  "universidad-de-concepcion": {
    name: "Universidad de Concepción",
    source:
      require("../../assets/logos/clubs/chile/universidad-de-concepcion.png") as number,
  },
  universitario: {
    name: "Universitario de Deportes",
    source:
      require("../../assets/logos/clubs/peru/universitario.png") as number,
  },
  "urawa-reds": {
    name: "Urawa Reds",
    source: require("../../assets/logos/clubs/japan/urawa-reds.png") as number,
  },
  uruguay: {
    name: "Uruguay",
    source: require("../../assets/logos/national/uruguay.png") as number,
  },
  "us-virgin-islands": {
    name: "U.S. Virgin Islands",
    source:
      require("../../assets/logos/national/us-virgin-islands.png") as number,
  },
  usa: {
    name: "USA",
    source: require("../../assets/logos/national/usa.png") as number,
  },
  uzbekistan: {
    name: "Uzbekistan",
    source: require("../../assets/logos/national/uzbekistan.png") as number,
  },
  valencia: {
    name: "Valencia",
    source: require("../../assets/logos/clubs/spain/valencia.png") as number,
  },
  "vancouver-whitecaps-fc": {
    name: "Vancouver Whitecaps FC",
    source:
      require("../../assets/logos/clubs/usa/vancouver-whitecaps-fc.png") as number,
  },
  vanuatu: {
    name: "Vanuatu",
    source: require("../../assets/logos/national/vanuatu.png") as number,
  },
  "vasco-da-gama": {
    name: "Vasco da Gama",
    source:
      require("../../assets/logos/clubs/brazil/vasco-da-gama.png") as number,
  },
  "vatican-city": {
    name: "Vatican City",
    source: require("../../assets/logos/national/vatican-city.png") as number,
  },
  "velez-sarsfield": {
    name: "Vélez Sarsfield",
    source:
      require("../../assets/logos/clubs/argentina/velez-sarsfield.png") as number,
  },
  venezia: {
    name: "Venezia",
    source: require("../../assets/logos/clubs/italy/venezia.png") as number,
  },
  venezuela: {
    name: "Venezuela",
    source: require("../../assets/logos/national/venezuela.png") as number,
  },
  "vfb-stuttgart": {
    name: "VfB Stuttgart",
    source:
      require("../../assets/logos/clubs/germany/vfb-stuttgart.png") as number,
  },
  vietnam: {
    name: "Vietnam",
    source: require("../../assets/logos/national/vietnam.png") as number,
  },
  villarreal: {
    name: "Villarreal",
    source: require("../../assets/logos/clubs/spain/villarreal.png") as number,
  },
  "vissel-kobe": {
    name: "Vissel Kobe",
    source: require("../../assets/logos/clubs/japan/vissel-kobe.png") as number,
  },
  vitoria: {
    name: "Vitória",
    source: require("../../assets/logos/clubs/brazil/vitoria.png") as number,
  },
  wales: {
    name: "Wales",
    source: require("../../assets/logos/national/wales.png") as number,
  },
  "werder-bremen": {
    name: "Werder Bremen",
    source:
      require("../../assets/logos/clubs/germany/werder-bremen.png") as number,
  },
  "wydad-ac": {
    name: "Wydad AC",
    source: require("../../assets/logos/clubs/morocco/wydad-ac.png") as number,
  },
  yemen: {
    name: "Yemen",
    source: require("../../assets/logos/national/yemen.png") as number,
  },
  "yokohama-f-marinos": {
    name: "Yokohama F. Marinos",
    source:
      require("../../assets/logos/clubs/japan/yokohama-f-marinos.png") as number,
  },
  zamalek: {
    name: "Zamalek SC",
    source: require("../../assets/logos/clubs/egypt/zamalek.png") as number,
  },
  zambia: {
    name: "Zambia",
    source: require("../../assets/logos/national/zambia.png") as number,
  },
  zanzibar: {
    name: "Zanzibar",
    source: require("../../assets/logos/national/zanzibar.png") as number,
  },
  zimbabwe: {
    name: "Zimbabwe",
    source: require("../../assets/logos/national/zimbabwe.png") as number,
  },
};
