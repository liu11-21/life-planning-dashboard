const CATEGORY_DEFS = [
  { key: "death", label: "身故保障", short: "身故" },
  { key: "accident", label: "意外失能", short: "意外" },
  { key: "medical", label: "醫療日額", short: "醫療" },
  { key: "cancer", label: "癌症一次金", short: "癌症" },
  { key: "critical", label: "重大傷病", short: "重傷" },
  { key: "ltc", label: "長照月給付", short: "長照" }
];

const CORE_LUMP_SUM_GAP_KEYS = ["death", "accident", "cancer", "critical"];

const BENEFIT_TYPES = {
  death: ["身故保險金", "完全失能保險金"],
  accident: ["意外身故", "意外失能", "骨折給付", "意外住院日額"],
  medical: ["住院日額", "實支實付限額", "住院手術", "門診手術"],
  cancer: ["初次罹癌一次金", "癌症住院日額", "癌症手術"],
  critical: ["重大傷病一次金", "重大疾病一次金"],
  ltc: ["長照月給付", "長照一次金", "保費豁免"]
};

const BENEFIT_UNITS = [
  { key: "lump", label: "一次給付" },
  { key: "daily", label: "每日給付" },
  { key: "monthly", label: "每月給付" },
  { key: "perEvent", label: "每次給付" }
];

const LIFE_STAGE_PRIORITIES = {
  single: "醫療保障、意外失能",
  newlywed: "身故保障、醫療保障",
  children: "身故保障、意外失能、醫療保障",
  middle: "重大傷病、意外失能、長期照顧",
  preRetirement: "長期照顧、醫療保障"
};

const INCOME_TAX_BRACKETS_115 = [
  { ceiling: 610000, rate: 0.05, deduction: 0 },
  { ceiling: 1380000, rate: 0.12, deduction: 42700 },
  { ceiling: 2770000, rate: 0.20, deduction: 153100 },
  { ceiling: 5190000, rate: 0.30, deduction: 430100 },
  { ceiling: Infinity, rate: 0.40, deduction: 949100 }
];

const VEHICLE_LICENSE_TAX = [
  [500, 1620], [600, 2160], [1200, 4320], [1800, 7120], [2400, 11230],
  [3000, 15210], [4200, 28220], [5400, 46170], [6600, 69690], [7800, 117000],
  [Infinity, 151200]
];

const VEHICLE_ROAD_FEE = [
  [500, 2160], [600, 2880], [1200, 4320], [1800, 4800], [2400, 6180],
  [3000, 7200], [3600, 8640], [4200, 9810], [4800, 11220], [5400, 12180],
  [6000, 13080], [6600, 13950], [7200, 14910], [8000, 15720]
];

const INPUT_IDS = [
  "retirementAge", "monthlyPension",
  "currentAge",
  "annualIncome",
  "sideIncome",
  "sideIncomeGrowth",
  "monthlyLivingExpense",
  "dependentsCount",
  "dependentSupportYears",
  "assets",
  "cashReturnRate",
  "premiumCashCapRate",
  "premiumCashCapStartAge",
  "premiumCashCapEndAge",
  "incomeGrowth",
  "inflation",
  "returnRate",
  "medicalDaily",
  "accidentTarget",
  "cancerTarget",
  "criticalTarget",
  "ltcMonthly",
  "ltcYears"
];

const DATE_IDS = ["planStartDate", "incomeStartDate", "incomeEndDate"];
const GROWTH_MODE_IDS = ["incomeGrowthMode", "sideIncomeGrowthMode"];

const INCOME_TYPE_OPTIONS = {
  salary: "月薪制",
  annual: "年收制",
  project: "月薪／計畫制",
  consulting: "顧問費為主",
  passive: "被動為主"
};

const DESCRIPTION_IDS = [
  "deathDescription",
  "accidentDescription",
  "medicalDescription",
  "cancerDescription",
  "criticalDescription",
  "ltcDescription"
];

const STORAGE_KEY = "protection-planner-v1";

const FINANCIAL_RATIO_DEFS = [
  { key: "shortTermDebt", label: "短期消費貸款比例", threshold: 25, direction: "max", recommendation: "建議小於 25%", formula: "短期消費性負債 ÷ 流動資產" },
  { key: "financing", label: "融資比率", threshold: 70, direction: "max", recommendation: "建議小於 70%", formula: "非消費性負債 ÷ 投資與持有資產" },
  { key: "overallDebt", label: "整體負債比率", threshold: 80, direction: "max", recommendation: "建議小於 80%", formula: "總負債 ÷ 總資產" },
  { key: "consumption", label: "消費率", threshold: 80, direction: "max", recommendation: "建議小於 80%", formula: "生活與持有支出 ÷ 稅後所得" },
  { key: "financialBurden", label: "財務負擔率", threshold: 40, direction: "max", recommendation: "建議小於 40%", formula: "還款與保費 ÷ 稅後所得" },
  { key: "netSavings", label: "淨儲蓄率", threshold: 15, direction: "min", recommendation: "建議至少 15%", formula: "稅後所得扣除消費、還款與保費後餘額 ÷ 稅後所得" }
];

const samplePolicies = [
  {
    name: "CV4 醫療附約",
    premium: 6095,
    startAge: 24,
    endAge: 80,
    note: "現階段醫療保障基礎",
    benefits: [
      { category: "medical", type: "住院日額", amount: 3000, unit: "daily" },
      { category: "medical", type: "實支實付限額", amount: 300000, unit: "lump" },
      { category: "medical", type: "住院手術", amount: 50000, unit: "perEvent" }
    ]
  },
  {
    name: "L66 手術醫療",
    premium: 8720,
    startAge: 24,
    endAge: 99,
    note: "補手術與住院保障",
    benefits: [
      { category: "medical", type: "住院日額", amount: 1000, unit: "daily" },
      { category: "medical", type: "住院手術", amount: 100000, unit: "perEvent" }
    ]
  },
  {
    name: "ZCO 重大傷病",
    category: "critical",
    coverage: 1000000,
    premium: 42800,
    startAge: 24,
    endAge: 44,
    note: "職涯前期優先補足"
  },
  {
    name: "CFU 癌症一次金",
    category: "cancer",
    coverage: 2000000,
    premium: 2160,
    startAge: 24,
    endAge: 80,
    note: "一次金支應治療與停工"
  },
  {
    name: "XB7 意外失能",
    category: "accident",
    coverage: 2000000,
    premium: 2500,
    startAge: 24,
    endAge: 75,
    note: "工作期間的失能風險"
  },
  {
    name: "XJ2 骨折意外",
    category: "accident",
    coverage: 1000000,
    premium: 4900,
    startAge: 24,
    endAge: 75,
    note: "補強意外保障"
  },
  {
    name: "VSC 長照規劃",
    premium: 36000,
    startAge: 30,
    endAge: 94,
    note: "30歲收入穩定後加入",
    benefits: [
      { category: "ltc", type: "長照月給付", amount: 30000, unit: "monthly" },
      { category: "ltc", type: "長照一次金", amount: 300000, unit: "lump" },
      { category: "ltc", type: "保費豁免", amount: 36000, unit: "lump" }
    ]
  },
  {
    name: "FG1 未來醫療",
    category: "medical",
    coverage: 2000,
    premium: 45468,
    startAge: 32,
    endAge: 62,
    note: "32歲後補高額醫療"
  },
  {
    name: "DX4 定期壽險",
    category: "death",
    coverage: 1000000,
    premium: 7200,
    startAge: 42,
    endAge: 62,
    note: "房貸與家庭責任期加入"
  }
];

let policies = [];
let projection = [];
let financeStages = [];
let expenseItems = [];
let investments = [];
let fixedExpenses = [];
let heldAssets = [];
let debtItems = [];
const HISTORY_LIMIT = 100;
let undoStack = [];
let redoStack = [];
let lastHistorySnapshot = "";
let historyReady = false;
let applyingHistory = false;
let expandedPolicyIds = new Set();
let expandedResourceIds = new Set();
let chartHoverActive = false;
let lastRecommendations = {};
let editorType = "";
let editorIndex = null;
let editorDraft = null;
let activeView = "";
let editorReturnFocus = null;
let pendingCalculation = null;

