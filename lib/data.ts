export type Category = "Crops" | "Livestock" | "Forestry" | "Horticulture";
export type Term = "Short term" | "Long term";

export type FarmShare = {
  id: string;
  name: string;
  farmer: string;
  region: string;
  category: Category;
  term: Term;
  months: number;
  yieldPct: number;
  minimum: number;
  funded: number; // 0..100
  summary: string;
};

export const categories: Category[] = ["Crops", "Livestock", "Forestry", "Horticulture"];
export const terms: Term[] = ["Short term", "Long term"];

export const farmShares: FarmShare[] = [
  {
    id: "maize-nyagatare",
    name: "Nyagatare maize season",
    farmer: "Uwase Cooperative",
    region: "Eastern Province",
    category: "Crops",
    term: "Short term",
    months: 6,
    yieldPct: 14,
    minimum: 50,
    funded: 82,
    summary: "Two rain-fed plantings of hybrid maize on 40 hectares, sold forward to a regional mill.",
  },
  {
    id: "coffee-huye",
    name: "Huye arabica washing station",
    farmer: "Kalisa Nelson",
    region: "Southern Province",
    category: "Crops",
    term: "Long term",
    months: 36,
    yieldPct: 19,
    minimum: 250,
    funded: 47,
    summary: "Specialty-grade bourbon arabica from 300 smallholders, processed and exported directly.",
  },
  {
    id: "dairy-musanze",
    name: "Musanze dairy herd",
    farmer: "Ngwije Family Farm",
    region: "Northern Province",
    category: "Livestock",
    term: "Long term",
    months: 24,
    yieldPct: 16,
    minimum: 120,
    funded: 64,
    summary: "Forty Friesian cows with cold-chain collection and a standing contract with a local dairy.",
  },
  {
    id: "poultry-kigali",
    name: "Kigali layer house",
    farmer: "Karori Nelson",
    region: "Kigali City",
    category: "Livestock",
    term: "Short term",
    months: 9,
    yieldPct: 12,
    minimum: 40,
    funded: 93,
    summary: "A 5,000-bird layer house supplying eggs to city supermarkets every morning.",
  },
  {
    id: "pine-gicumbi",
    name: "Gicumbi pine plantation",
    farmer: "Gicumbi Foresters",
    region: "Northern Province",
    category: "Forestry",
    term: "Long term",
    months: 60,
    yieldPct: 22,
    minimum: 500,
    funded: 28,
    summary: "Managed pine on 120 hectares with thinning revenue in year three and timber at harvest.",
  },
  {
    id: "eucalyptus-bugesera",
    name: "Bugesera eucalyptus lot",
    farmer: "Rugendo Estates",
    region: "Eastern Province",
    category: "Forestry",
    term: "Long term",
    months: 48,
    yieldPct: 18,
    minimum: 300,
    funded: 55,
    summary: "Fast-growing eucalyptus for poles and firewood, replanted on a rolling cycle.",
  },
  {
    id: "avocado-rulindo",
    name: "Rulindo hass avocado",
    farmer: "Mukamana Growers",
    region: "Northern Province",
    category: "Horticulture",
    term: "Long term",
    months: 30,
    yieldPct: 21,
    minimum: 150,
    funded: 71,
    summary: "Export hass avocado with drip irrigation, graded and packed for European buyers.",
  },
  {
    id: "tomato-rwamagana",
    name: "Rwamagana greenhouse tomatoes",
    farmer: "Ishimwe Agri",
    region: "Eastern Province",
    category: "Horticulture",
    term: "Short term",
    months: 4,
    yieldPct: 11,
    minimum: 30,
    funded: 88,
    summary: "Three climate-controlled greenhouses delivering tomatoes to hotels year-round.",
  },
  {
    id: "beans-kayonza",
    name: "Kayonza climbing beans",
    farmer: "Twungubumwe Group",
    region: "Eastern Province",
    category: "Crops",
    term: "Short term",
    months: 5,
    yieldPct: 10,
    minimum: 25,
    funded: 76,
    summary: "High-iron climbing beans grown by 180 women farmers for school feeding programmes.",
  },
];

