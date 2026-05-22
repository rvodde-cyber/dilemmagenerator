export const CARD_CONTEXT_IDS = ["ETZ", "ALGEMEEN"] as const;

export type CardContextId = (typeof CARD_CONTEXT_IDS)[number];

export type ConversationCase = {
  id: string;
  title: string;
  text: string;
  question: string;
  values: string[];
};

export type GeneratedConversationCard = {
  title: string;
  story: string;
  closingQuestion: string;
  imagePrompt: string;
};

export const CUSTOM_CASE_ID = "custom";

export const CARD_CONTEXTS: Record<
  CardContextId,
  {
    label: string;
    shortLabel: string;
    description: string;
    promptSetting: string;
    imagePromptHint: string;
  }
> = {
  ETZ: {
    label: "ETZ (ziekenhuis)",
    shortLabel: "ETZ",
    description: "Moderne Nederlandse ziekenhuisomgeving",
    promptSetting:
      "moderne Nederlandse ziekenhuisomgeving (ETZ - Elisabeth-TweeSteden Ziekenhuis, Tilburg), professionele zorgverleners, ziekenhuissetting",
    imagePromptHint:
      "modern Dutch hospital setting, warm light, professional healthcare workers",
  },
  ALGEMEEN: {
    label: "Algemeen",
    shortLabel: "Algemeen",
    description: "Alledaagse neutrale setting",
    promptSetting:
      "alledaagse neutrale setting (thuis, straat, kantoor of onderwijs), geen medische context",
    imagePromptHint: "everyday neutral setting, no medical context",
  },
};

export const FIXED_REFLECTION_QUESTIONS = [
  "Wat zou jij doen en waarom?",
  "Welke waarden zijn hier in het spel?",
] as const;

export const CONVERSATION_CASES: ConversationCase[] = [
  {
    id: "gebroken-heup",
    title: "De gebroken heup en de kwetsbare wil",
    text: 'Meneer Hendriks (90) ligt in de witte lakens van kamer 12. Hij is gisteren gevallen; een gebroken heup. Hoewel de dementie langzaam de regie overneemt, is hij vandaag helder. "Ik wil weer lopen, zuster," zegt hij vastberaden. Zijn kinderen staan om het bed. "Vader moet geopereerd worden," zegt zijn zoon, "we laten hem toch niet zo liggen?" De verpleegkundige ziet echter de enorme risico\'s: de kans op een delier, de zware revalidatie die hij waarschijnlijk niet aan kan, en het risico dat hij na de narcose nooit meer de oude wordt. De orthopeed twijfelt; is opereren hier nog wel menswaardig, of is het een zinloze ingreep die meer schade berokkent dan geneest?',
    question:
      "Wat vind jij hier Passende Zorg - en wie heeft hier het laatste woord?",
    values: [
      "Autonomie",
      "Menswaardige zorg",
      "Medische proportionaliteit",
      "Familie & mantelzorg",
    ],
  },
  {
    id: "grens-van-de-pomp",
    title: "De grens van de pomp",
    text: 'Op kamer 4 ligt mevrouw Jansen (82). Het is stil, op het zachte gezoem van de morfinepomp na. Ze ademt rustig, haar gezicht oogt ontspannen. Maar voor haar kinderen, die al drie nachten waken, is de rek eruit. "Kan de pomp niet omhoog?" vraagt haar dochter met betraande ogen. "Ze is op, wij zijn op. Laat het alsjeblieft klaar zijn." De verpleegkundige controleert de vitale functies en de pijnscore; mevrouw ligt er comfortabel bij. Het ophogen van de morfine zonder medische noodzaak grenst aan euthanasie, iets wat niet de bedoeling is van palliatieve sedatie. De morele druk van de uitgeputte familie weegt zwaar.',
    question: "Wiens lijden weegt het zwaarst - en wie beslist dat?",
    values: [
      "Palliatieve zorg",
      "Euthanasie vs sedatie",
      "Familiebelangen",
      "Professionele standaard",
    ],
  },
  {
    id: "rek-is-eruit",
    title: "De rek is eruit",
    text: 'Het is 10:00 uur en de gang van de afdeling voelt als een snelweg. Een verpleegkundige loopt voor zes patienten, terwijl de buurafdeling een ratio van een op vier heeft. De geplande douchebeurten zijn alweer geschrapt; een snelle wasbeurt aan de wastafel is het hoogst haalbare. "Ik voel me een fabriekswerker," verzucht een collega. Dan komt het bericht: de bezetting op een andere afdeling is kritiek, er moet iemand worden afgestaan. Juist nu het team hoopte op een moment om eindelijk die ene eenzame patient te scheren of een echt gesprek te voeren.',
    question:
      "Waar leg jij de grens - en wanneer wordt solidariteit zelfopoffering?",
    values: ["Kwaliteit van zorg", "Solidariteit", "Werkdruk", "Teamwelzijn"],
  },
  {
    id: "niet-pluis-nacht",
    title: "Het niet-pluis gevoel in de nacht",
    text: '03:15 uur. De lichten op de gang zijn gedimd, maar bij patient Bakker klopt er iets niet. Hij is onrustig, klam, en zijn hartslag vertoont grillige pieken. De verpleegkundige vertrouwt het niet; dit is cardiaal. Ze belt de dienstdoende, de hoofdbehandelaar. De reactie aan de andere kant van de lijn is kortaf: "Bel de cardioloog maar direct, daar ga ik niet over." Volgens protocol moet de hoofdbehandelaar de consulten regelen, niet de verpleegkundige die midden in de nacht de zorg voor de hele gang heeft. Elke minuut telt.',
    question:
      "Wanneer is het doorbreken van hierarchie een plicht in plaats van een keuze?",
    values: [
      "Patientveiligheid",
      "Hierarchie & protocol",
      "Professionele autonomie",
      "Samenwerking",
    ],
  },
];