function iconMarkup(name) {
  return `<svg class="ui-icon" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
}

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function updateDisplayValue(id, value) {
  const element = document.getElementById(id);
  if (element.textContent === String(value)) return;
  element.textContent = value;
}

function updateNavigationIndicator(scrollActive = false) {
  document.documentElement.style.setProperty("--workflow-height", `${document.querySelector(".workflow-nav").offsetHeight}px`);
  const tabs = document.querySelector(".workflow-tabs");
  const selected = tabs.querySelector('.workflow-tab[aria-pressed="true"]');
  if (!selected) return;
  if (scrollActive) {
    const left = selected.offsetLeft;
    const right = left + selected.offsetWidth;
    const target = left < tabs.scrollLeft + 5 ? left - 5
      : right > tabs.scrollLeft + tabs.clientWidth - 5 ? right - tabs.clientWidth + 5 : tabs.scrollLeft;
    tabs.scrollTo({ left: Math.max(0, target), behavior: prefersReducedMotion() ? "instant" : "smooth" });
  }
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function addYearsToIso(dateString, years) {
  return addMonthsToIso(dateString || isoDate(new Date()), years * 12);
}

function addMonthsToIso(dateString, months) {
  const date = new Date(`${dateString}T00:00:00Z`);
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(date.getUTCDate(), lastDay));
  return isoDate(target);
}

function ensureDateDefaults() {
  const today = isoDate(new Date());
  if (!document.getElementById("planStartDate").value) document.getElementById("planStartDate").value = today;
  if (!document.getElementById("incomeStartDate").value) document.getElementById("incomeStartDate").value = today;
}

function dateForAge(age, input) {
  return addYearsToIso(input.planStartDate, age - input.currentAge);
}

function isDateActive(date, startDate, endDate) {
  return (!startDate || date >= startDate) && (!endDate || date <= endDate);
}

function ageToDate(age) {
  const input = readInputs();
  return addYearsToIso(input.planStartDate, Number(age) - input.currentAge);
}

function dateToAge(dateString, input) {
  if (!dateString) return null;
  return input.currentAge + Math.floor(monthsBetween(input.planStartDate, dateString) / 12);
}

function defaultUnit(category, type = "") {
  if (category === "ltc" && type.includes("月")) return "monthly";
  if ((category === "medical" || category === "cancer" || category === "accident") && type.includes("日額")) return "daily";
  if (type.includes("手術") || type.includes("骨折")) return "perEvent";
  return "lump";
}

function normalizePolicies(list) {
  return list.map((source) => {
    const policy = { ...source, id: source.id || makeId("policy") };
    policy.premium = Math.max(0, Number(source.premium) || 0);
    policy.payUntil = clamp(Math.floor(Number(source.payUntil) || 0), 0, 100);
    policy.startAge = Number.isFinite(Number(source.startAge)) ? Number(source.startAge) : readInputs().currentAge;
    policy.endAge = Number.isFinite(Number(source.endAge)) ? Number(source.endAge) : 100;
    policy.contractType = source.contractType === "rider" ? "rider" : "main";
    policy.parentId = policy.contractType === "rider" ? (source.parentId || "") : "";
    policy.productType = source.productType === "investmentLinked" ? "investmentLinked" : "protection";
    policy.investmentMode = source.investmentMode === "recurring" ? "recurring" : "lumpSum";
    policy.investmentAmount = Math.max(0, Number(source.investmentAmount) || 0);
    policy.investmentCycle = ["monthly", "quarterly", "yearly"].includes(source.investmentCycle)
      ? source.investmentCycle
      : "monthly";
    policy.investmentReturnRate = Number(source.investmentReturnRate) || 0;
    policy.premiumMode = source.premiumMode === "stepped" ? "stepped" : "level";
    policy.premiumSchedule = Array.isArray(source.premiumSchedule)
      ? source.premiumSchedule.map((period) => ({
          id: period.id || makeId("premium"),
          startAge: Number(period.startAge) || policy.startAge || 18,
          endAge: Number(period.endAge) || policy.endAge || 100,
          annualPremium: Number(period.annualPremium) || 0
        }))
      : [];
    if (policy.benefits && !Array.isArray(policy.benefits) && typeof policy.benefits === "object") {
      policy.benefits = [policy.benefits];
    }
    if (!Array.isArray(policy.benefits) || policy.benefits.length === 0) {
      const category = policy.category || "death";
      const type = BENEFIT_TYPES[category][0];
      policy.benefits = [{
        id: makeId("benefit"),
        category,
        type,
        amount: Number(policy.coverage) || 0,
        unit: defaultUnit(category, type)
      }];
    } else {
      policy.benefits = policy.benefits.map((benefit) => ({
        ...benefit,
        id: benefit.id || makeId("benefit"),
        amount: Number(benefit.amount) || 0,
        type: benefit.type || BENEFIT_TYPES[benefit.category || "death"][0],
        unit: benefit.unit || defaultUnit(benefit.category || "death", benefit.type || "")
      }));
    }
    delete policy.category;
    delete policy.coverage;
    return policy;
  });
}

function numberValue(id) {
  const element = document.getElementById(id);
  const value = Number(element.value);
  if (!Number.isFinite(value)) return 0;
  const minimum = element.min === "" ? -Infinity : Number(element.min);
  const maximum = element.max === "" ? Infinity : Number(element.max);
  return Math.max(minimum, Math.min(maximum, value));
}

function readInputs() {
  const values = {};
  INPUT_IDS.forEach((id) => {
    values[id] = numberValue(id);
  });
  values.currentAge = Math.round(Math.max(18, Math.min(80, values.currentAge)));
  const retirement = Number(document.getElementById("retirementAge").value);
  values.retirementAge = Number.isInteger(retirement) && retirement >= 18 && retirement <= 100 ? retirement : 0;
  DATE_IDS.forEach((id) => {
    values[id] = document.getElementById(id).value;
  });
  GROWTH_MODE_IDS.forEach((id) => {
    values[id] = document.getElementById(id).value;
  });
  values.maritalStatus = document.getElementById("maritalStatus").value;
  values.incomeType = document.getElementById("incomeType").value;
  return values;
}

function readDescriptions() {
  return Object.fromEntries(
    DESCRIPTION_IDS.map((id) => [id, document.getElementById(id).value.trim()])
  );
}

function blankPolicy() {
  const currentAge = numberValue("currentAge") || 24;
  return {
    id: makeId("policy"),
    name: "新增規劃項目",
    contractType: "main",
    parentId: "",
    productType: "protection",
    investmentMode: "lumpSum",
    investmentAmount: 0,
    investmentCycle: "monthly",
    investmentReturnRate: numberValue("returnRate") || 4,
    premiumMode: "level",
    premiumSchedule: [],
    premium: 0,
    startAge: currentAge,
    endAge: 80,
    note: "",
    benefits: [{
      id: makeId("benefit"),
      category: "death",
      type: "身故保險金",
      amount: 1000000,
      unit: "lump"
    }]
  };
}

function blankFinanceStage() {
  const input = readInputs();
  const startDate = addYearsToIso(input.planStartDate, 3);
  return {
    id: makeId("stage"),
    name: "升遷／轉職規劃",
    startDate,
    endDate: addYearsToIso(startDate, 4),
    annualIncome: Math.round(input.annualIncome * 1.2),
    sideIncome: input.sideIncome,
    extraMonthlyExpense: 0,
    incomeGrowth: input.incomeGrowth,
    sideIncomeGrowth: input.sideIncomeGrowth,
    incomeGrowthMode: input.incomeGrowthMode,
    sideIncomeGrowthMode: input.sideIncomeGrowthMode,
    incomeType: input.incomeType,
    livingExpenseRate: 0,
    note: ""
  };
}

function normalizeFinanceStages(list) {
  return list.map((stage) => ({
    id: stage.id || makeId("stage"),
    name: stage.name || "未命名階段",
    startDate: stage.startDate || ageToDate(stage.startAge || readInputs().currentAge),
    endDate: stage.endDate || ageToDate(stage.endAge || 100),
    annualIncome: Number(stage.annualIncome) || 0,
    sideIncome: Number(stage.sideIncome) || 0,
    extraMonthlyExpense: Number(stage.extraMonthlyExpense)
      || (Number(stage.extraAnnualExpense ?? stage.annualExpense) || 0) / 12,
    incomeGrowth: Math.max(-100, Number(stage.incomeGrowth) || 0),
    sideIncomeGrowth: Math.max(-100, Number(stage.sideIncomeGrowth) || 0),
    incomeGrowthMode: stage.incomeGrowthMode === "simple" ? "simple" : "compound",
    sideIncomeGrowthMode: stage.sideIncomeGrowthMode === "simple" ? "simple" : "compound",
    incomeType: Object.prototype.hasOwnProperty.call(INCOME_TYPE_OPTIONS, stage.incomeType)
      ? stage.incomeType
      : "salary",
    livingExpenseRate: Math.max(0, Number(stage.livingExpenseRate) || 0),
    note: stage.note || ""
  }));
}

function blankExpenseItem() {
  return { id: makeId("expense"), name: "生活支出", monthlyAmount: 0 };
}

function blankInvestment() {
  const input = readInputs();
  return {
    id: makeId("investment"),
    name: "新增投資項目",
    lumpSum: 0,
    recurringAmount: 0,
    cycle: "monthly",
    returnRate: input.returnRate,
    contributionSchedule: [],
    rebalanceSchedule: [],
    startDate: input.planStartDate,
    endDate: ""
  };
}

function blankFixedExpense() {
  const input = readInputs();
  return {
    id: makeId("fixed-expense"),
    name: "長期租金",
    monthlyAmount: 0,
    annualGrowthRate: input.inflation,
    growthMode: "compound",
    startDate: input.planStartDate,
    endDate: "",
    note: ""
  };
}

function blankResource(kind) {
  const input = readInputs();
  return {
    id: makeId(kind),
    name: kind === "asset" ? "新增持有資產" : "新增負債",
    type: kind === "asset" ? "其他資產" : "房貸",
    assetClass: kind === "asset" ? "other" : "",
    value: 0,
    annualGrowthRate: kind === "asset" ? 2 : 0,
    growthMode: kind === "asset" ? "compound" : "",
    taxCategory: "none",
    vehicleCC: 1800,
    houseTaxBase: 0,
    houseTaxRate: 1.2,
    interestRate: kind === "debt" ? 2.2 : 0,
    loanYears: kind === "debt" ? 30 : 0,
    monthlyPayment: 0,
    startDate: input.planStartDate,
    endDate: "",
    note: "",
    costs: []
  };
}

function normalizeExpenseItems(list) {
  return list.map((item) => ({
    id: item.id || makeId("expense"),
    name: item.name || "生活支出",
    monthlyAmount: Number(item.monthlyAmount) || 0
  }));
}

function normalizeInvestments(list) {
  return list.map((item) => ({
    id: item.id || makeId("investment"),
    name: item.name || "未命名投資",
    product: item.product === "deposit" ? "deposit" : "market",
    lumpSum: Number(item.lumpSum) || 0,
    openingValue: Math.max(0, Number(item.openingValue) || 0),
    recurringAmount: Number(item.recurringAmount) || 0,
    cycle: ["monthly", "quarterly", "yearly"].includes(item.cycle) ? item.cycle : "monthly",
    returnRate: Number(item.returnRate) || 0,
    contributionSchedule: Array.isArray(item.contributionSchedule) ? item.contributionSchedule.map((row) => ({
      id: row.id || makeId("contribution"),
      startAge: Number(row.startAge) || readInputs().currentAge,
      endAge: Number(row.endAge) || Number(row.startAge) || readInputs().currentAge,
      recurringAmount: Number(row.recurringAmount) || 0
    })) : [],
    rebalanceSchedule: Array.isArray(item.rebalanceSchedule) ? item.rebalanceSchedule.map((row) => ({
      id: row.id || makeId("rebalance"),
      age: Number(row.age) || readInputs().currentAge,
      targetWeight: Number(row.targetWeight) || 0
    })) : [],
    startDate: item.startDate || readInputs().planStartDate,
    endDate: item.endDate || ""
  }));
}

function normalizeFixedExpenses(list) {
  return list.map((item) => ({
    id: item.id || makeId("fixed-expense"),
    name: item.name || "未命名固定支出",
    monthlyAmount: Math.max(0, Number(item.monthlyAmount) || 0),
    annualGrowthRate: Math.max(-100, Number(item.annualGrowthRate) || 0),
    growthMode: item.growthMode === "simple" ? "simple" : "compound",
    startDate: item.startDate || readInputs().planStartDate,
    endDate: item.endDate || "",
    note: item.note || ""
  }));
}

function normalizeResources(list, kind) {
  return list.map((item) => ({
    id: item.id || makeId(kind),
    name: item.name || (kind === "asset" ? "未命名資產" : "未命名負債"),
    type: item.type || (kind === "asset" ? "其他資產" : "其他負債"),
    assetClass: kind === "asset"
      ? (["realEstate", "other"].includes(item.assetClass)
        ? item.assetClass
        : (/房|土地|不動產/.test(`${item.name || ""} ${item.type || ""}`) || item.taxCategory === "house"
          ? "realEstate"
          : "other"))
      : "",
    value: Math.max(0, Number(item.value ?? item.balance) || 0),
    transfer: item.transfer === "yes" ? "yes" : "no",
    sale: item.sale === "yes" ? "yes" : "no",
    saleAmount: Math.max(0, Number(item.saleAmount) || 0),
    fuel: item.fuel === "diesel" ? "diesel" : "gas",
    annualGrowthRate: kind === "asset" ? Number(item.annualGrowthRate) || 0 : 0,
    growthMode: kind === "asset" ? (item.growthMode === "simple" ? "simple" : "compound") : "",
    taxCategory: kind === "asset"
      ? (item.taxCategory || (/車/.test(item.type || "") ? "vehicle" : /房|不動產/.test(item.type || "") ? "house" : "none"))
      : "none",
    vehicleCC: kind === "asset" ? Number(item.vehicleCC) || 1800 : 0,
    houseTaxBase: kind === "asset" ? Number(item.houseTaxBase) || 0 : 0,
    houseTaxRate: kind === "asset" ? Number(item.houseTaxRate) || 1.2 : 0,
    interestRate: kind === "debt" ? Number(item.interestRate) || 0 : 0,
    loanYears: kind === "debt" ? Number(item.loanYears) || 0 : 0,
    monthlyPayment: kind === "debt" ? Number(item.monthlyPayment) || 0 : 0,
    startDate: item.startDate || readInputs().planStartDate,
    endDate: item.endDate || "",
    note: item.note || "",
    costs: Array.isArray(item.costs) ? item.costs.map((cost) => ({
      id: cost.id || makeId("cost"),
      name: cost.name || "年度支出",
      annualAmount: Number(cost.annualAmount) || 0
    })) : []
  }));
}

function calculateMonthlyLoanPayment(principal, annualRate, years) {
  const months = Math.max(0, Math.round(Number(years) * 12));
  const amount = Math.max(0, Number(principal) || 0);
  if (!months || !amount) return 0;
  const monthlyRate = Math.max(0, Number(annualRate) || 0) / 1200;
  if (!monthlyRate) return amount / months;
  const logGrowth = Math.log1p(monthlyRate) * months;
  return amount * monthlyRate * Math.exp(logGrowth) / Math.expm1(logGrowth);
}

function monthsBetween(startDate, targetDate) {
  if (!startDate || !targetDate) return 0;
  const start = new Date(`${startDate}T00:00:00Z`);
  const target = new Date(`${targetDate}T00:00:00Z`);
  let months = (target.getUTCFullYear() - start.getUTCFullYear()) * 12 + target.getUTCMonth() - start.getUTCMonth();
  if (months > 0 && addMonthsToIso(startDate, months) > targetDate) months -= 1;
  return Math.max(0, months);
}

function debtBalanceAtDate(item, date) {
  if (!isDateActive(date, item.startDate, item.endDate)) return 0;
  const principal = Math.max(0, Number(item.value) || 0);
  const payment = Math.max(0, Number(item.monthlyPayment) || 0);
  const elapsedMonths = monthsBetween(item.startDate, date);
  if (!elapsedMonths) return principal;
  const monthlyRate = Math.max(0, Number(item.interestRate) || 0) / 1200;
  if (!monthlyRate) return Math.max(0, principal - payment * elapsedMonths);
  const logGrowth = Math.log1p(monthlyRate) * elapsedMonths;
  return Math.max(0, principal * Math.exp(logGrowth) - payment * Math.expm1(logGrowth) / monthlyRate);
}

function debtScheduleForYear(item, date, includeStartPayoff = false, yearEnd = addYearsToIso(date, 1)) {
  const startDate = item.startDate || date;
  if (startDate >= yearEnd) return { payment: 0, balance: 0 };
  if (item.endDate === startDate && startDate >= date) return {payment: item.value, balance: 0};
  if (item.endDate && item.endDate <= date) {
    const payment = includeStartPayoff && item.endDate === date ? debtBalanceAtDate(item, date) : 0;
    return { payment, balance: 0 };
  }
  const cutoff = item.endDate && item.endDate < yearEnd ? item.endDate : yearEnd;
  let balance = startDate > date ? Math.max(0, Number(item.value) || 0) : debtBalanceAtDate(item, date);
  const payment = Math.max(0, Number(item.monthlyPayment) || 0);
  const monthlyRate = Math.max(0, Number(item.interestRate) || 0) / 1200;
  const months = monthsBetween(startDate, cutoff) - monthsBetween(startDate, date);
  let total = 0;
  for (let month = 0; month < months && balance > 0; month += 1) {
    const amountDue = balance * (1 + monthlyRate);
    const paid = Math.min(payment, amountDue);
    balance = Math.max(0, amountDue - paid);
    total += paid;
  }
  if (item.endDate && item.endDate <= yearEnd) {
    total += balance;
    balance = 0;
  }
  return { payment: total, balance };
}

function debtPaymentForYear(item, date, includeStartPayoff = false, yearEnd) {
  return debtScheduleForYear(item, date, includeStartPayoff, yearEnd).payment;
}

function hasSalaryDeduction(incomeType) {
  return ["salary", "project"].includes(incomeType || "salary");
}

function estimateIncomeTax(mainIncome, sideIncome, input, incomeType = "salary") {
  const main = Math.max(0, Number(mainIncome) || 0);
  const side = Math.max(0, Number(sideIncome) || 0);
  const salaryIncome = hasSalaryDeduction(incomeType) ? main : 0;
  const otherIncome = hasSalaryDeduction(incomeType) ? side : main + side;
  const annualIncome = salaryIncome + otherIncome;
  if (!annualIncome) return 0;
  const spouseCount = input.maritalStatus === "married" ? 1 : 0;
  const familyMembers = 1 + spouseCount + Math.max(0, Math.floor(input.dependentsCount));
  const exemption = familyMembers * 101000 + (input.taxAge >= 70 ? 50500 : 0);
  const standardDeduction = spouseCount ? 272000 : 136000;
  const salaryDeduction = Math.min(227000, salaryIncome);
  const taxableIncome = Math.max(0, annualIncome - exemption - standardDeduction - salaryDeduction);
  const bracket = INCOME_TAX_BRACKETS_115.find((item) => taxableIncome <= item.ceiling);
  return Math.max(0, taxableIncome * bracket.rate - bracket.deduction);
}

function tableAmount(value, table) {
  const numericValue = Math.max(0, Number(value) || 0);
  return table.find(([ceiling]) => numericValue <= ceiling)?.[1] || 0;
}

function annualAssetTax(item) {
  if (item.taxCategory === "vehicle") {
    return tableAmount(item.vehicleCC, VEHICLE_LICENSE_TAX)
      + (item.vehicleCC >= 251 ? Math.round(tableAmount(item.vehicleCC, VEHICLE_ROAD_FEE) * (item.fuel === "diesel" ? 0.6 : 1)) : 0);
  }
  if (item.taxCategory === "house") {
    return Math.max(0, Number(item.houseTaxBase) || 0) * Math.max(0, Number(item.houseTaxRate) || 0) / 100;
  }
  return 0;
}

function assetTaxAtDate(item, date) {
  if (item.sale === "yes" && item.endDate === date) return 0;
  return isDateActive(date, item.startDate, item.endDate) ? annualAssetTax(item) : 0;
}

function applyAnnualChange(value, annualRate, years, mode = "compound") {
  const rate = Math.max(-100, Number(annualRate) || 0) / 100;
  const factor = mode === "simple"
    ? 1 + rate * Math.max(0, years)
    : Math.pow(1 + rate, Math.max(0, years));
  return Number(value || 0) * Math.max(0, factor);
}

function growthModeLabel(mode) {
  return mode === "simple" ? "單利" : "複利";
}

function incomeTypeLabel(type) {
  return INCOME_TYPE_OPTIONS[type] || INCOME_TYPE_OPTIONS.salary;
}

function assetValueAtDate(item, date) {
  if (!isDateActive(date, item.startDate, item.endDate)) return 0;
  const yearsHeld = monthsBetween(item.startDate, date) / 12;
  return Math.max(0, applyAnnualChange(item.value, item.annualGrowthRate, yearsHeld, item.growthMode));
}

function isRealEstateAsset(item) {
  return item.assetClass === "realEstate";
}

function fixedExpenseAtDate(item, date, next = addYearsToIso(date, 1)) {
  if (item.startDate >= next || (item.endDate && item.endDate < date)) return 0;
  let total = 0;
  let month = monthsBetween(item.startDate, date);
  for (let i = 0; i < 15; i++, month++) {
    const due = addMonthsToIso(item.startDate, month);
    if (due >= next || (item.endDate && due > item.endDate)) break;
    if (due >= date) total += Math.max(0, applyAnnualChange(item.monthlyAmount, item.annualGrowthRate, Math.floor(month / 12), item.growthMode));
  }
  return total;
}

function annualExpenseAtDate(date, input, mainIncome = 0, sideIncome = 0, incomeType = input.incomeType, livingExpenseRate = 0) {
  const income = Math.max(0, Number(mainIncome) || 0) + Math.max(0, Number(sideIncome) || 0);
  const baseYear = Math.max(0, new Date(date).getFullYear() - new Date(input.planStartDate).getFullYear());
  const inflationFactor = Math.pow(1 + input.inflation / 100, baseYear);
  const livingExpense = livingExpenseRate > 0
    ? Math.max(0, Number(income) || 0) * livingExpenseRate / 100
    : input.monthlyLivingExpense * 12 * inflationFactor;
  const resourceExpense = [...heldAssets, ...debtItems]
    .filter((item) => isDateActive(date, item.startDate, item.endDate) && !(item.sale === "yes" && item.endDate === date))
    .flatMap((item) => item.costs)
    .reduce((sum, cost) => sum + cost.annualAmount, 0);
  const debtRepayment = debtItems.reduce((sum, item) => sum + debtPaymentForYear(item, date, date === input.planStartDate, input.yearEnd), 0);
  const incomeTax = estimateIncomeTax(mainIncome, sideIncome, input, incomeType);
  const assetTax = heldAssets.reduce((sum, item) => sum + assetTaxAtDate(item, date), 0);
  const fixedExpense = fixedExpenses.reduce((sum, item) => sum + fixedExpenseAtDate(item, date, input.yearEnd), 0);
  return {
    total: livingExpense + fixedExpense + resourceExpense + debtRepayment + incomeTax + assetTax,
    tax: incomeTax + assetTax,
    incomeTax,
    assetTax,
    livingExpense,
    resourceExpense,
    fixedExpense,
    debtRepayment
  };
}

function financialAtAge(age, input) {
  const date = dateForAge(age, input);
  input = {...input, taxAge: age, yearEnd: dateForAge(age + 1, input)};
  const baseYear = age - input.currentAge;
  const activeStage = financeStages.filter(
    (stage) => isDateActive(date, stage.startDate, stage.endDate)
  ).at(-1);
  if (activeStage) {
    const stageYear = Math.floor(monthsBetween(activeStage.startDate, date) / 12);
    const mainIncome = Math.max(0, applyAnnualChange(
      activeStage.annualIncome,
      activeStage.incomeGrowth,
      stageYear,
      activeStage.incomeGrowthMode
    ));
    const sideIncome = Math.max(0, applyAnnualChange(
      activeStage.sideIncome,
      activeStage.sideIncomeGrowth,
      stageYear,
      activeStage.sideIncomeGrowthMode
    ));
    const income = mainIncome + sideIncome;
    const expenses = annualExpenseAtDate(date, input, mainIncome, sideIncome, activeStage.incomeType, activeStage.livingExpenseRate);
    const stageExtraExpense = activeStage.extraMonthlyExpense * 12
      * Math.pow(1 + input.inflation / 100, stageYear);
    return {
      date,
      income,
      mainIncome,
      sideIncome,
      expense: expenses.total + stageExtraExpense,
      tax: expenses.tax,
      incomeTax: expenses.incomeTax,
      assetTax: expenses.assetTax,
      fixedExpense: expenses.fixedExpense,
      consumptionExpense: expenses.livingExpense + expenses.fixedExpense + expenses.resourceExpense
        + expenses.assetTax + stageExtraExpense,
      debtRepayment: expenses.debtRepayment,
      stageId: activeStage.id,
      stageName: activeStage.name
    };
  }

  const retired = input.retirementAge > 0 && age >= input.retirementAge;
  const pension = retired ? Math.max(0, input.monthlyPension || 0) * 12 : 0;
  const incomeActive = !retired && isDateActive(date, input.incomeStartDate, input.incomeEndDate);
  const mainIncome = incomeActive
    ? Math.max(0, applyAnnualChange(input.annualIncome, input.incomeGrowth, baseYear, input.incomeGrowthMode))
    : 0;
  const sideIncome = incomeActive
    ? Math.max(0, applyAnnualChange(input.sideIncome, input.sideIncomeGrowth, baseYear, input.sideIncomeGrowthMode))
    : 0;
  const income = mainIncome + sideIncome + pension;
  const expenses = annualExpenseAtDate(date, input, mainIncome, sideIncome, input.incomeType);
  return {
    pension,
    date,
    income,
    mainIncome,
    sideIncome,
    expense: expenses.total,
    tax: expenses.tax,
    incomeTax: expenses.incomeTax,
    assetTax: expenses.assetTax,
    fixedExpense: expenses.fixedExpense,
    consumptionExpense: expenses.livingExpense + expenses.fixedExpense + expenses.resourceExpense + expenses.assetTax,
    debtRepayment: expenses.debtRepayment,
    stageId: null,
    stageName: retired ? "退休" : "目前基準"
  };
}

function estimateStageAnnualExpense(stage) {
  const input = readInputs();
  const startDate = stage.startDate || input.planStartDate;
  const mainIncome = Math.max(0, Number(stage.annualIncome) || 0);
  const sideIncome = Math.max(0, Number(stage.sideIncome) || 0);
  const income = mainIncome + sideIncome;
  const expenses = annualExpenseAtDate(startDate, {...input, taxAge: dateToAge(startDate, input)}, mainIncome, sideIncome, stage.incomeType, stage.livingExpenseRate);
  const estimatedAge = Math.min(100, Math.max(
    input.currentAge,
    input.currentAge + Math.floor(monthsBetween(input.planStartDate, startDate) / 12)
  ));
  const premium = activePoliciesAt(estimatedAge)
    .reduce((sum, policy) => sum + premiumAtAge(policy, estimatedAge), 0);
  const extraExpense = Math.max(0, Number(stage.extraMonthlyExpense) || 0) * 12;
  return {
    total: expenses.total + premium + extraExpense,
    tax: expenses.tax,
    premium
  };
}

function roundUp(value, step) {
  return Math.ceil(value / step) * step;
}

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}

function calculateRecommendations() {
  const input = readInputs();
  const financial = financialAtAge(input.currentAge, input);
  const monthlyExpense = financial.expense / 12;
  const currentNeeds = needsAtAge(input.currentAge, input, financial);
  return {
    death: roundUp(currentNeeds.death, 100000),
    accidentTarget: roundUp(financial.income * 5, 100000),
    medicalDaily: roundUp(Math.max(3000, monthlyExpense / 30), 500),
    cancerTarget: roundUp(clamp(financial.income * 2, 1000000, 3000000), 100000),
    criticalTarget: roundUp(clamp(financial.income * 1.5, 1000000, 3000000), 100000),
    ltcMonthly: roundUp(clamp(monthlyExpense * 2, 50000, 150000), 5000)
  };
}

function renderRecommendations() {
  lastRecommendations = calculateRecommendations();
  const lifeStage = document.getElementById("lifeStage").value;
  document.getElementById("stagePriority").textContent = LIFE_STAGE_PRIORITIES[lifeStage];
  document.getElementById("deathRecommendation").textContent = formatMoney(lastRecommendations.death, true);
  document.getElementById("accidentRecommendation").textContent = formatMoney(lastRecommendations.accidentTarget, true);
  document.getElementById("medicalRecommendation").textContent = `${formatMoney(lastRecommendations.medicalDaily)}/日`;
  document.getElementById("cancerRecommendation").textContent = formatMoney(lastRecommendations.cancerTarget, true);
  document.getElementById("criticalRecommendation").textContent = formatMoney(lastRecommendations.criticalTarget, true);
  document.getElementById("ltcRecommendation").textContent = `${formatMoney(lastRecommendations.ltcMonthly, true)}/月`;
  const input = readInputs();
  const familyLabel = input.maritalStatus === "married" ? "已婚" : "單身";
  const dependentLabel = input.dependentsCount > 0
    ? `${Math.floor(input.dependentsCount)} 位受扶養人，預計 ${Math.floor(input.dependentSupportYears)} 年`
    : "無受扶養人";
  document.getElementById("familyResponsibilitySummary").textContent = `${familyLabel}｜${dependentLabel}`;
}

function renderComputedExpense() {
  const input = readInputs();
  const financial = financialAtAge(input.currentAge, input);
  const premium = activePoliciesAt(input.currentAge).reduce(
    (sum, policy) => sum + premiumAtAge(policy, input.currentAge),
    0
  );
  document.getElementById("computedAnnualExpense").textContent = formatMoney(financial.expense + premium);
  document.getElementById("computedAnnualTax").textContent = formatMoney(financial.tax);
}

function policyPeriod(policy) {
  if (policy.contractType !== "rider") return policy;
  const parent = policies.find(p => p.contractType === "main" && p.id === policy.parentId);
  return parent ? {
    startAge: Math.max(parent.startAge, policy.startAge),
    endAge: Math.min(parent.endAge, policy.endAge)
  } : { startAge: 101, endAge: -1 };
}

function activePoliciesAt(age) {
  return policies.filter(policy => {
    const period = policyPeriod(policy);
    return age >= period.startAge && age <= period.endAge;
  });
}

function premiumAtAge(policy, age) {
  const periodBounds = policyPeriod(policy);
  if (age < periodBounds.startAge || age > periodBounds.endAge || (policy.payUntil && age > policy.payUntil)) return 0;
  if (policy.premiumMode !== "stepped") return policy.premium;
  const period = policy.premiumSchedule.filter(
    (item) => age >= item.startAge && age <= item.endAge
  ).at(-1);
  return period ? period.annualPremium : 0;
}

function coverageEquivalent(benefit, input) {
  if (benefit.unit === "daily") {
    return benefit.amount * 180;
  }
  if (benefit.unit === "monthly") {
    return benefit.amount * 12 * input.ltcYears;
  }
  if (benefit.unit === "perEvent") {
    return benefit.amount * 3;
  }
  return benefit.amount;
}

function needsAtAge(age, input, financial) {
  const year = age - input.currentAge;
  const inflationFactor = Math.pow(1 + input.inflation / 100, year);
  const income = financial.income;
  const grossDebtNeed = debtItems
    .reduce((sum, item) => sum + debtBalanceAtDate(item, financial.date), 0);
  const supportYearsRemaining = Math.max(0, input.dependentSupportYears - year);
  const activeDependents = supportYearsRemaining > 0 ? Math.max(0, Math.floor(input.dependentsCount)) : 0;
  const estateAssetValue = heldAssets.filter(item => !(item.sale === "yes" && item.endDate === financial.date))
    .reduce((sum, item) => sum + assetValueAtDate(item, financial.date), 0);
  const debtNeed = activeDependents > 0 || input.maritalStatus === "married"
    ? grossDebtNeed
    : Math.max(0, grossDebtNeed - estateAssetValue);
  const annualFamilyLiving = input.monthlyLivingExpense * 12 * inflationFactor;
  let responsibilityNeed;
  if (activeDependents > 0) {
    responsibilityNeed = Math.max(income * 5, annualFamilyLiving * supportYearsRemaining);
  } else if (input.maritalStatus === "married") {
    responsibilityNeed = Math.max(income * 3, annualFamilyLiving * 5);
  } else {
    responsibilityNeed = annualFamilyLiving * 2;
  }
  const deathNeed = responsibilityNeed + debtNeed;
  const accidentStep = income > 0 ? 1 : age < 80 ? 0.55 : 0.25;

  return {
    death: deathNeed,
    accident: input.accidentTarget * inflationFactor * accidentStep,
    medical: input.medicalDaily * inflationFactor * 180,
    cancer: input.cancerTarget * inflationFactor,
    critical: input.criticalTarget * inflationFactor,
    ltc: input.ltcMonthly * inflationFactor * 12 * input.ltcYears
  };
}

function isShortTermConsumerDebt(item) {
  const description = `${item.name || ""} ${item.type || ""}`;
  if (/房貸|房屋|不動產|投資|融資|企業|營運/.test(description)) return false;
  if (/信用卡|卡債|現金卡|消費|信貸|小額|短期|學貸/.test(description)) return true;
  return Number(item.loanYears) > 0 && Number(item.loanYears) <= 5;
}

function safeRatio(numerator, denominator) {
  if (numerator === 0) return 0;
  if (!(denominator > 0)) return null;
  return numerator / denominator * 100;
}

function financialRatiosAtAge(financial, premium, { liquidAssets, investmentAssets, heldAssetValue, debtValue }) {
  const shortTermDebtValue = debtItems
    .filter(isShortTermConsumerDebt)
    .reduce((sum, item) => sum + debtScheduleForYear(item, financial.date, false, financial.yearEnd).balance, 0);
  const financingDebtValue = Math.max(0, debtValue - shortTermDebtValue);
  const positiveLiquidAssets = Math.max(0, liquidAssets);
  const financingAssets = Math.max(0, investmentAssets) + Math.max(0, heldAssetValue);
  const grossAssets = positiveLiquidAssets + financingAssets;
  const afterTaxIncome = Math.max(0, financial.income - financial.incomeTax);
  const financialPayments = financial.debtRepayment + premium;
  const netSavings = afterTaxIncome - financial.consumptionExpense - financialPayments;
  return {
    shortTermDebt: safeRatio(shortTermDebtValue, positiveLiquidAssets),
    financing: safeRatio(financingDebtValue, financingAssets),
    overallDebt: safeRatio(debtValue, grossAssets),
    consumption: safeRatio(financial.consumptionExpense, afterTaxIncome),
    financialBurden: safeRatio(financialPayments, afterTaxIncome),
    netSavings: safeRatio(netSavings, afterTaxIncome)
  };
}

function annualCycleMultiplier(cycle) {
  return cycle === "monthly" ? 12 : cycle === "quarterly" ? 4 : 1;
}

function periodicContributionFutureValue(amount, annualRate, cycle) {
  const periods = annualCycleMultiplier(cycle);
  const periodicAmount = Math.max(0, Number(amount) || 0);
  if (!periods || !periodicAmount) return 0;
  const rate = Math.max(-100, Number(annualRate) || 0) / 100;
  if (!rate) return periodicAmount * periods;
  if (rate === -1) return 0;
  const periodRate = Math.expm1(Math.log1p(rate) / periods);
  return periodicAmount * rate / periodRate * (1 + periodRate);
}

function investmentForYear(item, openingBalance, date, recurringAmount, firstYear, yearEnd = addYearsToIso(date, 1)) {
  const origin = item.startDate || date;
  if (origin >= yearEnd || (item.endDate && item.endDate < date)) {
    return { balance: 0, contribution: 0, liquidation: openingBalance };
  }
  const start = origin > date ? origin : date;
  const end = item.endDate && item.endDate < yearEnd ? item.endDate : yearEnd;
  if (end < start) return { balance: 0, contribution: 0, liquidation: openingBalance };
  const yearDays = (Date.parse(yearEnd) - Date.parse(date)) / 86400000;
  const rate = Math.max(-100, Number(item.returnRate) || 0) / 100;
  const growth = (from) => Math.pow(1 + rate, Math.max(0, (Date.parse(end) - Date.parse(from)) / 86400000 / yearDays));
  let contribution = firstYear || origin >= date ? Math.max(0, Number(item.lumpSum) || 0) : 0;
  let balance = (openingBalance + contribution) * growth(start);
  const step = item.cycle === "quarterly" ? 3 : item.cycle === "yearly" ? 12 : 1;
  let month = Math.floor(monthsBetween(origin, start) / step) * step;
  let dueDate = addMonthsToIso(origin, month);
  while (dueDate < start) {
    month += step;
    dueDate = addMonthsToIso(origin, month);
  }
  while (dueDate < end) {
    const amount = Math.max(0, Number(recurringAmount) || 0);
    contribution += amount;
    balance += amount * growth(dueDate);
    month += step;
    dueDate = addMonthsToIso(origin, month);
  }
  const liquidates = Boolean(item.endDate && item.endDate <= yearEnd);
  return { balance: liquidates ? 0 : balance, contribution, liquidation: liquidates ? balance : 0 };
}

function recurringInvestmentAmountAtAge(item, age) {
  if (!Array.isArray(item.contributionSchedule) || !item.contributionSchedule.length) {
    return item.recurringAmount;
  }
  const row = item.contributionSchedule
    .filter((schedule) => age >= schedule.startAge && age <= schedule.endAge)
    .at(-1);
  return row ? row.recurringAmount : 0;
}

// New purchases and drawdowns are booked in [date, next); maturity is paid at period close.
function transactionsForYear(date, next) {
  const inYear = day => day && day >= date && day < next;
  let purchase = 0, proceeds = 0, heldAssetValue = 0, realEstateValue = 0;
  for (const item of heldAssets) {
    if (item.transfer === "yes" && inYear(item.startDate)) purchase += item.value;
    if (item.sale === "yes" && inYear(item.endDate)) proceeds += item.saleAmount;
    if (item.startDate >= next || (item.endDate && item.endDate < next)) continue;
    const value = assetValueAtDate(item, next);
    heldAssetValue += value;
    if (isRealEstateAsset(item)) realEstateValue += value;
  }
  const drawdown = debtItems.reduce((sum, d) =>
    sum + (d.transfer === "yes" && inYear(d.startDate) ? d.value : 0), 0);
  return { purchase, proceeds, drawdown, heldAssetValue, realEstateValue };
}

// Simple ACT/365, accrued value is not available cash until maturity.
function depositForYear(item, date, next, base) {
  const start = item.startDate < base ? base : item.startDate;
  if (!item.endDate || start >= next || item.endDate < date || (item.endDate === date && date !== base && start !== date))
    return {balance:0, contribution:0, liquidation:0};
  const principal = Math.max(0, Number(item.lumpSum) || 0) + (item.startDate <= base ? item.openingValue || 0 : 0);
  const due = item.endDate <= next;
  const days = Math.max(0, (Date.parse(due ? item.endDate : next) - Date.parse(start)) / 86400000);
  const value = principal * (1 + Math.max(0, item.returnRate) * days / 36500);
  return { balance: due ? 0 : value, contribution: start >= date ? Math.max(0, item.lumpSum) : 0, liquidation: due ? value : 0 };
}

function projectPlan() {
  const input = readInputs();
  let liquidBalance = input.assets;
  const market = investments.filter(i => i.product !== "deposit");
  const deposits = investments.filter(i => i.product === "deposit");
  const investmentBalances = Object.fromEntries(market.map(item => [item.id,
    item.startDate <= input.planStartDate && (!item.endDate || item.endDate >= input.planStartDate)
      ? item.openingValue || 0 : 0]));
  const policyInvestmentBalances = Object.fromEntries(
    policies
      .filter((policy) => policy.productType === "investmentLinked")
      .map((policy) => [policy.id, 0])
  );
  const rows = [];

  for (let age = input.currentAge; age <= 100; age += 1) {
    const financial = financialAtAge(age, input);
    const next = dateForAge(age + 1, input);
    financial.yearEnd = next;
    const income = financial.income;
    const expense = financial.expense;
    const active = activePoliciesAt(age);
    const premium = active.reduce((sum, policy) => sum + premiumAtAge(policy, age), 0);
    const premiumCashCharge = input.premiumCashCapRate > 0
      && age >= input.premiumCashCapStartAge
      && age <= input.premiumCashCapEndAge
      ? Math.max(0, premium - income * input.premiumCashCapRate / 100)
      : 0;
    const needs = needsAtAge(age, input, financial);
    const coverage = Object.fromEntries(CATEGORY_DEFS.map((item) => [item.key, 0]));

    active.forEach((policy) => {
      policy.benefits.forEach((benefit) => {
        coverage[benefit.category] += coverageEquivalent(benefit, input);
      });
    });

    const gaps = {};
    CATEGORY_DEFS.forEach((item) => {
      gaps[item.key] = Math.max(0, needs[item.key] - coverage[item.key]);
    });

    const rebalanceRows = market
      .map((item) => ({
        id: item.id,
        row: item.rebalanceSchedule?.find((schedule) => schedule.age === age),
        active: (!item.endDate || item.endDate > financial.date)
          && item.startDate <= financial.date
      }))
      .filter(({ row, active }) => row && active);
    let rebalanceLiquidation = 0;
    if (rebalanceRows.length) {
      const total = Object.values(investmentBalances).reduce((sum, value) => sum + value, 0);
      const weightSum = rebalanceRows.reduce((sum, { row }) => sum + Math.max(0, Number(row.targetWeight) || 0), 0);
      Object.keys(investmentBalances).forEach((id) => { investmentBalances[id] = 0; });
      rebalanceRows.forEach(({ id, row }) => {
        investmentBalances[id] = total * Math.max(0, Number(row.targetWeight) || 0) / Math.max(1, weightSum);
      });
      rebalanceLiquidation = total - Object.values(investmentBalances).reduce((sum, value) => sum + value, 0);
    }
    let investmentContribution = 0;
    let investmentLiquidation = rebalanceLiquidation;
    market.forEach((item) => {
      const result = investmentForYear(item, investmentBalances[item.id], financial.date,
        recurringInvestmentAmountAtAge(item, age), age === input.currentAge, next);
      investmentBalances[item.id] = result.balance;
      investmentContribution += result.contribution;
      investmentLiquidation += result.liquidation;
    });

    let policyInvestmentContribution = 0;
    let policyInvestmentLiquidation = 0;
    policies.filter((policy) => policy.productType === "investmentLinked").forEach((policy) => {
      const period = policyPeriod(policy);
      if (period.endAge < period.startAge) return;
      const item = {
        startDate: dateForAge(period.startAge, input),
        endDate: dateForAge(period.endAge + 1, input),
        lumpSum: policy.investmentMode === "lumpSum" ? policy.investmentAmount : 0,
        cycle: policy.investmentCycle,
        returnRate: policy.investmentReturnRate
      };
      const amount = policy.investmentMode === "recurring" ? policy.investmentAmount : 0;
      const result = investmentForYear(item, policyInvestmentBalances[policy.id], financial.date,
        amount, age === input.currentAge, next);
      policyInvestmentBalances[policy.id] = result.balance;
      policyInvestmentContribution += result.contribution;
      policyInvestmentLiquidation += result.liquidation;
    });

    let depositAssets = 0, depositContribution = 0, depositLiquidation = 0;
    for (const item of deposits) {
      const result = depositForYear(item, financial.date, next, input.planStartDate);
      depositAssets += result.balance;
      depositContribution += result.contribution;
      depositLiquidation += result.liquidation;
    }
    const totalInvestmentContribution = investmentContribution + policyInvestmentContribution + depositContribution;
    const totalInvestmentLiquidation = investmentLiquidation + policyInvestmentLiquidation + depositLiquidation;

    const cashGrowthRate = Math.max(-100, Number(input.cashReturnRate) || 0) / 100;
    const openingCash = liquidBalance;
    const cashInterest = age === input.currentAge ? 0 : Math.max(0, openingCash) * cashGrowthRate;
    const operatingSurplus = income - expense - premium;
    const {purchase, proceeds, drawdown, heldAssetValue, realEstateValue} = transactionsForYear(financial.date, next);
    liquidBalance += cashInterest + operatingSurplus - totalInvestmentContribution + totalInvestmentLiquidation
      - purchase + proceeds + drawdown;
    const marketInvestmentTotal = Object.values(investmentBalances).reduce((sum, value) => sum + value, 0);
    const policyInvestmentTotal = Object.values(policyInvestmentBalances).reduce((sum, value) => sum + value, 0);
    const investmentTotal = marketInvestmentTotal + policyInvestmentTotal + depositAssets;
    const debtValue = debtItems
      .reduce((sum, item) => sum + debtScheduleForYear(item, financial.date, false, next).balance, 0);
    const netAssets = liquidBalance + investmentTotal + heldAssetValue - debtValue;
    const financialRatios = financialRatiosAtAge(
      financial,
      premium,
      { liquidAssets: liquidBalance, investmentAssets: investmentTotal, heldAssetValue, debtValue }
    );

    rows.push({
      age,
      date: financial.date,
      purchase, proceeds, drawdown, depositAssets, depositContribution, depositLiquidation,
      income,
      mainIncome: financial.mainIncome,
      pension: financial.pension || 0,
      sideIncome: financial.sideIncome,
      expense,
      tax: financial.tax,
      incomeTax: financial.incomeTax,
      assetTax: financial.assetTax,
      fixedExpense: financial.fixedExpense,
      premium,
      premiumCashCharge,
      openingCash,
      cashInterest,
      operatingSurplus,
      consumptionExpense: financial.consumptionExpense,
      debtRepayment: financial.debtRepayment,
      assets: netAssets,
      liquidAssets: liquidBalance,
      investmentAssets: investmentTotal,
      marketInvestmentAssets: marketInvestmentTotal,
      policyInvestmentAssets: policyInvestmentTotal,
      heldAssetValue,
      realEstateValue,
      equivalentAssets: liquidBalance + investmentTotal + realEstateValue,
      debtValue,
      investmentContribution: totalInvestmentContribution,
      investmentLiquidation: totalInvestmentLiquidation,
      marketInvestmentContribution: investmentContribution,
      marketInvestmentLiquidation: investmentLiquidation,
      policyInvestmentContribution,
      policyInvestmentLiquidation,
      financialRatios,
      financeStage: financial.stageName,
      needs,
      coverage,
      gaps,
      totalGap: CORE_LUMP_SUM_GAP_KEYS.reduce((sum, key) => sum + gaps[key], 0),
      allEquivalentGap: Object.values(gaps).reduce((sum, value) => sum + value, 0),
      activeCount: active.length
    });
  }

  return rows;
}

function formatMoney(value, compact = false) {
  if (!Number.isFinite(value)) {
    return "無法估算";
  }
  const sign = value <= -0.5 ? "-" : "";
  const absolute = Math.abs(value);
  if (compact && absolute >= 100000000) {
    return `${sign}${(absolute / 100000000).toFixed(1)}億`;
  }
  if (compact && absolute >= 10000) {
    return `${sign}${(absolute / 10000).toFixed(0)}萬`;
  }
  return `${sign}${Math.round(absolute).toLocaleString("zh-TW")}`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function categoryOptions(selected) {
  return CATEGORY_DEFS.map(
    (item) =>
      `<option value="${item.key}" ${item.key === selected ? "selected" : ""}>${item.label}</option>`
  ).join("");
}

function benefitTypeOptions(category, selected) {
  return BENEFIT_TYPES[category].map(
    (type) => `<option value="${type}" ${type === selected ? "selected" : ""}>${type}</option>`
  ).join("");
}

function benefitUnitOptions(selected) {
  return BENEFIT_UNITS.map(
    (unit) => `<option value="${unit.key}" ${unit.key === selected ? "selected" : ""}>${unit.label}</option>`
  ).join("");
}

function benefitLabel(benefit) {
  const unit = BENEFIT_UNITS.find((item) => item.key === benefit.unit)?.label || "一次給付";
  return `${benefit.type} ${formatMoney(benefit.amount, true)}／${unit}`;
}

function mainPolicyOptions(selected, currentPolicyId) {
  const options = policies
    .filter((policy) => policy.contractType === "main" && policy.id !== currentPolicyId)
    .map((policy) => `<option value="${policy.id}" ${policy.id === selected ? "selected" : ""}>${escapeHtml(policy.name)}</option>`)
    .join("");
  return `<option value="">未指定</option>${options}`;
}

function editorList(type) {
  if (type === "stage") return financeStages;
  if (type === "investment") return investments;
  if (type === "fixedExpense") return fixedExpenses;
  if (type === "asset") return heldAssets;
  if (type === "debt") return debtItems;
  if (type === "policy") return policies;
  return [];
}

function newEditorDraft(type) {
  if (type === "stage") return blankFinanceStage();
  if (type === "investment") return blankInvestment();
  if (type === "fixedExpense") return blankFixedExpense();
  if (type === "asset") return blankResource("asset");
  if (type === "debt") return blankResource("debt");
  return blankPolicy();
}

function editorTitle(type, isNew) {
  const labels = { stage: "人生階段", investment: "投資項目", fixedExpense: "固定支出", asset: "持有資產", debt: "負債", policy: "保單" };
  return `${isNew ? "新增" : "編輯"}${labels[type]}`;
}

function renderStageManager() {
  const items = financeStages.length ? financeStages.map((stage, index) => {
    const estimate = estimateStageAnnualExpense(stage);
    return `
    <section class="entity-summary modal-entity-summary" data-stage-index="${index}">
      <strong>${escapeHtml(stage.name)}</strong>
      <span>${stage.startDate || "-"} 至 ${stage.endDate || "持續"}</span>
      <span>${incomeTypeLabel(stage.incomeType)}｜主業 ${formatMoney(stage.annualIncome, true)}・${stage.incomeGrowth}% ${growthModeLabel(stage.incomeGrowthMode)}｜副業 ${formatMoney(stage.sideIncome, true)}・${stage.sideIncomeGrowth}% ${growthModeLabel(stage.sideIncomeGrowthMode)}｜生活支出 ${stage.livingExpenseRate || "基本"}${stage.livingExpenseRate ? "%" : ""}｜額外月支出 ${formatMoney(stage.extraMonthlyExpense, true)}｜系統估算年支出 ${formatMoney(estimate.total, true)}｜稅務 ${formatMoney(estimate.tax, true)}</span>
      <div class="entity-summary-actions">
        <button type="button" class="detail-btn" data-editor-action="edit-stage-modal">編輯</button>
        <button type="button" class="delete-btn" data-editor-action="delete-stage-modal">刪除</button>
      </div>
    </section>`;
  }).join("") : `<p class="empty-list">尚未設定未來階段。</p>`;
  return `<div class="modal-subsection-head">
      <div><strong>人生階段</strong><p class="modal-help">主畫面只顯示第一階段，其餘階段集中在此管理。</p></div>
      <button type="button" class="add-benefit-btn" data-editor-action="add-stage-modal">新增階段</button>
    </div>
    <div class="entity-summary-list">${items}</div>`;
}

function openStageManager() {
  editorType = "stage-list";
  editorIndex = null;
  editorDraft = {};
  document.getElementById("editModalTitle").textContent = "人生階段｜更多編輯";
  document.querySelector('#editModalForm button[type="submit"]').innerHTML = `${iconMarkup("check")}完成`;
  renderEditorFields();
  showEntityEditor();
}

function renderSimpleEditor() {
  if (editorType === "investment" && editorDraft.product === "deposit") {
    return `<div class="modal-field-grid">
      <label>定存名稱<input data-draft-field="name" value="${escapeHtml(editorDraft.name)}"></label>
      <label>年利率 %<input required type="number" min="0" max="100" step="any" data-draft-field="returnRate" value="${editorDraft.returnRate}"></label>
      <label>期初已有本金（不扣現金）<input type="number" min="0" step="any" data-draft-field="openingValue" value="${editorDraft.openingValue || 0}"></label>
      <label>新存入本金（扣現金）<input type="number" min="0" step="any" data-draft-field="lumpSum" value="${editorDraft.lumpSum}"></label>
      <label>起存日<input required type="date" data-draft-field="startDate" value="${editorDraft.startDate}"></label>
      <label>到期日<input required type="date" data-draft-field="endDate" value="${editorDraft.endDate}"></label>
      <p class="modal-help full-field">單利，實際天數 ÷ 365。從起存日與規劃基準日較晚者開始計息。未到期列入定存本息，不參與再平衡；到期結清轉回現金，不自動續存。未扣稅費。</p>
    </div>`;
  }
  if (editorType === "stage") {
    const estimate = estimateStageAnnualExpense(editorDraft);
    return `<div class="modal-field-grid">
      <label>階段名稱<input data-draft-field="name" value="${escapeHtml(editorDraft.name)}"></label>
      <label>年主業收入<input data-draft-field="annualIncome" type="number" min="0" step="any" value="${editorDraft.annualIncome}"></label>
      <label>主業年增(減)率 %<input data-draft-field="incomeGrowth" type="number" min="-100" max="100" step="0.1" value="${editorDraft.incomeGrowth}"></label>
      <label>主業增減模式<select data-draft-field="incomeGrowthMode"><option value="compound" ${editorDraft.incomeGrowthMode === "compound" ? "selected" : ""}>複利</option><option value="simple" ${editorDraft.incomeGrowthMode === "simple" ? "selected" : ""}>單利</option></select></label>
      <label>收入制度<select data-draft-field="incomeType">${Object.entries(INCOME_TYPE_OPTIONS).map(([value, label]) => `<option value="${value}" ${editorDraft.incomeType === value ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      <label>年副業收入<input data-draft-field="sideIncome" type="number" min="0" step="any" value="${editorDraft.sideIncome}"></label>
      <label>副業年增(減)率 %<input data-draft-field="sideIncomeGrowth" type="number" min="-100" max="100" step="0.1" value="${editorDraft.sideIncomeGrowth}"></label>
      <label>副業增減模式<select data-draft-field="sideIncomeGrowthMode"><option value="compound" ${editorDraft.sideIncomeGrowthMode === "compound" ? "selected" : ""}>複利</option><option value="simple" ${editorDraft.sideIncomeGrowthMode === "simple" ? "selected" : ""}>單利</option></select></label>
      <label>生活支出比例 %<input data-draft-field="livingExpenseRate" type="number" min="0" max="100" step="0.1" value="${editorDraft.livingExpenseRate || 0}"></label>
      <label>開始日<input data-draft-field="startDate" type="date" value="${editorDraft.startDate}"></label>
      <label>結束日<input data-draft-field="endDate" type="date" value="${editorDraft.endDate}"></label>
      <label>每月額外支出<input data-draft-field="extraMonthlyExpense" type="number" min="0" step="any" value="${editorDraft.extraMonthlyExpense}"></label>
      <div class="loan-calculator stage-expense-preview full-field"><span>系統估算年支出 ${formatMoney(estimate.total)}｜月均 ${formatMoney(estimate.total / 12)}｜其中稅務 ${formatMoney(estimate.tax)}</span></div>
      <label class="full-field">文字敘述<textarea data-draft-field="note" rows="3">${escapeHtml(editorDraft.note)}</textarea></label>
    </div>`;
  }
  if (editorType === "fixedExpense") {
    return `<div class="modal-field-grid">
      <label>支出項目<input data-draft-field="name" value="${escapeHtml(editorDraft.name)}"></label>
      <label>每月金額<input data-draft-field="monthlyAmount" type="number" min="0" step="any" value="${editorDraft.monthlyAmount}"></label>
      <label>預估年增(減)率 %<input data-draft-field="annualGrowthRate" type="number" min="-100" max="100" step="0.1" value="${editorDraft.annualGrowthRate}"></label>
      <label>增減模式<select data-draft-field="growthMode"><option value="compound" ${editorDraft.growthMode === "compound" ? "selected" : ""}>複利</option><option value="simple" ${editorDraft.growthMode === "simple" ? "selected" : ""}>單利</option></select></label>
      <label>開始日<input data-draft-field="startDate" type="date" value="${editorDraft.startDate}"></label>
      <label>結束日<input data-draft-field="endDate" type="date" value="${editorDraft.endDate}"></label>
      <label class="full-field">文字敘述<textarea data-draft-field="note" rows="3">${escapeHtml(editorDraft.note)}</textarea></label>
    </div>`;
  }
  if (editorType === "investment") {
    const scheduleRows = editorDraft.contributionSchedule?.length ? editorDraft.contributionSchedule.map((row, index) => `
      <div class="annual-cost-row" data-contribution-index="${index}">
        <label>起始年齡<input data-contribution-field="startAge" type="number" min="0" step="1" value="${row.startAge}"></label>
        <label>結束年齡<input data-contribution-field="endAge" type="number" min="0" step="1" value="${row.endAge}"></label>
        <label>定期定額<input data-contribution-field="recurringAmount" type="number" min="0" step="any" value="${row.recurringAmount}"></label>
        <button type="button" class="delete-btn" data-editor-action="remove-contribution" data-contribution-index="${index}">刪除</button>
      </div>
    `).join("") : `<p class="empty-list">尚未設定分年定期定額。</p>`;
    return `<div class="modal-field-grid">
      <label>投資項目<input data-draft-field="name" value="${escapeHtml(editorDraft.name)}"></label>
      <label>期初市值（不扣現金）<input data-draft-field="openingValue" type="number" min="0" step="any" value="${editorDraft.openingValue || 0}"></label>
      <label>一次新投入（扣現金）<input data-draft-field="lumpSum" type="number" min="0" step="any" value="${editorDraft.lumpSum}"></label>
      <label>定期定額<input data-draft-field="recurringAmount" type="number" min="0" step="any" value="${editorDraft.recurringAmount}"></label>
      <label>週期<select data-draft-field="cycle">
        <option value="monthly" ${editorDraft.cycle === "monthly" ? "selected" : ""}>每月</option>
        <option value="quarterly" ${editorDraft.cycle === "quarterly" ? "selected" : ""}>每季</option>
        <option value="yearly" ${editorDraft.cycle === "yearly" ? "selected" : ""}>每年</option>
      </select></label>
      <label>預期年報酬率 %<input data-draft-field="returnRate" type="number" step="0.1" value="${editorDraft.returnRate}"></label>
      <label>開始日<input data-draft-field="startDate" type="date" value="${editorDraft.startDate}"></label>
      <label>結束日<input data-draft-field="endDate" type="date" value="${editorDraft.endDate}"></label>
      <div class="full-field nested-editor">
        <div class="modal-subsection-head"><strong>分年定期定額</strong><button type="button" class="add-benefit-btn" data-editor-action="add-contribution">新增</button></div>
        <div class="annual-cost-list">${scheduleRows}</div>
      </div>
      <div class="full-field nested-editor">
        <div class="modal-subsection-head"><strong>年初再平衡</strong><button type="button" class="add-benefit-btn" data-editor-action="add-weight">新增權重</button></div>
        <p class="modal-help">以全部一般投資的期初餘額分配。當年沒填權重的項目歸零，合計不足 100% 的部分轉回現金，超過則按比例分攤。新投入另計。</p>
        ${(editorDraft.rebalanceSchedule || []).map((row, i) => `
          <div class="annual-cost-row" data-weight-index="${i}">
            <label>年齡<input required type="number" min="18" max="100" data-weight="age" value="${row.age}"></label>
            <label>目標比例 %<input required type="number" min="0" max="100" step="any" data-weight="targetWeight" value="${Number((row.targetWeight * 100).toFixed(8))}"></label>
            <button type="button" class="delete-btn" data-editor-action="remove-weight">移除</button>
          </div>`).join("")}
      </div>
    </div>`;
  }
  return "";
}

function renderResourceEditor() {
  const costs = editorDraft.costs.length ? editorDraft.costs.map((cost, index) => `
    <div class="annual-cost-row" data-cost-index="${index}">
      <label>支出項目<input data-cost-field="name" value="${escapeHtml(cost.name)}"></label>
      <label>每年金額<input data-cost-field="annualAmount" type="number" min="0" step="any" value="${cost.annualAmount}"></label>
      <button type="button" class="delete-btn" data-editor-action="delete-cost">刪除細項</button>
    </div>`).join("") : `<p class="empty-list">尚未加入年度預期支出。</p>`;
  const debtFields = editorType === "debt" ? `
      <label>年利率 %<input data-draft-field="interestRate" type="number" min="0" step="any" value="${editorDraft.interestRate}"></label>
      <label>剩餘貸款年限<input data-draft-field="loanYears" type="number" min="0" step="any" value="${editorDraft.loanYears}"></label>
      <label>每月還款額<input data-draft-field="monthlyPayment" type="number" min="0" step="any" value="${editorDraft.monthlyPayment}"></label>
      <div class="loan-calculator full-field">
        <span>依目前餘額、利率與年限試算：每月 ${formatMoney(calculateMonthlyLoanPayment(editorDraft.value, editorDraft.interestRate, editorDraft.loanYears))}</span>
        <button type="button" class="detail-btn" data-editor-action="calculate-debt-payment">套用試算月付</button>
      </div>` : "";
  const assetTaxFields = editorType === "asset" ? `
      <label>自動稅務類型<select data-draft-field="taxCategory">
        <option value="none" ${editorDraft.taxCategory === "none" ? "selected" : ""}>一般資產／不自動計稅</option>
        <option value="vehicle" ${editorDraft.taxCategory === "vehicle" ? "selected" : ""}>自用小客車</option>
        <option value="house" ${editorDraft.taxCategory === "house" ? "selected" : ""}>自住房屋</option>
      </select></label>
      ${editorDraft.taxCategory === "vehicle" ? `<label>汽車排氣量 cc<input required data-draft-field="vehicleCC" type="number" min="251" max="8000" step="1" value="${editorDraft.vehicleCC}"></label>
      <label>燃料<select data-draft-field="fuel"><option value="gas">汽油</option><option value="diesel" ${editorDraft.fuel === "diesel" ? "selected" : ""}>柴油</option></select></label>
      <div class="loan-calculator full-field"><span>估算牌照稅與公路養管費：每年 ${formatMoney(annualAssetTax(editorDraft))}</span></div>` : ""}
      ${editorDraft.taxCategory === "house" ? `<label>房屋評定現值<input data-draft-field="houseTaxBase" type="number" min="0" step="any" value="${editorDraft.houseTaxBase}"></label>
      <label>房屋稅率 %<select data-draft-field="houseTaxRate"><option value="1" ${editorDraft.houseTaxRate === 1 ? "selected" : ""}>單一自住 1%</option><option value="1.2" ${editorDraft.houseTaxRate === 1.2 ? "selected" : ""}>自住 1.2%</option></select></label>
      <div class="loan-calculator full-field"><span>估算房屋稅：每年 ${formatMoney(annualAssetTax(editorDraft))}</span></div>` : ""}` : "";
  return `<div class="modal-field-grid">
      <label>項目<input data-draft-field="name" value="${escapeHtml(editorDraft.name)}"></label>
      ${editorType === "asset" ? `<label>資產分類<select data-draft-field="assetClass"><option value="realEstate" ${editorDraft.assetClass === "realEstate" ? "selected" : ""}>不動產</option><option value="other" ${editorDraft.assetClass === "other" ? "selected" : ""}>其他持有資產</option></select></label>` : ""}
      <label>類型<input data-draft-field="type" value="${escapeHtml(editorDraft.type)}"></label>
      <label>${editorType === "asset" ? "起始價值／全額買價" : "起始餘額／借款本金"}<input data-draft-field="value" type="number" min="0" step="any" value="${editorDraft.value}"></label>
      <label>開始日資金處理<select data-draft-field="transfer"><option value="no">僅記錄餘額，不動用現金</option><option value="yes" ${editorDraft.transfer === "yes" ? "selected" : ""}>${editorType === "asset" ? "以全額買價扣款" : "借款本金撥入現金"}</option></select></label>
      ${editorType === "asset" ? `<label>結束日處理<select data-draft-field="sale"><option value="no">移除資產，不回收現金</option><option value="yes" ${editorDraft.sale === "yes" ? "selected" : ""}>出售並入帳</option></select></label>
      ${editorDraft.sale === "yes" ? `<label>售價扣費後金額（還貸前）<input type="number" min="0" step="any" required data-draft-field="saleAmount" value="${editorDraft.saleAmount ?? ""}"></label>` : ""}` : ""}
      <p class="modal-help full-field">既有部位選「僅記錄」。購屋貸款請分別設定全額買價與貸款撥款，不要再扣頭期款。基準日前的交易不重算，售屋不會自動清償貸款。</p>
      ${editorType === "asset" ? `<label>預期年增(減)率 %<input data-draft-field="annualGrowthRate" type="number" min="-100" max="100" step="any" value="${editorDraft.annualGrowthRate}"></label>` : ""}
      ${editorType === "asset" ? `<label>增減模式<select data-draft-field="growthMode"><option value="compound" ${editorDraft.growthMode === "compound" ? "selected" : ""}>複利</option><option value="simple" ${editorDraft.growthMode === "simple" ? "selected" : ""}>單利</option></select></label>` : ""}
      ${debtFields}
      ${assetTaxFields}
      <label>開始日<input data-draft-field="startDate" type="date" value="${editorDraft.startDate}"></label>
      <label>${editorType === "debt" ? "貸款到期清償日" : "持有結束日"}<input data-draft-field="endDate" type="date" value="${editorDraft.endDate}"></label>
      ${editorType === "debt" ? '<p class="modal-help full-field">到期時會一次清償剩餘本息；持續按月攤還可將到期日留白。</p>' : ""}
      <label class="full-field">文字敘述<textarea data-draft-field="note" rows="3">${escapeHtml(editorDraft.note)}</textarea></label>
    </div>
    <div class="modal-subsection">
      <div class="modal-subsection-head"><strong>${editorType === "debt" ? "其他年度支出" : "年度預期支出"}</strong><button type="button" class="add-benefit-btn" data-editor-action="add-cost">新增支出細項</button></div>
      ${costs}
    </div>`;
}

function renderPolicyEditor() {
  const benefits = editorDraft.benefits.length ? editorDraft.benefits.map((benefit, index) => `
    <div class="benefit-row" data-benefit-index="${index}">
      <label>保障大類<select data-benefit-field="category">${categoryOptions(benefit.category)}</select></label>
      <label>給付細項<select data-benefit-field="type">${benefitTypeOptions(benefit.category, benefit.type)}</select></label>
      <label>給付金額<input data-benefit-field="amount" type="number" min="0" step="any" value="${benefit.amount}"></label>
      <label>給付單位<select data-benefit-field="unit">${benefitUnitOptions(benefit.unit)}</select></label>
      <button type="button" class="delete-btn" data-editor-action="delete-benefit">刪除細項</button>
    </div>`).join("") : `<p class="empty-list">尚未加入保障細項。</p>`;
  const premiumPeriods = editorDraft.premiumMode === "stepped"
    ? (editorDraft.premiumSchedule.length ? editorDraft.premiumSchedule.map((period, index) => `
      <div class="premium-period-row" data-premium-index="${index}">
        <label>起始年齡<input data-premium-field="startAge" type="number" min="0" max="100" value="${period.startAge}"></label>
        <label>結束年齡<input data-premium-field="endAge" type="number" min="0" max="100" value="${period.endAge}"></label>
        <label>年保費<input data-premium-field="annualPremium" type="number" min="0" step="any" value="${period.annualPremium}"></label>
        <button type="button" class="delete-btn" data-editor-action="delete-premium">刪除區間</button>
      </div>`).join("") : `<p class="empty-list">尚未設定保費區間。</p>`)
    : "";
  const riders = editorDraft.contractType === "main"
    ? policies.filter((policy) => policy.contractType === "rider" && policy.parentId === editorDraft.id)
    : [];
  const riderRows = riders.length ? riders.map((rider) => {
    const policyIndex = policies.findIndex((policy) => policy.id === rider.id);
    return `<section class="entity-summary modal-entity-summary" data-policy-index="${policyIndex}">
      <strong>${escapeHtml(rider.name)}</strong>
      <span>${rider.startAge} 至 ${rider.endAge} 歲</span>
      <span>${rider.premiumMode === "stepped" ? "非平準" : "平準"}｜目前年保費 ${formatMoney(premiumAtAge(rider, numberValue("currentAge")))}</span>
      <div class="entity-summary-actions">
        <button type="button" class="detail-btn" data-editor-action="edit-rider">編輯附約</button>
        <button type="button" class="delete-btn" data-editor-action="delete-rider">刪除</button>
      </div>
    </section>`;
  }).join("") : `<p class="empty-list">此主約尚未加入附約。</p>`;
  const investmentFields = editorDraft.productType === "investmentLinked" ? `
    <div class="modal-subsection">
      <div class="modal-subsection-head"><div><strong>投資帳戶設定</strong><p class="modal-help">投入金額會從現金扣除並計入投資資產；保障給付仍照保障細項計算。</p></div></div>
      <div class="modal-field-grid">
        <label>投入方式<select data-draft-field="investmentMode"><option value="lumpSum" ${editorDraft.investmentMode === "lumpSum" ? "selected" : ""}>一次投入</option><option value="recurring" ${editorDraft.investmentMode === "recurring" ? "selected" : ""}>定期定額</option></select></label>
        <label>${editorDraft.investmentMode === "lumpSum" ? "一次投入金額" : "每期投入金額"}<input data-draft-field="investmentAmount" type="number" min="0" step="any" value="${editorDraft.investmentAmount}"></label>
        ${editorDraft.investmentMode === "recurring" ? `<label>投入週期<select data-draft-field="investmentCycle"><option value="monthly" ${editorDraft.investmentCycle === "monthly" ? "selected" : ""}>每月</option><option value="quarterly" ${editorDraft.investmentCycle === "quarterly" ? "selected" : ""}>每季</option><option value="yearly" ${editorDraft.investmentCycle === "yearly" ? "selected" : ""}>每年</option></select></label>` : ""}
        <label>預估年化報酬率 %<input data-draft-field="investmentReturnRate" type="number" step="0.1" value="${editorDraft.investmentReturnRate}"></label>
      </div>
    </div>` : "";
  return `<div class="modal-field-grid">
      <label>保單名稱<input data-draft-field="name" value="${escapeHtml(editorDraft.name)}"></label>
      <label>保單層級<select data-draft-field="contractType" disabled><option value="main" ${editorDraft.contractType === "main" ? "selected" : ""}>主約</option><option value="rider" ${editorDraft.contractType === "rider" ? "selected" : ""}>附約</option></select></label>
      <label>所屬主約<select data-draft-field="parentId" ${editorDraft.contractType === "main" ? "disabled" : ""}>${mainPolicyOptions(editorDraft.parentId, editorDraft.id)}</select></label>
      <label>保單類型<select data-draft-field="productType"><option value="protection" ${editorDraft.productType === "protection" ? "selected" : ""}>保障型保險</option><option value="investmentLinked" ${editorDraft.productType === "investmentLinked" ? "selected" : ""}>投資型保險</option></select></label>
      <label>保費方式<select data-draft-field="premiumMode"><option value="level" ${editorDraft.premiumMode === "level" ? "selected" : ""}>平準</option><option value="stepped" ${editorDraft.premiumMode === "stepped" ? "selected" : ""}>非平準</option></select></label>
      <label>平準年保費<input data-draft-field="premium" type="number" min="0" step="any" value="${editorDraft.premium}" ${editorDraft.premiumMode === "stepped" ? "disabled" : ""}></label>
      <label>最後繳費年齡（含）<input data-draft-field="payUntil" type="number" min="1" max="100" placeholder="同保障期，不含另列投資款" value="${editorDraft.payUntil || ""}"></label>
      <label>起保年齡<input data-draft-field="startAge" type="number" min="0" max="100" value="${editorDraft.startAge}"></label>
      <label>保障到幾歲<input data-draft-field="endAge" type="number" min="0" max="100" value="${editorDraft.endAge}"></label>
      <label class="full-field">規劃重點<textarea data-draft-field="note" rows="3">${escapeHtml(editorDraft.note)}</textarea></label>
    </div>
    ${investmentFields}
    <div class="modal-subsection"><div class="modal-subsection-head"><strong>保障給付細項</strong><button type="button" class="add-benefit-btn" data-editor-action="add-benefit">新增給付細項</button></div>${benefits}</div>
    ${editorDraft.premiumMode === "stepped" ? `<div class="modal-subsection"><div class="modal-subsection-head"><strong>非平準保費表</strong><button type="button" class="add-benefit-btn" data-editor-action="add-premium">新增保費區間</button></div>${premiumPeriods}</div>` : ""}
    ${editorDraft.contractType === "main" ? `<div class="modal-subsection"><div class="modal-subsection-head"><div><strong>附約</strong><p class="modal-help">${editorIndex === null ? "請先儲存主約，再回來新增附約。" : "附約只在此主約的二級選單顯示。"}</p></div><button type="button" class="add-benefit-btn" data-editor-action="add-rider" ${editorIndex === null ? "disabled" : ""}>新增附約</button></div><div class="entity-summary-list">${riderRows}</div></div>` : ""}`;
}

function validateEditorFields() {
  if (!editorDraft) return true;
  const fields = document.getElementById("editModalFields");
  const endDate = fields.querySelector('[data-draft-field="endDate"]');
  if (endDate && editorType === "asset") endDate.required = editorDraft.sale === "yes";
  const start = fields.querySelector('[data-draft-field="startDate"]');
  if (start) start.required = true;
  const endAge = fields.querySelector('[data-draft-field="endAge"]');
  const pay = fields.querySelector('[data-draft-field="payUntil"]');
  if (pay) pay.setCustomValidity(editorDraft.payUntil && (editorDraft.payUntil < editorDraft.startAge ||
    editorDraft.payUntil > editorDraft.endAge) ? "最後繳費年齡須在保障期間內" : "");
  const opening = fields.querySelector('[data-draft-field="openingValue"]');
  const base = readInputs().planStartDate;
  fields.querySelectorAll('[data-weight="age"]').forEach(field => {
    const age = Number(field.value);
    const date = dateForAge(age, readInputs());
    const duplicate = editorDraft.rebalanceSchedule.filter(r => r.age === age).length > 1;
    field.setCustomValidity(duplicate ? "同一投資同一年齡只能設定一次" :
      date < editorDraft.startDate || (editorDraft.endDate && date >= editorDraft.endDate)
      ? "再平衡須在該年度起日已持有且未到期" : "");
  });
  if (opening) opening.setCustomValidity(editorDraft.openingValue > 0 &&
    (editorDraft.startDate > base || (editorDraft.endDate && editorDraft.endDate < base))
    ? "期初市值僅適用於規劃基準日已持有的投資，請調整日期或改填新投入。" : "");
  if (editorDraft.product === "deposit") {
    const amount = fields.querySelector('[data-draft-field="lumpSum"]');
    amount.setCustomValidity(editorDraft.openingValue > 0 || editorDraft.lumpSum > 0 ? "" : "請填入既有本金或新存入本金。");
  }
  if (endDate) endDate.setCustomValidity(editorDraft.startDate && editorDraft.endDate
    && editorDraft.endDate < editorDraft.startDate ? "結束日需晚於或等於開始日"
    : editorDraft.product === "deposit" && editorDraft.endDate && editorDraft.endDate < base ? "定存到期日早於規劃基準日。" : "");
  if (endAge) endAge.setCustomValidity(Number(editorDraft.endAge) < Number(editorDraft.startAge)
    ? "保障結束年齡不可早於起保年齡" : "");
  return document.getElementById("editModalForm").checkValidity();
}

function showEntityEditor() {
  const modal = document.getElementById("editModal");
  if (modal.hidden) editorReturnFocus = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector('#editModalFields input, #editModalFields select, #editModalFields button')?.focus();
}

function renderEditorFields() {
  const fields = document.getElementById("editModalFields");
  fields.innerHTML = editorType === "stage-list"
    ? renderStageManager()
    : editorType === "policy"
    ? renderPolicyEditor()
    : (editorType === "asset" || editorType === "debt")
      ? renderResourceEditor()
      : renderSimpleEditor();
  validateEditorFields();
}

function openEntityEditor(type, index = null) {
  editorType = type;
  editorIndex = index;
  editorDraft = index === null ? newEditorDraft(type) : structuredClone(editorList(type)[index]);
  document.getElementById("editModalTitle").textContent = editorDraft.product === "deposit" ? "編輯定存" : editorTitle(type, index === null);
  document.querySelector('#editModalForm button[type="submit"]').innerHTML = `${iconMarkup("check")}儲存`;
  renderEditorFields();
  showEntityEditor();
}

function openRealEstateEditor(index = null) {
  openEntityEditor("asset", index);
  if (index === null) {
    editorDraft.assetClass = "realEstate";
    editorDraft.name = "新增不動產";
    editorDraft.type = "房地產";
    editorDraft.annualGrowthRate = 2;
    renderEditorFields();
  }
  document.getElementById("editModalTitle").textContent = index === null ? "新增不動產" : "編輯不動產";
}

function openRiderEditor(parentId, index = null) {
  if (index !== null) {
    openEntityEditor("policy", index);
    document.getElementById("editModalTitle").textContent = "編輯附約";
    return;
  }
  editorType = "policy";
  editorIndex = null;
  editorDraft = blankPolicy();
  editorDraft.contractType = "rider";
  editorDraft.parentId = parentId;
  editorDraft.name = "新增附約";
  document.getElementById("editModalTitle").textContent = "新增附約";
  document.querySelector('#editModalForm button[type="submit"]').innerHTML = `${iconMarkup("check")}儲存`;
  renderEditorFields();
  showEntityEditor();
}

function closeEntityEditor() {
  document.getElementById("editModal").hidden = true;
  document.body.classList.remove("modal-open");
  editorType = "";
  editorIndex = null;
  editorDraft = null;
  if (editorReturnFocus?.isConnected) editorReturnFocus.focus({ preventScroll: true });
  editorReturnFocus = null;
}

function commitEntityEditor() {
  const list = editorList(editorType);
  if (editorIndex === null) list.push(structuredClone(editorDraft));
  else list[editorIndex] = structuredClone(editorDraft);
  if (editorType === "stage") renderFinanceStages();
  if (editorType === "investment") renderInvestments();
  if (editorType === "fixedExpense") renderFixedExpenses();
  if (editorType === "asset") {
    renderRealEstate();
    renderResources("asset");
  }
  if (editorType === "debt") renderResources("debt");
  if (editorType === "policy") renderPolicies();
  closeEntityEditor();
  recalculate();
}

function renderPremiumSchedule(policy) {
  if (policy.premiumMode !== "stepped") return "";
  const periods = policy.premiumSchedule.length ? policy.premiumSchedule.map((period, periodIndex) => `
    <div class="premium-period-row" data-premium-index="${periodIndex}">
      <label>起始年齡<input data-premium-field="startAge" type="number" min="0" max="100" value="${period.startAge}" aria-label="保費區間起始年齡"></label>
      <label>結束年齡<input data-premium-field="endAge" type="number" min="0" max="100" value="${period.endAge}" aria-label="保費區間結束年齡"></label>
      <label>年保費<input data-premium-field="annualPremium" type="number" min="0" step="any" value="${period.annualPremium}" aria-label="區間年保費"></label>
      <button type="button" class="delete-btn" data-action="delete-premium-period">刪除區間</button>
    </div>
  `).join("") : `<p class="benefit-empty">尚未設定非平準保費區間。</p>`;
  return `
    <div class="premium-schedule-panel">
      <div class="detail-menu-head">
        <strong>非平準保費表</strong>
        <button type="button" class="add-benefit-btn" data-action="add-premium-period">新增保費區間</button>
      </div>
      <div class="premium-period-list">${periods}</div>
    </div>
  `;
}

function renderBenefitMenu(policy, policyIndex) {
  const benefitRows = policy.benefits.length
    ? policy.benefits.map((benefit, benefitIndex) => `
        <div class="benefit-row" data-benefit-index="${benefitIndex}">
          <label>保障大類
            <select data-benefit-field="category" aria-label="保障大類">${categoryOptions(benefit.category)}</select>
          </label>
          <label>給付細項
            <select data-benefit-field="type" aria-label="給付細項">${benefitTypeOptions(benefit.category, benefit.type)}</select>
          </label>
          <label>給付金額
            <input data-benefit-field="amount" type="number" min="0" step="any" value="${benefit.amount}" aria-label="給付金額">
          </label>
          <label>給付單位
            <select data-benefit-field="unit" aria-label="給付單位">${benefitUnitOptions(benefit.unit)}</select>
          </label>
          <button type="button" class="delete-btn" data-action="delete-benefit" data-benefit-index="${benefitIndex}">刪除細項</button>
        </div>
      `).join("")
    : `<p class="benefit-empty">尚未加入保障細項。</p>`;

  return `
    <tr class="policy-detail-row" data-index="${policyIndex}">
      <td colspan="11">
        <div class="policy-detail-menu">
          <div class="detail-menu-head">
            <strong>${escapeHtml(policy.name)}｜給付細項</strong>
            <button type="button" class="add-benefit-btn" data-action="add-benefit">新增給付細項</button>
          </div>
          <div class="benefit-grid">${benefitRows}</div>
          ${renderPremiumSchedule(policy)}
        </div>
      </td>
    </tr>
  `;
}

function renderPolicies() {
  const currentAge = numberValue("currentAge");
  const rows = document.getElementById("policyRows");
  rows.innerHTML = policies
    .filter((policy) => policy.contractType === "main")
    .map((policy) => {
      const index = policies.findIndex((item) => item.id === policy.id);
      const future = policy.startAge > currentAge;
      const ended = policy.endAge < currentAge;
      const summary = policy.benefits.slice(0, 2).map(benefitLabel).join("<br>");
      const more = policy.benefits.length > 2 ? `<small>另有 ${policy.benefits.length - 2} 項</small>` : "";
      return `
        <tr data-index="${index}">
          <td data-label="保單名稱"><strong>${escapeHtml(policy.name)}</strong>${policy.productType === "investmentLinked" ? "<small>投資型保險</small>" : ""}</td>
          <td data-label="保障細項"><div class="coverage-summary">${summary || "尚無細項"}${more}</div></td>
          <td data-label="保費型態">${policy.premiumMode === "stepped" ? "非平準" : "平準"}</td>
          <td data-label="年保費">${formatMoney(premiumAtAge(policy, currentAge))}</td>
          <td data-label="開始年齡">${policy.startAge}</td>
          <td data-label="結束年齡">${policy.endAge}</td>
          <td data-label="狀態"><span class="status-pill ${future || ended ? "status-future" : "status-now"}">${ended ? "已結束" : future ? "未來" : "現有"}</span></td>
          <td data-label="備註">${escapeHtml(policy.note || "-")}</td>
          <td data-label="操作"><div class="row-actions">
            <button type="button" class="detail-btn" data-action="edit-policy">更多編輯</button>
            <button type="button" class="delete-btn" data-action="delete" aria-label="刪除保單">刪除</button>
          </div></td>
        </tr>
      `;
    })
    .join("");
}

function renderInvestments() {
  const container = document.getElementById("investmentRows");
  container.innerHTML = investments.length ? investments.map((item, index) => `
    <tr data-investment-index="${index}">
      <td data-label="投資名稱"><strong>${escapeHtml(item.name)}</strong>${item.product === "deposit" ? "<small>定存・單利</small>" : ""}</td>
      <td data-label="期初／新投入">${formatMoney(item.openingValue || 0)} / ${formatMoney(item.lumpSum)}</td>
      <td data-label="定期投入">${formatMoney(item.recurringAmount)}${item.contributionSchedule?.length ? `｜分年 ${item.contributionSchedule.length} 段` : ""}</td>
      <td data-label="投入週期">${item.product === "deposit" ? "到期結清" : item.cycle === "monthly" ? "每月" : item.cycle === "quarterly" ? "每季" : "每年"}</td>
      <td data-label="年報酬率">${item.returnRate}%</td>
      <td data-label="開始日期">${item.startDate || "-"}</td>
      <td data-label="結束日期">${item.endDate || "持續"}</td>
      <td data-label="操作"><div class="row-actions"><button type="button" class="detail-btn" data-action="edit-investment">更多編輯</button><button type="button" class="delete-btn" data-action="delete-investment">刪除</button></div></td>
    </tr>
  `).join("") : `<tr><td colspan="8" class="empty-list">尚未加入投資項目。</td></tr>`;
}

function renderFixedExpenses() {
  const container = document.getElementById("fixedExpenseRows");
  if (!fixedExpenses.length) {
    container.innerHTML = `<p class="empty-list">尚未加入固定支出項。</p>`;
    return;
  }
  container.className = "resource-list entity-summary-list";
  container.innerHTML = fixedExpenses.map((item, index) => `
    <section class="entity-summary" data-fixed-expense-index="${index}">
      <strong>${escapeHtml(item.name)}</strong>
      <span>${item.startDate || "-"} 至 ${item.endDate || "持續"}</span>
      <span>每月 ${formatMoney(item.monthlyAmount)}｜預估年增(減)率 ${item.annualGrowthRate}%（${growthModeLabel(item.growthMode)}）</span>
      <div class="entity-summary-actions"><button type="button" class="detail-btn" data-action="edit-fixed-expense">更多編輯</button><button type="button" class="delete-btn" data-action="delete-fixed-expense">刪除</button></div>
    </section>`).join("");
}

function renderResourceCosts(item, kind, index) {
  const costs = item.costs.length ? item.costs.map((cost, costIndex) => `
    <div class="annual-cost-row" data-cost-index="${costIndex}">
      <label>支出項目<input data-cost-field="name" value="${escapeHtml(cost.name)}" aria-label="年度支出項目"></label>
      <label>每年金額<input data-cost-field="annualAmount" type="number" min="0" step="any" value="${cost.annualAmount}" aria-label="年度支出金額"></label>
      <button type="button" class="delete-btn" data-action="delete-resource-cost">刪除細項</button>
    </div>
  `).join("") : `<p class="empty-list">尚未加入年度預期支出。</p>`;
  return `
    <div class="resource-detail">
      <div class="detail-menu-head">
        <strong>年度預期支出</strong>
        <button type="button" class="add-benefit-btn" data-action="add-resource-cost">新增支出細項</button>
      </div>
      ${costs}
      <label>文字敘述<textarea data-resource-field="note" rows="2" aria-label="資產負債文字敘述">${escapeHtml(item.note)}</textarea></label>
    </div>
  `;
}

function renderResourceEntries(container, entries, kind, emptyLabel) {
  if (!entries.length) {
    container.innerHTML = `<p class="empty-list">尚未加入${emptyLabel}。</p>`;
    return;
  }
  container.className = "resource-list entity-summary-list";
  container.innerHTML = entries.map(({ item, index }) => `
    <section class="entity-summary" data-resource-kind="${kind}" data-resource-index="${index}">
      <strong>${escapeHtml(item.name)}</strong>
      <span>${escapeHtml(item.type)}｜${item.startDate || "-"} 至 ${item.endDate || "持續"}<br>${item.transfer === "yes" ? kind === "asset" ? "買入扣款" : "本金撥入" : "僅記餘額"}${item.sale === "yes" ? "・售出收回 " + formatMoney(item.saleAmount) : ""}</span>
      <span>${kind === "asset" ? `起始價值 ${formatMoney(item.value, true)}｜年增(減)率 ${item.annualGrowthRate}%（${growthModeLabel(item.growthMode)}）｜估算年稅 ${formatMoney(annualAssetTax(item), true)}` : `餘額 ${formatMoney(item.value, true)}｜月付 ${formatMoney(item.monthlyPayment)}`}</span>
      <div class="entity-summary-actions"><button type="button" class="detail-btn" data-action="edit-resource">更多編輯</button><button type="button" class="delete-btn" data-action="delete-resource">刪除</button></div>
    </section>`).join("");
}

function renderRealEstate() {
  const entries = heldAssets
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => isRealEstateAsset(item));
  renderResourceEntries(document.getElementById("realEstateRows"), entries, "asset", "不動產");
}