export const services = [
  {
    title: "Connect with our farmers",
    body: "Every project is run by a named farmer or cooperative. You see who they are, where the land is and what they are growing before you commit a cent.",
  },
  {
    title: "Grow your business",
    body: "Farmers, ranchers and private foresters apply online, get a fair valuation and receive working capital in weeks, not seasons.",
  },
  {
    title: "Social impact investment",
    body: "Returns come from real harvests. Each share funds seed, water and fair wages, and reports back on the people it reached.",
  },
  {
    title: "Agronomy and field support",
    body: "Our field team visits every funded farm, advising on soil, irrigation and pest control so the crop you back actually comes in.",
  },
  {
    title: "Market access",
    body: "We sign forward contracts with mills, dairies and exporters so produce is sold before it is harvested.",
  },
  {
    title: "Weather and crop insurance",
    body: "Every farm share carries index-based cover against drought and flood, protecting both the farmer and your capital.",
  },
];

export const stats = [
  { value: 2400, suffix: "+", label: "Farmers funded" },
  { value: 18.6, suffix: "M", prefix: "$", label: "Capital deployed", decimals: 1 },
  { value: 96, suffix: "%", label: "Harvests delivered on time" },
  { value: 14, suffix: "", label: "Districts across Rwanda" },
];

export const steps = [
  {
    title: "Browse farm shares",
    body: "Filter projects by crop, livestock or forestry and by how long you want your money to work.",
  },
  {
    title: "Reserve your share",
    body: "Pick an amount from as little as $25. Reservations are held for 48 hours while the farm share fills.",
  },
  {
    title: "Follow the season",
    body: "Get planting, rainfall and growth updates from the field team, with photos straight from the farm.",
  },
  {
    title: "Share the harvest",
    body: "When produce is sold, your principal and return are paid out and you can roll into the next season.",
  },
];

export const testimonials = [
  {
    name: "Karori Nelson",
    role: "Telecommunication engineer",
    quote:
      "I wanted my savings to do something closer to home than a bank account. Two maize seasons in, the updates from the Uwase cooperative are the best part of my month.",
    initials: "KN",
  },
  {
    name: "Kalisa Nelson",
    role: "Head of Agrogofund groups",
    quote:
      "Zou gave our washing station the capital to buy cherries at a fair price in the peak week. That one decision lifted the whole village's income this year.",
    initials: "KN",
  },
  {
    name: "Ngwije Nelson",
    role: "Herbalist",
    quote:
      "The forward contracts are what convinced me. Knowing the dairy had already agreed to buy the milk made backing the herd feel like a decision, not a gamble.",
    initials: "NN",
  },
];

export const faqs = [
  {
    q: "What exactly am I buying when I reserve a farm share?",
    a: "A farm share is a fixed stake in one season or cycle of a specific farm project. Your money funds inputs and labour, and when the produce is sold you receive your principal plus the project's agreed return.",
  },
  {
    q: "How are the farmers chosen?",
    a: "Our field team vets every applicant in person: land tenure, past yields, cooperative membership and a buyer for the produce. Only projects with a signed forward contract are listed.",
  },
  {
    q: "What happens if the harvest fails?",
    a: "Each project carries index-based weather insurance. If rainfall or temperature triggers are hit, the insurer pays out and investors receive their principal back, even if the field was lost.",
  },
  {
    q: "What is the minimum investment?",
    a: "Short-term shares start at $25. Long-term shares in forestry and perennial crops start higher because the land is committed for several years.",
  },
  {
    q: "Can I withdraw before the season ends?",
    a: "Shares are tied to a growing cycle, so capital is locked until the harvest is sold. You can list a share on our secondary board and another investor can take it over at face value.",
  },
  {
    q: "How do I get updates on my farm?",
    a: "Every funded project posts planting, rainfall and growth reports from the field team to your dashboard, with photos from the farm. You will also get an email when payouts are made.",
  },
];
