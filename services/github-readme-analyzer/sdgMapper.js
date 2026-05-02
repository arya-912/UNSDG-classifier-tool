/**
 * sdgMapper.js
 * Maps text content to the 17 UN Sustainable Development Goals
 * using keyword-based classification.
 */

const sdgKeywords = {
  "SDG 1: No Poverty": [
    "poverty", "poor", "income", "inequality", "welfare",
    "homelessness", "deprivation", "livelihood", "microfinance",
    "economic mobility", "social protection", "basic needs",
    "vulnerable", "disadvantaged", "subsistence"
  ],
  "SDG 2: Zero Hunger": [
    "hunger", "food", "nutrition", "malnutrition", "famine",
    "agriculture", "crop", "farming", "food security", "starvation",
    "harvest", "irrigation", "livestock", "dietary", "agroforestry"
  ],
  "SDG 3: Good Health and Well-Being": [
    "health", "disease", "medicine", "mortality", "vaccine",
    "mental health", "well-being", "pandemic", "sanitation",
    "healthcare", "epidemic", "immunization", "therapy",
    "diagnosis", "maternal"
  ],
  "SDG 4: Quality Education": [
    "education", "school", "learning", "literacy", "teacher",
    "student", "curriculum", "scholarship", "training", "classroom",
    "university", "academic", "enrollment", "pedagogy", "tuition"
  ],
  "SDG 5: Gender Equality": [
    "gender", "women", "equality", "feminist", "empowerment",
    "discrimination", "reproductive", "maternal", "girl",
    "sexism", "bride", "harassment", "misogyny", "parity", "inclusion"
  ],
  "SDG 6: Clean Water and Sanitation": [
    "water", "sanitation", "hygiene", "drinking water", "wastewater",
    "freshwater", "groundwater", "sewage", "desalination", "waterborne",
    "aquifer", "watershed", "purification", "filtration", "toilet"
  ],
  "SDG 7: Affordable and Clean Energy": [
    "energy", "renewable", "solar", "wind", "electricity",
    "fossil fuel", "hydropower", "bioenergy", "geothermal",
    "electrification", "grid", "carbon neutral", "photovoltaic",
    "turbine", "battery"
  ],
  "SDG 8: Decent Work and Economic Growth": [
    "employment", "labor", "economic growth", "wages", "workforce",
    "entrepreneurship", "job", "productivity", "trade", "unemployment",
    "livelihood", "working conditions", "child labor", "gdp", "commerce"
  ],
  "SDG 9: Industry, Innovation and Infrastructure": [
    "infrastructure", "innovation", "industry", "technology",
    "manufacturing", "research", "broadband", "industrialization",
    "engineering", "transport", "connectivity", "automation",
    "startup", "digital", "development"
  ],
  "SDG 10: Reduced Inequalities": [
    "inequality", "discrimination", "inclusion", "migration",
    "refugee", "equity", "disparity", "marginalized", "accessibility",
    "integration", "xenophobia", "remittance", "representation",
    "minority", "redistribution"
  ],
  "SDG 11: Sustainable Cities and Communities": [
    "urban", "city", "housing", "transport", "resilient",
    "slum", "public space", "waste management", "air quality",
    "urbanization", "settlement", "metropolitan", "infrastructure",
    "municipal", "community"
  ],
  "SDG 12: Responsible Consumption and Production": [
    "consumption", "production", "waste", "recycling", "sustainable",
    "supply chain", "circular economy", "pollution", "packaging",
    "resource efficiency", "footprint", "reuse", "disposal",
    "lifecycle", "compost"
  ],
  "SDG 13: Climate Action": [
    "climate", "carbon", "emissions", "global warming", "greenhouse",
    "adaptation", "mitigation", "temperature", "sea level",
    "drought", "flood", "wildfire", "decarbonization", "ozone",
    "fossil"
  ],
  "SDG 14: Life Below Water": [
    "ocean", "marine", "fish", "coral", "sea",
    "coastline", "overfishing", "aquatic", "biodiversity",
    "mangrove", "reef", "plankton", "seabed", "tidal", "fishery"
  ],
  "SDG 15: Life on Land": [
    "forest", "biodiversity", "deforestation", "ecosystem",
    "wildlife", "desertification", "soil", "species", "habitat",
    "conservation", "poaching", "reforestation", "wetland",
    "endangered", "terrestrial"
  ],
  "SDG 16: Peace, Justice and Strong Institutions": [
    "peace", "justice", "corruption", "governance", "rule of law",
    "violence", "institution", "transparency", "accountability",
    "human rights", "conflict", "trafficking", "democracy",
    "judiciary", "freedom"
  ],
  "SDG 17: Partnerships for the Goals": [
    "partnership", "cooperation", "collaboration", "multilateral",
    "development aid", "capacity building", "trade", "solidarity",
    "stakeholder", "global", "diplomacy", "investment", "alliance",
    "donor", "sustainability"
  ]
};

/**
 * Classify text against the 17 UN SDGs by counting keyword matches.
 * Uses word-boundary regex to avoid partial matches (e.g. "fish" won't match "selfish").
 * @param {string} text - The input text to classify.
 * @returns {Object} An object with SDG names as keys and match counts as values.
 */
function classifyText(text) {
  const lowerText = text.toLowerCase();
  const results = {};

  for (const [sdg, keywords] of Object.entries(sdgKeywords)) {
    let count = 0;
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "gi");
      const matches = lowerText.match(regex);
      if (matches) {
        count += matches.length;
      }
    }
    results[sdg] = count;
  }

  return results;
}

module.exports = { sdgKeywords, classifyText };