function renderResources(kind) {
  const entries = (kind === "asset" ? heldAssets : debtItems)
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => kind !== "asset" || !isRealEstateAsset(item));
  renderResourceEntries(
    document.getElementById(kind === "asset" ? "heldAssetRows" : "debtRows"),
    entries,
    kind,
    kind === "asset" ? "其他持有資產" : "負債"
  );
}

function renderFinanceStages() {
  const container = document.getElementById("financeStageRows");
  if (!financeStages.length) {
    container.innerHTML = `<p class="finance-stage-empty">尚未設定未來階段。</p>`;
    return;
  }

  container.className = "finance-stage-list entity-summary-list";
  container.innerHTML = financeStages.slice(0, 1).map((stage, index) => {
    const today = readInputs().planStartDate;
    const status = today > stage.endDate ? "已結束" : today >= stage.startDate ? "進行中" : "未來";
    const estimate = estimateStageAnnualExpense(stage);
    return `<section class="entity-summary" data-stage-index="${index}">
      <strong>${escapeHtml(stage.name)}</strong>
      <span>${stage.startDate} 至 ${stage.endDate || "持續"}｜${status}</span>
      <span>${incomeTypeLabel(stage.incomeType)}｜主業 ${formatMoney(stage.annualIncome, true)}・${stage.incomeGrowth}% ${growthModeLabel(stage.incomeGrowthMode)}｜副業 ${formatMoney(stage.sideIncome, true)}・${stage.sideIncomeGrowth}% ${growthModeLabel(stage.sideIncomeGrowthMode)}｜生活支出 ${stage.livingExpenseRate || "基本"}${stage.livingExpenseRate ? "%" : ""}｜額外月支出 ${formatMoney(stage.extraMonthlyExpense, true)}｜系統估算年支出 ${formatMoney(estimate.total, true)}｜稅務 ${formatMoney(estimate.tax, true)}</span>
      <div class="entity-summary-actions"><button type="button" class="detail-btn" data-action="edit-stage">編輯第一階段</button></div>
    </section>`;
  }).join("") + (financeStages.length > 1 ? `<button type="button" class="secondary compact-more" data-action="manage-stages">其餘 ${financeStages.length - 1} 個階段｜更多編輯</button>` : "");
}

function renderSummary() {
  const input = readInputs();
  const current = projection[0];
  const worst = projection.reduce(
    (result, row) => (row.totalGap > result.totalGap ? row : result),
    projection[0]
  );
  const depletion = projection.find((row) => row.assets < 0);
  const age100 = projection[projection.length - 1];

  document.getElementById("currentAgeLabel").textContent = input.currentAge;
  updateDisplayValue("currentGap", formatMoney(current.totalGap, true));
  updateDisplayValue("worstAge", `${worst.age}歲`);
  updateDisplayValue("depletionAge", depletion ? `${depletion.age}歲` : "未轉負");
  document.getElementById("depletionAge").dataset.state = depletion ? "negative" : "positive";
  updateDisplayValue("age100Assets", formatMoney(age100.assets, true));

  const status = document.getElementById("survivalStatus");
  status.textContent = depletion ? `${depletion.age}歲轉負` : "未轉負";
  status.style.color = depletion ? "var(--red)" : "var(--positive, #247562)";

  const ageSlider = document.getElementById("selectedAge");
  ageSlider.min = input.currentAge;
  if (Number(ageSlider.value) < input.currentAge) {
    ageSlider.value = input.currentAge;
  }
}

function renderMission() {
  const current = projection[0];
  const firstCashRisk = projection.find((row) => row.liquidAssets < 0);
  updateDisplayValue("overviewNetAssets", formatMoney(current.assets));
  const surplus = document.getElementById("overviewSurplus");
  updateDisplayValue("overviewSurplus", formatMoney(current.operatingSurplus, true));
  surplus.dataset.state = current.operatingSurplus < 0 ? "negative" : "positive";
  const annualOutflow = current.expense + current.premium;
  updateDisplayValue("overviewRunway", annualOutflow > 0
    ? `${(Math.max(0, current.liquidAssets) / annualOutflow * 12).toFixed(1)} 個月` : "—");
  updateDisplayValue("overviewCashRisk", firstCashRisk ? `${firstCashRisk.age}歲` : "未出現");
  document.getElementById("overviewCashRisk").dataset.state = firstCashRisk ? "negative" : "positive";
  document.getElementById("overviewPeriod").textContent = `${current.date} 起的一年・${current.financeStage}・新臺幣估算`;
  document.getElementById("trajectoryRange").textContent = `${current.age} → 100歲`;
  const values = projection.map((row) => row.assets);
  const minimum = Math.min(...values, 0);
  const maximum = Math.max(...values, 1);
  const points = values.map((value, index) =>
    `${(index / Math.max(1, values.length - 1) * 600).toFixed(1)},${(96 - (value - minimum) / (maximum - minimum) * 88).toFixed(1)}`);
  const line = `M${points.join(" L")}`;
  document.getElementById("trajectoryLine").setAttribute("d", line);
  document.getElementById("trajectoryArea").setAttribute("d", `${line} L600,108 L0,108 Z`);
}

function ledgerFor(row) {
  const positions = [
    ["期末現金",row.liquidAssets], ["定存本息",row.depositAssets],
    ["一般投資",row.marketInvestmentAssets], ["保單投資",row.policyInvestmentAssets],
    ["不動產",row.realEstateValue], ["其他資產",row.heldAssetValue-row.realEstateValue],
    ["未償負債",-row.debtValue]
  ];
  const flows = [
    ["主副業與退休金",row.income], ["現金利息",row.cashInterest],
    ["生活與持有費",-row.consumptionExpense], ["所得稅",-row.incomeTax],
    ["保費",-row.premium], ["貸款還款",-row.debtRepayment],
    ["投資與定存",-row.investmentContribution], ["投資贖回與到期",row.investmentLiquidation],
    ["買入資產",-row.purchase], ["出售收款",row.proceeds], ["借款撥入",row.drawdown]
  ];
  const sum = entries => entries.reduce((total,[,value]) => total + value,0);
  const reconciled = Math.abs(sum(positions)-row.assets)<0.01
    && Math.abs(row.openingCash+sum(flows)-row.liquidAssets)<0.01;
  return {positions, flows, reconciled};
}

function renderLedger(row) {
  const {positions, flows, reconciled} = ledgerFor(row);
  const renderBars = (id, entries) => {
    const scale = Math.max(1,...entries.map(([,value]) => Math.abs(value)));
    document.getElementById(id).innerHTML = entries.map(([label,value]) =>
      `<div class="ledger-row" data-sign="${value < 0 ? "negative" : value > 0 ? "positive" : "zero"}">
        <span>${label}</span><span class="ledger-track" aria-hidden="true"><i style="width:${100*Math.abs(value)/scale}%"></i></span>
        <b>${formatMoney(value)}</b></div>`).join("");
  };
  renderBars("balanceBars",positions);
  renderBars("flowBars",flows.filter(([,v],i)=>v!==0 || [0,2,3,4,5,6,7].includes(i)));
  const selector = document.getElementById("ledgerAge");
  if (selector.options.length !== projection.length) {
    selector.replaceChildren(...projection.map(r=>new Option(r.age+" 歲",r.age)));
  }
  selector.value = row.age;
  const retirement = readInputs().retirementAge;
  document.getElementById("ledgerRetire").disabled = !retirement || retirement < projection[0].age;
  document.getElementById("ledgerPeriod").textContent = `${row.date} 起一年 · ${row.financeStage} · 新臺幣元`;
  const change = row.liquidAssets - row.openingCash;
  document.getElementById("ledgerNet").textContent = formatMoney(row.assets);
  document.getElementById("ledgerChange").textContent = (change >= 0.5 ? "+" : "") + formatMoney(change);
  const note = document.getElementById("ledgerCheck");
  note.dataset.state = reconciled ? "ok" : "error";
  const unsupported = heldAssets.some(i=>i.taxCategory==="vehicle" && (i.vehicleCC<251 || i.vehicleCC>8000));
  note.textContent = `期初現金 ${formatMoney(row.openingCash)} → 期末 ${formatMoney(row.liquidAssets)}。各圖依最大絕對值縮放，紅色負數為扣減項。${reconciled ? "" : "金額未平衡，請檢查輸入。"}${unsupported ? "車輛排氣量超出 251 至 8,000 cc，未估算該車公路養管費。" : ""}`;
}

function renderSelectedYear() {
  const age = Number(document.getElementById("selectedAge").value);
  const row = projection.find((item) => item.age === age) || projection[0];
  renderLedger(row);
  document.getElementById("ageSnapshotTitle").textContent = `${row.age}歲`;
  document.getElementById("ageSnapshotPeriod").textContent = `${row.date} 起一年`;
  for (const [id, value] of Object.entries({
    ageSnapshotAssets: row.assets, ageSnapshotGap: row.totalGap,
    ageSnapshotCash: row.liquidAssets, ageSnapshotSurplus: row.operatingSurplus
  })) {
    const element = document.getElementById(id);
    element.textContent = formatMoney(value, true);
    element.dataset.state = value < 0 ? "negative" : "positive";
  }
  document.getElementById("ageSnapshotStage").textContent = `${row.financeStage} · ${row.activeCount} 項保障`;
  document.getElementById("selectedAgeReadout").textContent = `${row.age}歲`;
  document.getElementById("previousAge").disabled = row.age === projection[0].age;
  document.getElementById("nextAge").disabled = row.age === 100;
  document.getElementById("cashflowYearLabel").textContent = `${row.age}歲・${row.date} 起一年`;
  const items = [
    ["期初現金", row.openingCash], ["現金利息", row.cashInterest],
    ["主副業收入", row.income - row.pension], ["稅後退休金", row.pension],
    ["生活與持有支出", -row.consumptionExpense],
    ["所得稅", -row.incomeTax], ["貸款還款（含到期清償）", -row.debtRepayment],
    ["年度保費", -row.premium], ["投資投入", -row.investmentContribution],
    ["投資收回（含再平衡與定存）", row.investmentLiquidation],
    ["買入資產", -row.purchase], ["出售收款", row.proceeds], ["貸款撥入", row.drawdown], ["期末現金", row.liquidAssets, true],
    ["還款後負債餘額", row.debtValue], ["淨資產", row.assets, true]
  ];
  if (row.premiumCashCharge > 0) items.push(["保費中由存款支應（已含於保費）", row.premiumCashCharge]);
  document.getElementById("yearCashflow").innerHTML = items.map(([label, value, total]) =>
    `<div class="cashflow-item${total ? " total" : ""}"><span>${label}</span><strong>${formatMoney(value)}</strong></div>`).join("");
  document.querySelectorAll("[data-inspect-age]").forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.inspectAge) === row.age));
  });
}

function selectProjectionAge(age) {
  const slider = document.getElementById("selectedAge");
  slider.value = clamp(Math.round(Number(age)), projection[0].age, 100);
  renderFinancialRatios();
  renderEquivalentAssets();
  renderSelectedYear();
  drawLineChart();
  drawBarChart();
}

function renderFinancialRatios() {
  const selectedAge = Number(document.getElementById("selectedAge").value);
  const row = projection.find((item) => item.age === selectedAge) || projection[0];
  document.getElementById("ratioMonitorAge").textContent = `${row.age}歲財務比率`;
  document.getElementById("financialRatioGrid").innerHTML = FINANCIAL_RATIO_DEFS.map((definition) => {
    const value = row.financialRatios[definition.key];
    const available = Number.isFinite(value);
    const passes = available && (definition.direction === "min"
      ? value >= definition.threshold
      : value < definition.threshold);
    const state = available ? (passes ? "good" : "warn") : "na";
    const displayValue = available ? `${value.toFixed(1)}%` : "無法計算";
    return `<div class="ratio-item" data-state="${state}" title="${definition.formula}；${definition.recommendation}">
      <span>${definition.label}</span>
      <strong>${displayValue}</strong>
      <small>${definition.recommendation}</small>
    </div>`;
  }).join("");
}

function renderEquivalentAssets() {
  const selectedAge = Number(document.getElementById("selectedAge").value);
  const row = projection.find((item) => item.age === selectedAge) || projection[0];
  document.getElementById("equivalentAssetsAge").textContent = `${row.age} 歲期末淨資產`;
  document.getElementById("equivalentAssetsTotal").textContent = formatMoney(row.assets, true);
}

function renderAgeTable() {
  const input = readInputs();
  const candidateAges = [
    input.currentAge,
    30,
    40,
    50,
    60,
    projection.find((row) => row.liquidAssets < 0)?.age,
    dateToAge(input.incomeEndDate, input),
    input.retirementAge,
    70,
    80,
    90,
    100
  ]
    .filter((age) => age >= input.currentAge && age <= 100)
    .filter((age, index, list) => list.indexOf(age) === index)
    .sort((a, b) => a - b);

  document.getElementById("ageTable").innerHTML = candidateAges
    .map((age) => {
      const row = projection.find((item) => item.age === age);
      const ratio = row.totalGap / Math.max(
        1,
        CORE_LUMP_SUM_GAP_KEYS.reduce((sum, key) => sum + row.needs[key], 0)
      );
      const riskClass = row.assets < 0 || ratio > 0.7 ? "risk" : ratio > 0.35 ? "warn" : "";
      return `
        <button type="button" class="age-item ${riskClass}" data-inspect-age="${age}" aria-pressed="false">
          <span>${age}歲</span>
          <strong>缺口 ${formatMoney(row.totalGap, true)}</strong>
          <small>淨資產 ${formatMoney(row.assets, true)}｜${escapeHtml(row.financeStage)}｜${row.activeCount}項保障</small>
          <small class="age-card-detail">現金 ${formatMoney(row.liquidAssets, true)}<br>年收支結餘 ${formatMoney(row.operatingSurplus, true)}</small>
        </button>
      `;
    })
    .join("");
}

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(260, canvas.clientHeight);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  return { context, width, height };
}

function chartTheme() {
  const style = getComputedStyle(document.documentElement);
  const color = (name, fallback) => style.getPropertyValue(`--chart-${name}`).trim() || fallback;
  return {
    grid: color("grid", "#e9ebf0"), text: color("text", "#20232b"),
    muted: color("muted", "#737780"), cash: color("cash", "#303747"),
    investment: color("investment", "#4877df"), gap: color("gap", "#d64150"),
    estate: color("estate", "#9b825d"), tooltip: color("tooltip", "rgba(255, 255, 255, 0.97)"),
    border: color("border", "#dfe2e8")
  };
}

function drawGrid(context, bounds, yMin, yMax, formatter, theme = chartTheme()) {
  context.font = '11px "Microsoft JhengHei", sans-serif';
  context.textAlign = "right";
  context.textBaseline = "middle";
  for (let index = 0; index <= 4; index += 1) {
    const y = bounds.top + ((bounds.bottom - bounds.top) * index) / 4;
    const value = yMax - ((yMax - yMin) * index) / 4;
    context.strokeStyle = theme.grid;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(bounds.left, y);
    context.lineTo(bounds.right, y);
    context.stroke();
    context.fillStyle = theme.muted;
    context.fillText(formatter(value), bounds.left - 8, y);
  }
}

function drawLine(context, values, color, bounds, yMin, yMax) {
  context.strokeStyle = color;
  context.lineWidth = 2.5;
  context.lineJoin = "round";
  context.lineCap = "round";
  context.beginPath();
  values.forEach((value, index) => {
    const x = bounds.left + ((bounds.right - bounds.left) * index) / Math.max(1, values.length - 1);
    const y = bounds.bottom - ((value - yMin) / Math.max(1, yMax - yMin)) * (bounds.bottom - bounds.top);
    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  });
  context.stroke();
}

function drawLineChart() {
  const canvas = document.getElementById("lineChart");
  if (!projection.length || !canvas.clientWidth) return;
  const { context, width, height } = setupCanvas(canvas);
  const theme = chartTheme();
  const bounds = { left: width < 360 ? 54 : 70, right: width - 18, top: 48, bottom: height - 38 };
  const gapValues = projection.map((row) => row.totalGap);
  const cashValues = projection.map((row) => row.liquidAssets);
  const investmentValues = projection.map((row) => row.investmentAssets);
  const realEstateValues = projection.map((row) => row.realEstateValue);
  const allValues = [...gapValues, ...cashValues, ...investmentValues, ...realEstateValues, 0];
  let yMin = Math.min(...allValues);
  let yMax = Math.max(...allValues);
  const padding = Math.max(1, (yMax - yMin) * 0.08);
  yMin -= padding;
  yMax += padding;

  drawGrid(context, bounds, yMin, yMax, (value) => formatMoney(value, true), theme);
  drawLine(context, gapValues, theme.gap, bounds, yMin, yMax);
  drawLine(context, cashValues, theme.cash, bounds, yMin, yMax);
  drawLine(context, investmentValues, theme.investment, bounds, yMin, yMax);
  drawLine(context, realEstateValues, theme.estate, bounds, yMin, yMax);

  const selectedAge = Number(document.getElementById("selectedAge").value);
  const selectedIndex = Math.max(0, selectedAge - projection[0].age);
  const selectedX =
    bounds.left +
    ((bounds.right - bounds.left) * selectedIndex) / Math.max(1, projection.length - 1);
  context.strokeStyle = theme.border;
  context.lineWidth = 1;
  context.setLineDash([3, 5]);
  context.beginPath();
  context.moveTo(selectedX, bounds.top);
  context.lineTo(selectedX, bounds.bottom);
  context.stroke();
  context.setLineDash([]);
  if (chartHoverActive) {
    const selectedRow = projection[selectedIndex] || projection[0];
    const tooltipWidth = Math.min(232, width - 20);
    const tooltipHeight = 174;
    const tooltipX = clamp(selectedX + tooltipWidth + 14 > bounds.right
      ? selectedX - tooltipWidth - 12 : selectedX + 12, 8, width - tooltipWidth - 8);
    const tooltipY = bounds.top + 12;
    context.fillStyle = theme.tooltip;
    context.strokeStyle = theme.border;
    context.lineWidth = 1;
    context.beginPath();
    if (context.roundRect) context.roundRect(tooltipX, tooltipY, tooltipWidth, tooltipHeight, 12);
    else context.rect(tooltipX, tooltipY, tooltipWidth, tooltipHeight);
    context.fill();
    context.stroke();
    context.textAlign = "left";
    context.textBaseline = "top";
    context.fillStyle = theme.text;
    context.font = '700 13px "Microsoft JhengHei", sans-serif';
    context.fillText(`${selectedRow.age}歲`, tooltipX + 10, tooltipY + 9);
    context.font = '11px "Microsoft JhengHei", sans-serif';
    context.fillStyle = theme.gap;
    context.fillText(`一次金缺口 ${formatMoney(selectedRow.totalGap, true)}`, tooltipX + 10, tooltipY + 32);
    context.fillStyle = theme.cash;
    context.fillText(`現金資產 ${formatMoney(selectedRow.liquidAssets, true)}`, tooltipX + 10, tooltipY + 51);
    context.fillStyle = theme.investment;
    context.fillText(`投資資產 ${formatMoney(selectedRow.investmentAssets, true)}`, tooltipX + 10, tooltipY + 70);
    context.fillStyle = theme.muted;
    context.fillText(`其中投資型保單 ${formatMoney(selectedRow.policyInvestmentAssets, true)}`, tooltipX + 10, tooltipY + 89);
    context.fillStyle = theme.estate;
    context.fillText(`不動產 ${formatMoney(selectedRow.realEstateValue, true)}`, tooltipX + 10, tooltipY + 108);
    context.fillStyle = theme.text;
    context.fillText(`約當總和 ${formatMoney(selectedRow.equivalentAssets, true)}`, tooltipX + 10, tooltipY + 127);
    context.fillStyle = theme.muted;
    context.fillText(`階段 ${selectedRow.financeStage}`, tooltipX + 10, tooltipY + 146);
  }

  context.fillStyle = theme.muted;
  context.font = '11px "Microsoft JhengHei", sans-serif';
  context.textAlign = "center";
  context.textBaseline = "top";
  const firstAge = projection[0].age;
  [...new Set([firstAge, 40, 60, 80, 100])]
    .filter((age) => age >= firstAge)
    .forEach((age) => {
      const index = age - firstAge;
      const x = bounds.left + ((bounds.right - bounds.left) * index) / Math.max(1, projection.length - 1);
      context.fillText(`${age}歲`, x, bounds.bottom + 10);
    });

  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillStyle = theme.gap;
  context.fillRect(bounds.left, 8, 14, 3);
  context.fillStyle = theme.text;
  context.fillText("保障缺口", bounds.left + 20, 10);
  context.fillStyle = theme.cash;
  context.fillRect(bounds.left + 88, 8, 14, 3);
  context.fillStyle = theme.text;
  context.fillText("現金資產", bounds.left + 108, 10);
  context.fillStyle = theme.investment;
  context.fillRect(bounds.left, 27, 14, 3);
  context.fillStyle = theme.text;
  context.fillText("投資資產", bounds.left + 20, 29);
  context.fillStyle = theme.estate;
  context.fillRect(bounds.left + 88, 27, 14, 3);
  context.fillStyle = theme.text;
  context.fillText("不動產", bounds.left + 108, 29);
}

function drawBarChart() {
  const canvas = document.getElementById("barChart");
  if (!projection.length || !canvas.clientWidth) return;
  const { context, width, height } = setupCanvas(canvas);
  const theme = chartTheme();
  const selectedAge = Number(document.getElementById("selectedAge").value);
  const row = projection.find((item) => item.age === selectedAge) || projection[0];
  const values = CATEGORY_DEFS.map((item) => row.gaps[item.key]);
  const maxValue = Math.max(...values, 1);
  const bounds = { left: 58, right: width - 12, top: 22, bottom: height - 54 };
  const slot = (bounds.right - bounds.left) / values.length;
  const colors = [theme.gap, theme.investment, "#adbee9", theme.estate, theme.gap, "#c2b3e2"];

  drawGrid(context, bounds, 0, maxValue * 1.1, (value) => formatMoney(value, true), theme);
  values.forEach((value, index) => {
    const barWidth = Math.min(46, slot * 0.58);
    const x = bounds.left + slot * index + (slot - barWidth) / 2;
    const barHeight = (value / (maxValue * 1.1)) * (bounds.bottom - bounds.top);
    const y = bounds.bottom - barHeight;
    context.fillStyle = colors[index];
    context.beginPath();
    if (context.roundRect) context.roundRect(x, y, barWidth, barHeight, Math.min(7, barHeight / 2));
    else context.rect(x, y, barWidth, barHeight);
    context.fill();
    context.fillStyle = theme.text;
    context.font = '10px "Microsoft JhengHei", sans-serif';
    context.textAlign = "center";
    context.textBaseline = "bottom";
    context.fillText(formatMoney(value, true), x + barWidth / 2, Math.max(bounds.top + 12, y - 5));
    context.fillStyle = theme.muted;
    context.textBaseline = "top";
    context.fillText(CATEGORY_DEFS[index].short, x + barWidth / 2, bounds.bottom + 10);
  });

  document.getElementById("barSubtitle").textContent = `${selectedAge}歲；醫療與長照為期間換算值，不併入一次金缺口線。`;
}

function collectState() {
  const inputs = {};
  INPUT_IDS.forEach((id) => {
    inputs[id] = document.getElementById(id).value;
  });
  DATE_IDS.forEach((id) => {
    inputs[id] = document.getElementById(id).value;
  });
  GROWTH_MODE_IDS.forEach((id) => {
    inputs[id] = document.getElementById(id).value;
  });
  inputs.maritalStatus = document.getElementById("maritalStatus").value;
  inputs.incomeType = document.getElementById("incomeType").value;
  return {
    inputs,
    lifeStage: document.getElementById("lifeStage").value,
    descriptions: readDescriptions(),
    financeStages,
    investments,
    fixedExpenses,
    heldAssets,
    debtItems,
    policies
  };
}

function serializeCurrentState() {
  return JSON.stringify(collectState());
}

function updateHistoryButtons() {
  document.getElementById("undoPlan").disabled = undoStack.length === 0;
  document.getElementById("redoPlan").disabled = redoStack.length === 0;
}

function recordHistory() {
  const currentSnapshot = serializeCurrentState();
  if (!historyReady) {
    historyReady = true;
    lastHistorySnapshot = currentSnapshot;
    updateHistoryButtons();
    return;
  }
  if (!applyingHistory && currentSnapshot !== lastHistorySnapshot) {
    undoStack.push(lastHistorySnapshot);
    if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
    redoStack = [];
    lastHistorySnapshot = currentSnapshot;
  }
  updateHistoryButtons();
}

function setFileStatus(message, type = "") {
  const status = document.getElementById("saveStatus");
  status.textContent = message;
  status.className = `save-status ${type}`.trim();
}

function saveState(showStatus = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collectState()));
  } catch {
    setFileStatus("此瀏覽器無法儲存，請使用匯出完整檔備份", "error");
    return;
  }
  if (showStatus) {
    const time = new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" });
    setFileStatus(`已存檔 ${time}`, "success");
  }
}

function loadState() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    setFileStatus("此瀏覽器無法讀取存檔，請使用匯入／匯出", "error");
  }
  if (!saved) {
    policies = normalizePolicies(structuredClone(samplePolicies));
    financeStages = [];
    expenseItems = [];
    investments = [];
    fixedExpenses = [];
    heldAssets = [];
    debtItems = [];
    return;
  }
  try {
    const state = JSON.parse(saved);
    if (state.inputs) {
      Object.entries(state.inputs).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
          element.value = value;
        }
      });
    }
    if (state.descriptions) {
      Object.entries(state.descriptions).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.value = value;
      });
    }
    if (state.lifeStage && LIFE_STAGE_PRIORITIES[state.lifeStage]) {
      document.getElementById("lifeStage").value = state.lifeStage;
    }
    policies = normalizePolicies(
      Array.isArray(state.policies) ? state.policies : structuredClone(samplePolicies)
    );
    financeStages = normalizeFinanceStages(
      Array.isArray(state.financeStages) ? state.financeStages : []
    );
    const hasMonthlyLivingExpense = Object.prototype.hasOwnProperty.call(state.inputs || {}, "monthlyLivingExpense");
    const migratedAnnualExpense = Number(state.inputs?.annualExpense) || 0;
    if (!hasMonthlyLivingExpense) {
      const legacyMonthlyExpense = Array.isArray(state.expenseItems)
        ? state.expenseItems.reduce((sum, item) => sum + (Number(item.monthlyAmount) || 0), 0)
        : migratedAnnualExpense / 12;
      document.getElementById("monthlyLivingExpense").value = legacyMonthlyExpense || 35000;
      expenseItems = [];
    } else {
      expenseItems = normalizeExpenseItems(Array.isArray(state.expenseItems) ? state.expenseItems : []);
    }
    investments = normalizeInvestments(Array.isArray(state.investments) ? state.investments : []);
    fixedExpenses = normalizeFixedExpenses(Array.isArray(state.fixedExpenses) ? state.fixedExpenses : []);
    heldAssets = normalizeResources(Array.isArray(state.heldAssets) ? state.heldAssets : [], "asset");
    const migratedDebt = Number(state.inputs?.debt) || 0;
    debtItems = normalizeResources(
      Array.isArray(state.debtItems)
        ? state.debtItems
        : migratedDebt > 0
          ? [{ name: "既有負債", type: "其他負債", value: migratedDebt, costs: [] }]
          : [],
      "debt"
    );
    setFileStatus("已載入本機存檔", "success");
  } catch {
    policies = normalizePolicies(structuredClone(samplePolicies));
    financeStages = [];
    expenseItems = [];
    investments = [];
    fixedExpenses = [];
    heldAssets = [];
    debtItems = [];
    setFileStatus("本機存檔無法讀取，已載入預設資料", "error");
  }
}

function applyImportedState(state) {
  if (!state || typeof state !== "object") throw new Error("檔案內容不是有效的規劃資料");
  const hasPlanningData = state.inputs || state.policies || state.investments || state.fixedExpenses
    || state.heldAssets || state.debtItems || state.expenseItems;
  if (!hasPlanningData) throw new Error("檔案中找不到可匯入的規劃資料");

  document.getElementById("retirementAge").value = "";
  document.getElementById("monthlyPension").value = "0";
  if (state.inputs) {
    Object.entries(state.inputs).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.value = value;
    });
  }
  ensureDateDefaults();
  if (state.descriptions) {
    Object.entries(state.descriptions).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.value = value;
    });
  }
  if (state.lifeStage && LIFE_STAGE_PRIORITIES[state.lifeStage]) {
    document.getElementById("lifeStage").value = state.lifeStage;
  }

  policies = normalizePolicies(Array.isArray(state.policies) ? state.policies : []);
  financeStages = normalizeFinanceStages(Array.isArray(state.financeStages) ? state.financeStages : []);
  const hasMonthlyLivingExpense = Object.prototype.hasOwnProperty.call(state.inputs || {}, "monthlyLivingExpense");
  if (!hasMonthlyLivingExpense && Array.isArray(state.expenseItems)) {
    document.getElementById("monthlyLivingExpense").value = state.expenseItems
      .reduce((sum, item) => sum + (Number(item.monthlyAmount) || 0), 0) || 35000;
    expenseItems = [];
  } else {
    expenseItems = normalizeExpenseItems(Array.isArray(state.expenseItems) ? state.expenseItems : []);
  }
  investments = normalizeInvestments(Array.isArray(state.investments) ? state.investments : []);
  fixedExpenses = normalizeFixedExpenses(Array.isArray(state.fixedExpenses) ? state.fixedExpenses : []);
  heldAssets = normalizeResources(Array.isArray(state.heldAssets) ? state.heldAssets : [], "asset");
  debtItems = normalizeResources(Array.isArray(state.debtItems) ? state.debtItems : [], "debt");
  expandedPolicyIds.clear();
  expandedResourceIds.clear();
  renderPolicies();
  renderFinanceStages();
  renderInvestments();
  renderFixedExpenses();
  renderRealEstate();
  renderResources("asset");
  renderResources("debt");
  recalculate();
}

function restoreHistorySnapshot(snapshot, message) {
  applyingHistory = true;
  try {
    applyImportedState(JSON.parse(snapshot));
    lastHistorySnapshot = serializeCurrentState();
  } finally {
    applyingHistory = false;
  }
  updateHistoryButtons();
  setFileStatus(message, "success");
}

function undoPlan() {
  if (!undoStack.length) return;
  const previousSnapshot = undoStack.pop();
  redoStack.push(serializeCurrentState());
  if (redoStack.length > HISTORY_LIMIT) redoStack.shift();
  restoreHistorySnapshot(previousSnapshot, "已回到上一步");
}

function redoPlan() {
  if (!redoStack.length) return;
  const nextSnapshot = redoStack.pop();
  undoStack.push(serializeCurrentState());
  if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
  restoreHistorySnapshot(nextSnapshot, "已回到下一步");
}

function createEmptyPlanState() {
  const today = isoDate(new Date());
  const inputs = Object.fromEntries(INPUT_IDS.map((id) => [id, "0"]));
  Object.assign(inputs, {
    currentAge: "24",
    retirementAge: "",
    planStartDate: today,
    incomeStartDate: today,
    incomeEndDate: "",
    maritalStatus: "single",
    inflation: "2",
    returnRate: "4",
    cashReturnRate: "0.695",
    premiumCashCapRate: "0",
    premiumCashCapStartAge: "52",
    premiumCashCapEndAge: "65",
    incomeGrowthMode: "compound",
    sideIncomeGrowthMode: "compound",
    incomeType: "salary",
    ltcYears: "8"
  });
  return {
    inputs,
    lifeStage: "single",
    descriptions: Object.fromEntries(DESCRIPTION_IDS.map((id) => [id, ""])),
    financeStages: [],
    investments: [],
    fixedExpenses: [],
    heldAssets: [],
    debtItems: [],
    policies: []
  };
}

function clearPlan() {
  const confirmed = window.confirm("確定要清除全部規劃資料嗎？清除後仍可按「回到上一步」復原。");
  if (!confirmed) return;
  applyImportedState(createEmptyPlanState());
  setFileStatus("已清除全部資料，可按「回到上一步」復原", "success");
}

function scheduleRecalculate() {
  if (pendingCalculation !== null) return;
  pendingCalculation = requestAnimationFrame(() => {
    pendingCalculation = null;
    recalculate();
  });
}

function renderReview(input) {
  const retirement = input.retirementAge;
  const age = document.getElementById("retirementAge");
  const invalid = age.validity.badInput || (age.value !== "" && !retirement);
  age.setAttribute("aria-invalid", String(invalid));
  const first = projection.find(r => r.liquidAssets < 0);
  const row = projection.find(r => r.age >= retirement);
  const status = invalid ? "請輸入 18 至 100 的整數年齡，退休設定尚未生效。"
    : !retirement ? (input.monthlyPension ? "請填退休年齡，退休金才會計入。" : "未啟用，沿用收入起訖日。")
    : `${row.age} 歲試算：${row.financeStage}，年收入 ${formatMoney(row.income)}，年收支結餘 ${formatMoney(row.operatingSurplus)}。`;
  document.getElementById("retirementStatus").textContent = status;
  const needsSetup = invalid || (!retirement && (!input.incomeEndDate || input.monthlyPension));
  document.getElementById("reviewHeadline").textContent = needsSetup
    ? "確認退休後的收入" : first ? `${first.age} 歲首次出現現金缺口` : "試算期間各年期末現金皆非負";
  document.getElementById("reviewDetail").textContent = needsSetup
    ? invalid || input.monthlyPension ? status : "未設定收入結束日或退休年齡。自訂階段以外，基礎收入會一路算到 100 歲。"
    : first ? `該年期末現金 ${formatMoney(first.liquidAssets)}，未自動出售投資或房產補足。` : status;
  const button = document.getElementById("reviewAction");
  button.textContent = needsSetup ? "設定退休" : first ? "查看缺口年度" : retirement ? "查看退休年度" : "調整收入";
  button.dataset.age = needsSetup ? "" : first?.age || (retirement ? row.age : "");
}

function annualCsv(rows) {
  const fields = {
    age: "年齡", date: "年度起日", openingCash: "期初現金", cashInterest: "現金利息",
    mainIncome: "主業", sideIncome: "副業", pension: "稅後退休金", consumptionExpense: "生活與持有支出含資產稅",
    incomeTax: "所得稅", debtRepayment: "還款", premium: "保費", operatingSurplus: "投資前年結餘",
    investmentContribution: "投入", investmentLiquidation: "收回", liquidAssets: "期末現金",
    investmentAssets: "投資餘額", heldAssetValue: "持有資產", debtValue: "負債", assets: "淨資產", totalGap: "一次金缺口",
    purchase:"資產購入", proceeds:"出售淨收款", drawdown:"貸款撥款", depositContribution:"其中定存投入",
    depositLiquidation:"其中定存收回", depositAssets:"其中定存本息", marketInvestmentAssets:"一般投資", policyInvestmentAssets:"保單投資"
  };
  return "\uFEFF" + [Object.values(fields).join(","), ...rows.map(row =>
    Object.keys(fields).map(key => key === "date" ? row.date : Number(row[key].toFixed(2))).join(",")
  )].join("\r\n");
}

function recalculate() {
  if (pendingCalculation !== null) {
    cancelAnimationFrame(pendingCalculation);
    pendingCalculation = null;
  }
  recordHistory();
  projection = projectPlan();
  renderComputedExpense();
  renderRecommendations();
  renderSummary();
  renderMission();
  renderFinancialRatios();
  renderEquivalentAssets();
  renderAgeTable();
  const input = readInputs();
  renderReview(input);
  document.getElementById("modelIncomeNotice").textContent = input.retirementAge
    ? `從 ${input.retirementAge} 歲起，基礎主副業改為每月稅後退休金 ${formatMoney(input.monthlyPension)}。自訂階段優先。`
    : input.incomeEndDate
    ? "已設定基礎收入結束日；各人生階段仍依各自日期與收入設定計算。"
    : "尚未設定基礎收入結束日：沒有其他階段覆蓋時，模型會將基礎收入延續至 100 歲。請在基本資料中填入預計退休日期，並另列退休後收入。";
  renderSelectedYear();
  drawLineChart();
  drawBarChart();
  saveState();
}

function exportAll() {
  recalculate();
  const payload = {
    format: "insurance-planning-complete",
    version: 1,
    calculationVersion: "2026.12.2",
    exportedAt: new Date().toISOString(),
    state: collectState(),
    projection
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `life-plan-${isoDate(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(url);
  setFileStatus("已匯出完整規劃檔", "success");
}

async function importPlan(file) {
  try {
    const payload = JSON.parse(await file.text());
    applyImportedState(payload.state || payload);
    saveState(true);
    setFileStatus(`已匯入 ${file.name}`, "success");
  } catch (error) {
    setFileStatus(`匯入失敗：${error.message}`, "error");
  }
}

const VIEW_HELP_TEXT = {
  overview: "查看試算結果；調整假設後可回到總覽比較變化。",
  finance: "先填目前收入、支出與家庭狀況，再查看系統更新的試算結果。",
  protection: "設定六大保障目標；可參考建議值，也能保留自己的規劃數字。",
  assets: "整理投資、不動產、其他資產、固定支出與負債。",
  policies: "管理現有保單與未來規劃，並查看各項保障的缺口影響。"
};

function setActiveView(view) {
  if (!Object.hasOwn(VIEW_HELP_TEXT, view)) return;
  activeView = view;

  document.querySelectorAll("[data-view-section]").forEach((section) => {
    section.hidden = section.dataset.viewSection !== view;
  });

  const showControls = view === "finance" || view === "protection";
  const showWorkspace = view === "overview" || view === "assets" || view === "policies";
  document.querySelector(".control-panel").hidden = !showControls;
  document.querySelector(".workspace").hidden = !showWorkspace;
  document.querySelector(".grid-layout").dataset.activeView = view;

  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.viewTarget === view));
  });
  document.getElementById("viewHelp").textContent = VIEW_HELP_TEXT[view];
  updateNavigationIndicator(true);

  if (view === "overview") {
    requestAnimationFrame(() => {
      drawLineChart();
      drawBarChart();
    });
  }
}

function scrollToPlanningSection(target, focusTarget) {
  focusTarget?.focus({ preventScroll: true });
  const offset = document.querySelector(".workflow-nav").offsetHeight + 16;
  window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset),
    behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

function bindEvents() {
  document.getElementById("ledgerAge").addEventListener("change", e => selectProjectionAge(e.target.value));
  document.getElementById("ledgerRetire").addEventListener("click", () => selectProjectionAge(readInputs().retirementAge));
  document.getElementById("ledgerReset").addEventListener("click", () => selectProjectionAge(projection[0].age));
  document.getElementById("reviewAction").addEventListener("click", event => {
    const age = event.currentTarget.dataset.age;
    if (!age) {
      setActiveView("finance");
      const target = document.getElementById("retirementAge");
      target.scrollIntoView({block: "center"});
      target.focus({preventScroll: true});
      return;
    }
    selectProjectionAge(age);
    const details = document.getElementById("yearCashflow").closest("details");
    details.open = true;
    scrollToPlanningSection(details, details.querySelector("summary"));
  });
  for (const [id, step] of [["previousAge", -1], ["nextAge", 1], ["jumpAge", 0]]) {
    document.getElementById(id).addEventListener("click", () => {
      chartHoverActive = false;
      selectProjectionAge(step ? Number(document.getElementById("selectedAge").value) + step : projection[0].age);
    });
  }
  document.getElementById("exportYears").addEventListener("click", () => {
    recalculate();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([annualCsv(projection)], {type:"text/csv;charset=utf-8"}));
    link.download = `life-plan-annual-${isoDate(new Date())}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  document.fonts?.ready.then(() => updateNavigationIndicator());
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.viewTarget === activeView) return;
      setActiveView(button.dataset.viewTarget);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
    });
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest(".file-menu")) return;
    document.querySelector(".file-menu").open = false;
  });

  document.querySelector(".file-menu-content").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button && button.id !== "importPlan") document.querySelector(".file-menu").open = false;
  });

  INPUT_IDS.forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      if (id === "currentAge") {
        renderPolicies();
        renderFinanceStages();
      }
      scheduleRecalculate();
    });
  });

  DATE_IDS.forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      renderFinanceStages();
      scheduleRecalculate();
    });
  });

  GROWTH_MODE_IDS.forEach((id) => {
    document.getElementById(id).addEventListener("change", recalculate);
  });

  document.getElementById("lifeStage").addEventListener("change", recalculate);
  document.getElementById("maritalStatus").addEventListener("change", recalculate);
  document.getElementById("incomeType").addEventListener("change", recalculate);

  document.querySelectorAll("[data-apply-recommendation]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.applyRecommendation;
      document.getElementById(targetId).value = lastRecommendations[targetId];
      recalculate();
    });
  });

  DESCRIPTION_IDS.forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      recordHistory();
      saveState();
    });
  });

  document.getElementById("addFinanceStage").addEventListener("click", () => {
    openStageManager();
  });

  document.getElementById("financeStageRows").addEventListener("input", (event) => {
    const stageElement = event.target.closest("[data-stage-index]");
    const field = event.target.dataset.stageField;
    if (!stageElement || !field) return;
    const stage = financeStages[Number(stageElement.dataset.stageIndex)];
    const numericFields = ["annualIncome", "sideIncome", "incomeGrowth", "sideIncomeGrowth"];
    stage[field] = numericFields.includes(field) ? Number(event.target.value) : event.target.value;
    recalculate();
  });

  document.getElementById("financeStageRows").addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    if (action === "manage-stages") {
      openStageManager();
      return;
    }
    const stageElement = event.target.closest("[data-stage-index]");
    if (!action || !stageElement) return;
    const index = Number(stageElement.dataset.stageIndex);
    if (action === "edit-stage") openEntityEditor("stage", index);
    if (action === "delete-stage") {
      financeStages.splice(index, 1);
      renderFinanceStages();
      recalculate();
    }
  });

  document.getElementById("addDeposit").addEventListener("click", () => {
    openEntityEditor("investment");
    Object.assign(editorDraft,{product:"deposit",name:"定期存款",returnRate:0,endDate:addYearsToIso(editorDraft.startDate,1)});
    document.getElementById("editModalTitle").textContent = "新增定存";
    renderEditorFields();
    showEntityEditor();
  });
  document.getElementById("addInvestment").addEventListener("click", () => {
    openEntityEditor("investment");
  });

  document.getElementById("investmentRows").addEventListener("input", (event) => {
    const row = event.target.closest("[data-investment-index]");
    const field = event.target.dataset.investmentField;
    if (!row || !field) return;
    const numericFields = ["lumpSum", "recurringAmount", "returnRate"];
    investments[Number(row.dataset.investmentIndex)][field] = numericFields.includes(field)
      ? Number(event.target.value)
      : event.target.value;
    recalculate();
  });

  document.getElementById("investmentRows").addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const row = event.target.closest("[data-investment-index]");
    if (!action || !row) return;
    const index = Number(row.dataset.investmentIndex);
    if (action === "edit-investment") openEntityEditor("investment", index);
    if (action === "delete-investment") {
      investments.splice(index, 1);
      renderInvestments();
      recalculate();
    }
  });

  document.getElementById("addFixedExpense").addEventListener("click", () => {
    openEntityEditor("fixedExpense");
  });

  document.getElementById("fixedExpenseRows").addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const row = event.target.closest("[data-fixed-expense-index]");
    if (!action || !row) return;
    const index = Number(row.dataset.fixedExpenseIndex);
    if (action === "edit-fixed-expense") openEntityEditor("fixedExpense", index);
    if (action === "delete-fixed-expense") {
      fixedExpenses.splice(index, 1);
      renderFixedExpenses();
      recalculate();
    }
  });

  document.getElementById("addHeldAsset").addEventListener("click", () => {
    openEntityEditor("asset");
  });

  document.getElementById("addRealEstate").addEventListener("click", () => {
    openRealEstateEditor();
  });

  document.getElementById("addDebtItem").addEventListener("click", () => {
    openEntityEditor("debt");
  });

  ["realEstateRows", "heldAssetRows", "debtRows"].forEach((containerId) => {
    const container = document.getElementById(containerId);
    container.addEventListener("input", (event) => {
      const row = event.target.closest("[data-resource-index]");
      if (!row) return;
      const kind = row.dataset.resourceKind;
      const list = kind === "asset" ? heldAssets : debtItems;
      const item = list[Number(row.dataset.resourceIndex)];
      const field = event.target.dataset.resourceField;
      const costField = event.target.dataset.costField;
      if (costField) {
        const costRow = event.target.closest("[data-cost-index]");
        item.costs[Number(costRow.dataset.costIndex)][costField] = costField === "annualAmount"
          ? Number(event.target.value)
          : event.target.value;
      } else if (field) {
        item[field] = field === "value" ? Number(event.target.value) : event.target.value;
      }
      recalculate();
    });

    container.addEventListener("click", (event) => {
      const action = event.target.dataset.action;
      const row = event.target.closest("[data-resource-index]");
      if (!action || !row) return;
      const kind = row.dataset.resourceKind;
      const list = kind === "asset" ? heldAssets : debtItems;
      const index = Number(row.dataset.resourceIndex);
      if (action === "edit-resource") {
        if (containerId === "realEstateRows") openRealEstateEditor(index);
        else openEntityEditor(kind, index);
        return;
      } else if (action === "delete-resource") {
        list.splice(index, 1);
      } else {
        return;
      }
      if (kind === "asset") {
        renderRealEstate();
        renderResources("asset");
      } else {
        renderResources("debt");
      }
      recalculate();
    });
  });

  document.getElementById("selectedAge").addEventListener("input", (event) => {
    chartHoverActive = false;
    selectProjectionAge(event.target.value);
  });
  document.getElementById("ageTable").addEventListener("click", (event) => {
    const button = event.target.closest("[data-inspect-age]");
    if (!button) return;
    chartHoverActive = false;
    selectProjectionAge(button.dataset.inspectAge);
    document.getElementById("ageSelectionStatus").textContent = `已選擇 ${button.dataset.inspectAge} 歲，年度快照已更新。`;
  });
  document.getElementById("viewSelectedAgeChart").addEventListener("click", () => {
    scrollToPlanningSection(document.getElementById("projectionCharts"), document.getElementById("projectionChartTitle"));
  });
  document.getElementById("viewAgeChecklist").addEventListener("click", () => {
    scrollToPlanningSection(document.getElementById("ageChecklist"), document.getElementById("ageChecklistTitle"));
  });
  const lineCanvas = document.getElementById("lineChart");
  lineCanvas.addEventListener("click", (event) => {
    const rect = lineCanvas.getBoundingClientRect();
    const left = rect.width < 360 ? 54 : 70;
    const right = rect.width - 18;
    const pointerX = Math.max(left, Math.min(right, event.clientX - rect.left));
    const index = Math.round(
      ((pointerX - left) / Math.max(1, right - left)) * Math.max(1, projection.length - 1)
    );
    chartHoverActive = true;
    selectProjectionAge(projection[index].age);
  });
  lineCanvas.addEventListener("pointerleave", () => {
    chartHoverActive = false;
    drawLineChart();
  });

  document.getElementById("addPolicy").addEventListener("click", () => {
    openEntityEditor("policy");
  });

  document.getElementById("loadSample").addEventListener("click", () => {
    policies = normalizePolicies(structuredClone(samplePolicies));
    expandedPolicyIds.clear();
    renderPolicies();
    recalculate();
  });

  document.getElementById("savePlan").addEventListener("click", () => {
    recalculate();
    saveState(true);
  });
  document.getElementById("undoPlan").addEventListener("click", undoPlan);
  document.getElementById("redoPlan").addEventListener("click", redoPlan);
  document.getElementById("clearPlan").addEventListener("click", clearPlan);
  document.getElementById("importPlan").addEventListener("click", () => {
    document.getElementById("importFile").click();
  });
  document.getElementById("importFile").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (file) {
      document.querySelector(".file-menu").open = false;
      await importPlan(file);
    }
    event.target.value = "";
  });
  document.getElementById("exportAll").addEventListener("click", exportAll);

  document.getElementById("policyRows").addEventListener("input", (event) => {
    const row = event.target.closest("tr[data-index]");
    const field = event.target.dataset.field;
    const benefitField = event.target.dataset.benefitField;
    const premiumField = event.target.dataset.premiumField;
    if (!row || (!field && !benefitField && !premiumField)) {
      return;
    }
    const index = Number(row.dataset.index);
    if (premiumField) {
      const premiumRow = event.target.closest("[data-premium-index]");
      const premiumIndex = Number(premiumRow.dataset.premiumIndex);
      policies[index].premiumSchedule[premiumIndex][premiumField] = Number(event.target.value);
      const currentPremium = document.querySelector(`tr[data-index="${index}"] .premium-current`);
      if (currentPremium) {
        currentPremium.textContent = `目前 ${formatMoney(premiumAtAge(policies[index], numberValue("currentAge")))}`;
      }
    } else if (benefitField) {
      const benefitRow = event.target.closest(".benefit-row");
      const benefitIndex = Number(benefitRow.dataset.benefitIndex);
      const benefit = policies[index].benefits[benefitIndex];
      benefit[benefitField] = benefitField === "amount"
        ? Number(event.target.value)
        : event.target.value;
      if (benefitField === "category") {
        benefit.type = BENEFIT_TYPES[benefit.category][0];
        benefit.unit = defaultUnit(benefit.category, benefit.type);
        renderPolicies();
      } else if (benefitField === "type") {
        benefit.unit = defaultUnit(benefit.category, benefit.type);
        renderPolicies();
      }
    } else {
      const numericFields = ["premium", "startAge", "endAge"];
      policies[index][field] = numericFields.includes(field)
        ? Number(event.target.value)
        : event.target.value;
      if (field === "contractType" && policies[index].contractType === "main") {
        policies[index].parentId = "";
      }
      if (field === "premiumMode" && policies[index].premiumMode === "stepped" && !policies[index].premiumSchedule.length) {
        policies[index].premiumSchedule.push({
          id: makeId("premium"),
          startAge: policies[index].startAge,
          endAge: policies[index].endAge,
          annualPremium: policies[index].premium
        });
      }
    }
    if (field === "startAge" || field === "contractType" || field === "premiumMode") {
      renderPolicies();
    }
    recalculate();
  });

  document.getElementById("policyRows").addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const row = event.target.closest("tr[data-index]");
    if (!action || !row) return;
    const index = Number(row.dataset.index);
    if (action === "edit-policy") {
      openEntityEditor("policy", index);
      return;
    }
    if (action === "delete") {
      const policyId = policies[index].id;
      policies = policies.filter((policy, policyIndex) => policyIndex !== index && policy.parentId !== policyId);
    } else {
      return;
    }
    renderPolicies();
    recalculate();
  });

  document.getElementById("closeEditModal").addEventListener("click", closeEntityEditor);
  document.querySelectorAll('[data-modal-action="cancel"]').forEach((button) => {
    button.addEventListener("click", closeEntityEditor);
  });

  document.getElementById("editModalForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateEditorFields()) {
      document.getElementById("editModalForm").reportValidity();
      return;
    }
    if (editorType === "stage-list") closeEntityEditor();
    else if (editorDraft) commitEntityEditor();
  });

  document.getElementById("editModalFields").addEventListener("input", (event) => {
    if (!editorDraft) return;

    const draftField = event.target.dataset.draftField;
    if (draftField) {
      const numericDraftFields = ["houseTaxRate"];
      editorDraft[draftField] = event.target.type === "number" || numericDraftFields.includes(draftField)
        ? Number(event.target.value)
        : event.target.value;

      if (draftField === "contractType") {
        if (editorDraft.contractType === "main") editorDraft.parentId = "";
        renderEditorFields();
      } else if (draftField === "productType" || draftField === "investmentMode") {
        renderEditorFields();
      } else if (draftField === "premiumMode") {
        if (editorDraft.premiumMode === "stepped" && !editorDraft.premiumSchedule.length) {
          editorDraft.premiumSchedule.push({
            id: makeId("premium"),
            startAge: editorDraft.startAge,
            endAge: editorDraft.endAge,
            annualPremium: editorDraft.premium
          });
        }
        renderEditorFields();
      } else if (editorType === "debt" && ["value", "interestRate", "loanYears"].includes(draftField)) {
        const estimate = document.querySelector(".loan-calculator span");
        if (estimate) {
          estimate.textContent = `依目前餘額、利率與年限試算：每月 ${formatMoney(calculateMonthlyLoanPayment(editorDraft.value, editorDraft.interestRate, editorDraft.loanYears))}`;
        }
      } else if (editorType === "asset" && ["taxCategory","sale"].includes(draftField)) {
        renderEditorFields();
      } else if (editorType === "asset" && ["vehicleCC", "fuel", "houseTaxBase", "houseTaxRate"].includes(draftField)) {
        const estimate = document.querySelector(".loan-calculator span");
        if (estimate) {
          estimate.textContent = `${editorDraft.taxCategory === "vehicle" ? "估算牌照稅與公路養管費" : "估算房屋稅"}：每年 ${formatMoney(annualAssetTax(editorDraft))}`;
        }
      } else if (editorType === "stage" && ["annualIncome", "sideIncome", "incomeGrowth", "sideIncomeGrowth", "incomeGrowthMode", "sideIncomeGrowthMode", "incomeType", "livingExpenseRate", "startDate", "extraMonthlyExpense"].includes(draftField)) {
        const estimate = estimateStageAnnualExpense(editorDraft);
        const preview = document.querySelector(".stage-expense-preview span");
        if (preview) {
          preview.textContent = `系統估算年支出 ${formatMoney(estimate.total)}｜月均 ${formatMoney(estimate.total / 12)}｜其中稅務 ${formatMoney(estimate.tax)}`;
        }
      }
      validateEditorFields();
      return;
    }

    const benefitField = event.target.dataset.benefitField;
    if (benefitField) {
      const row = event.target.closest("[data-benefit-index]");
      if (!row) return;
      const benefit = editorDraft.benefits[Number(row.dataset.benefitIndex)];
      benefit[benefitField] = event.target.type === "number"
        ? Number(event.target.value)
        : event.target.value;
      if (benefitField === "category") {
        benefit.type = BENEFIT_TYPES[benefit.category][0];
        benefit.unit = defaultUnit(benefit.category, benefit.type);
        renderEditorFields();
      } else if (benefitField === "type") {
        benefit.unit = defaultUnit(benefit.category, benefit.type);
        renderEditorFields();
      }
      return;
    }

    const premiumField = event.target.dataset.premiumField;
    if (premiumField) {
      const row = event.target.closest("[data-premium-index]");
      if (!row) return;
      editorDraft.premiumSchedule[Number(row.dataset.premiumIndex)][premiumField] = Number(event.target.value);
      return;
    }

    const costField = event.target.dataset.costField;
    if (costField) {
      const row = event.target.closest("[data-cost-index]");
      if (!row) return;
      editorDraft.costs[Number(row.dataset.costIndex)][costField] = event.target.type === "number"
        ? Number(event.target.value)
        : event.target.value;
      return;
    }

    const weight = event.target.dataset.weight;
    if (weight) {
      const i = Number(event.target.closest("[data-weight-index]").dataset.weightIndex);
      editorDraft.rebalanceSchedule[i][weight] = Number(event.target.value) / (weight === "age" ? 1 : 100);
      validateEditorFields();
      return;
    }
    const contributionField = event.target.dataset.contributionField;
    if (contributionField) {
      const row = event.target.closest("[data-contribution-index]");
      if (!row) return;
      editorDraft.contributionSchedule[Number(row.dataset.contributionIndex)][contributionField] = Number(event.target.value);
    }
  });

  document.getElementById("editModalFields").addEventListener("click", (event) => {
    const action = event.target.dataset.editorAction;
    if (!action || !editorDraft) return;

    if (["add-rider", "edit-rider"].includes(action) && !validateEditorFields()) {
      document.getElementById("editModalForm").reportValidity();
      return;
    }
    if (action === "add-weight") {
      editorDraft.rebalanceSchedule ||= [];
      editorDraft.rebalanceSchedule.push({id: makeId("rebalance"), age: readInputs().currentAge, targetWeight: 1});
    } else if (action === "remove-weight") {
      editorDraft.rebalanceSchedule.splice(Number(event.target.closest("[data-weight-index]").dataset.weightIndex), 1);
    } else if (action === "calculate-debt-payment") {
      editorDraft.monthlyPayment = Math.round(
        calculateMonthlyLoanPayment(editorDraft.value, editorDraft.interestRate, editorDraft.loanYears)
      );
      renderEditorFields();
    } else if (action === "add-stage-modal") {
      openEntityEditor("stage");
      return;
    } else if (action === "edit-stage-modal") {
      const row = event.target.closest("[data-stage-index]");
      if (row) openEntityEditor("stage", Number(row.dataset.stageIndex));
      return;
    } else if (action === "delete-stage-modal") {
      const row = event.target.closest("[data-stage-index]");
      if (row) financeStages.splice(Number(row.dataset.stageIndex), 1);
      renderFinanceStages();
      recalculate();
    } else if (action === "add-rider") {
      if (editorIndex === null) return;
      policies[editorIndex] = structuredClone(editorDraft);
      openRiderEditor(editorDraft.id);
      return;
    } else if (action === "edit-rider") {
      const row = event.target.closest("[data-policy-index]");
      if (!row || editorIndex === null) return;
      policies[editorIndex] = structuredClone(editorDraft);
      openRiderEditor(editorDraft.id, Number(row.dataset.policyIndex));
      return;
    } else if (action === "delete-rider") {
      const row = event.target.closest("[data-policy-index]");
      if (row) policies.splice(Number(row.dataset.policyIndex), 1);
      renderPolicies();
      recalculate();
    } else if (action === "add-cost") {
      editorDraft.costs.push({ id: makeId("cost"), name: "年度支出", annualAmount: 0 });
    } else if (action === "delete-cost") {
      const row = event.target.closest("[data-cost-index]");
      if (row) editorDraft.costs.splice(Number(row.dataset.costIndex), 1);
    } else if (action === "add-contribution") {
      const currentAge = numberValue("currentAge") || 24;
      editorDraft.contributionSchedule = Array.isArray(editorDraft.contributionSchedule) ? editorDraft.contributionSchedule : [];
      editorDraft.contributionSchedule.push({
        id: makeId("contribution"),
        startAge: currentAge,
        endAge: currentAge,
        recurringAmount: editorDraft.recurringAmount || 0
      });
    } else if (action === "remove-contribution") {
      const row = event.target.closest("[data-contribution-index]");
      if (row) editorDraft.contributionSchedule.splice(Number(row.dataset.contributionIndex), 1);
    } else if (action === "add-benefit") {
      editorDraft.benefits.push({
        id: makeId("benefit"),
        category: "death",
        type: BENEFIT_TYPES.death[0],
        amount: 1000000,
        unit: defaultUnit("death", BENEFIT_TYPES.death[0])
      });
    } else if (action === "delete-benefit") {
      const row = event.target.closest("[data-benefit-index]");
      if (row) editorDraft.benefits.splice(Number(row.dataset.benefitIndex), 1);
    } else if (action === "add-premium") {
      const previous = editorDraft.premiumSchedule.at(-1);
      const startAge = previous ? Math.min(100, Number(previous.endAge) + 1) : editorDraft.startAge;
      editorDraft.premiumSchedule.push({
        id: makeId("premium"),
        startAge,
        endAge: editorDraft.endAge,
        annualPremium: previous?.annualPremium ?? editorDraft.premium
      });
    } else if (action === "delete-premium") {
      const row = event.target.closest("[data-premium-index]");
      if (row) editorDraft.premiumSchedule.splice(Number(row.dataset.premiumIndex), 1);
    } else {
      return;
    }
    if (editorDraft) renderEditorFields();
  });

  document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("editModal");
    if (!modal.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeEntityEditor();
      } else if (event.key === "Tab") {
        const focusable = [...modal.querySelectorAll('button, input, select, textarea, [tabindex="0"]')]
          .filter((element) => !element.disabled && element.getClientRects().length);
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      return;
    }
    if (event.key === "Escape") document.querySelector(".file-menu").open = false;
    const isEditing = ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName);
    if (isEditing || !(event.ctrlKey || event.metaKey)) return;
    const key = event.key.toLowerCase();
    if (key === "z" && !event.shiftKey) {
      event.preventDefault();
      undoPlan();
    } else if (key === "y" || (key === "z" && event.shiftKey)) {
      event.preventDefault();
      redoPlan();
    }
  });

  let resizeFrame;
  const refreshLayout = () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      updateNavigationIndicator();
      drawLineChart();
      drawBarChart();
    });
  };
  window.addEventListener("resize", refreshLayout);
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(refreshLayout);
    document.querySelectorAll(".workflow-nav, .chart-panel").forEach((panel) => observer.observe(panel));
  }
}

ensureDateDefaults();
loadState();
renderPolicies();
renderFinanceStages();
renderInvestments();
renderFixedExpenses();
renderRealEstate();
renderResources("asset");
renderResources("debt");
bindEvents();
setActiveView("overview");
recalculate();
