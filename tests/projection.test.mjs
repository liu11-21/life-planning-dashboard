import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const baseInputs = {
  currentAge: 24, planStartDate: '2026-01-01', incomeStartDate: '2026-01-01', incomeEndDate: '',
  annualIncome: 0, sideIncome: 0, incomeGrowth: 0, sideIncomeGrowth: 0,
  incomeGrowthMode: 'compound', sideIncomeGrowthMode: 'compound', incomeType: 'salary',
  monthlyLivingExpense: 0, assets: 1000000, cashReturnRate: 0, returnRate: 4, inflation: 0,
  dependentsCount: 0, dependentSupportYears: 0, maritalStatus: 'single', premiumCashCapRate: 0,
  premiumCashCapStartAge: 24, premiumCashCapEndAge: 65, accidentTarget: 0,
  medicalDaily: 0, cancerTarget: 0, criticalTarget: 0, ltcMonthly: 0, ltcYears: 8,
};

function model(fixture = {}) {
  const context = vm.createContext({ structuredClone });
  vm.runInContext(source.slice(0, source.lastIndexOf('\nensureDateDefaults();')), context);
  context.fixture = { ...fixture, inputs: { ...baseInputs, ...fixture.inputs } };
  vm.runInContext(`
    readInputs = () => fixture.inputs;
    policies = normalizePolicies(fixture.policies || []);
    investments = normalizeInvestments(fixture.investments || []);
    debtItems = normalizeResources(fixture.debtItems || [], 'debt');
    heldAssets = normalizeResources(fixture.heldAssets || [], 'asset');
    fixedExpenses = normalizeFixedExpenses(fixture.fixedExpenses || []);
    financeStages = normalizeFinanceStages(fixture.financeStages || []);
  `, context);
  return { context, run: (code) => vm.runInContext(code, context), rows: () => vm.runInContext('projectPlan()', context) };
}
function approx(actual, expected, tolerance = 0.001) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance, `預期 ${expected}，實際 ${actual}`);
}
const policy = { name: '保障', premium: 120000, startAge: 24, endAge: 100, category: 'death', coverage: 0 };
const debt = { name: '信貸', value: 120000, interestRate: 0, monthlyPayment: 10000, startDate: '2026-01-01' };

test('新購房屋與貸款：借款不是收入，還本不造成淨值損失', () => {
  const home = {value:900000,assetClass:'realEstate',transfer:'yes',startDate:'2026-07-01'};
  const loan = {...debt,value:600000,startDate:home.startDate,transfer:'yes'};
  const [r,s] = model({heldAssets:[home],debtItems:[loan]}).rows();
  approx(r.purchase,900000); approx(r.drawdown,600000); approx(r.income,0);
  approx(r.debtRepayment,60000); approx(r.debtValue,540000); approx(r.realEstateValue,900000);
  approx(r.liquidAssets,640000); approx(r.assets,1000000);
  approx(s.drawdown,0); approx(s.purchase,0); approx(s.assets,1000000);
});
test('出售與提前結清同年：只計入淨售款一次，未償本金一併扣除', () => {
  const endDate='2026-10-01';
  const [r,s]=model({heldAssets:[{value:250000,sale:'yes',saleAmount:210000,endDate}],
    debtItems:[{...debt,endDate,monthlyPayment:0}]}).rows();
  approx(r.heldAssetValue,0); approx(r.proceeds,210000); approx(r.debtValue,0);
  approx(r.assets,1090000); approx(s.proceeds,0); approx(s.assets,1090000);
});
test('跨週年估值與現金同一口徑，週年日交易歸下一列', () => {
  const [a,b,c]=model({heldAssets:[{value:500000,transfer:'yes',startDate:'2027-01-01',
    annualGrowthRate:10,sale:'yes',saleAmount:560000,endDate:'2028-01-01'}]}).rows();
  approx(a.heldAssetValue,0); approx(a.purchase,0); approx(b.heldAssetValue,550000);
  approx(b.assets,1050000); approx(c.assets,1060000); approx(c.heldAssetValue,0);
});
test('舊檔與基準日前交易不會重複扣價款或撥款', () => {
  const r=model({heldAssets:[{value:120000},{value:50000,startDate:'2025-01-01',transfer:'yes'}],
    debtItems:[{...debt,monthlyPayment:0}]}).rows()[0];
  approx(r.purchase,0); approx(r.drawdown,0); approx(r.liquidAssets,1000000); approx(r.assets,1050000);
});
test('定存以實際日數單利計算、跨年度不複利且不參與再平衡', () => {
  const [a,b,c]=model({investments:[{product:'deposit',lumpSum:100000,returnRate:3,endDate:'2028-01-01'},
    {rebalanceSchedule:[{age:25,targetWeight:1}]}]}).rows();
  approx(a.liquidAssets,900000); approx(a.depositAssets,103000);
  approx(b.depositLiquidation,106000); approx(b.depositAssets,0); approx(b.liquidAssets,1006000);
  approx(c.depositLiquidation,0); approx(c.assets,1006000);
});
test('既有定存只計規劃後利息，年中到期', () => {
  const [r]=model({investments:[{product:'deposit',openingValue:36500,returnRate:10,
    startDate:'2025-03-01',endDate:'2026-02-01'}]}).rows();
  approx(r.depositContribution,0); approx(r.depositLiquidation,36810); approx(r.liquidAssets,1036810);
});
test('起日與到期日在週年日的同日借還不創造資金', () => {
  const [r,s]=model({debtItems:[{...debt,transfer:'yes',startDate:'2027-01-01',endDate:'2027-01-01'}]}).rows();
  approx(r.debtRepayment,0); approx(s.drawdown,120000); approx(s.debtRepayment,120000); approx(s.assets,1000000);
});
test('閏日週年回到 2 月 29 日，不漏掉 28 日的定期投入與貸款', () => {
  const rows=model({inputs:{planStartDate:'2024-02-29'},investments:[{startDate:'2028-02-28',recurringAmount:1000}],
    debtItems:[{...debt,startDate:'2028-01-29'}]}).rows();
  approx(rows[3].investmentContribution,1000); approx(rows[3].debtRepayment,10000);
});
test('月租按月末周年日計，年中起訖為 3 期而非整年', () => {
  const [r]=model({fixedExpenses:[{monthlyAmount:1000,startDate:'2026-07-31',endDate:'2026-09-30'}]}).rows();
  approx(r.fixedExpense,3000);
});
test('115 年綜所稅各級距邊界與本人 70 歲免稅額', () => {
  const m=model();
  for(const [taxable,tax] of [[610000,30500],[1380000,122900],[2770000,400900],[5190000,1126900],[5290000,1166900]]) {
    approx(m.run(`estimateIncomeTax(${taxable+464000},0,fixture.inputs)`),tax);
  }
  const [a,b]=model({inputs:{currentAge:69,annualIncome:720000}}).rows();
  approx(a.incomeTax,12800); approx(b.incomeTax,10275);
});
test('自用小客車排氣量與燃料類型邊界', () => {
  const m=model();
  approx(m.run("annualAssetTax({taxCategory:'vehicle',vehicleCC:1800})"),11920);
  approx(m.run("annualAssetTax({taxCategory:'vehicle',vehicleCC:1801,fuel:'diesel'})"),14938);
  approx(m.run("annualAssetTax({taxCategory:'vehicle',vehicleCC:8000})"),166920);
});
test('混合 100 組交易逐年對帳：總覽、現金、淨值與投資分項一致', () => {
  const m=model();
  for(let i=1;i<=100;i++){
    const rows=m.run(`(() => {
      heldAssets=normalizeResources([{value:${i*11000},transfer:'yes',sale:'yes',saleAmount:${i*9000},endDate:'2029-09-01'}],'asset');
      debtItems=normalizeResources([{value:${i*8500},transfer:'yes',monthlyPayment:${i*155},interestRate:${i%9},endDate:'2030-02-01'}],'debt');
      investments=normalizeInvestments([{product:'deposit',lumpSum:${i*200},returnRate:3,endDate:'2027-12-15'},{recurringAmount:500,returnRate:${i%11-5}}]);
      return projectPlan().map(r=>[ledgerFor(r).reconciled,r.assets,r.investmentAssets]);
    })()`);
    assert.equal(rows.length,77);
    assert.ok(rows.every(([ok,net,invested])=>ok && Number.isFinite(net) && invested>=0));
  }
});

test('退休當年停主副業、稅後退休金不再課稅，未啟用則不計', () => {
  const inputs = { annualIncome: 900000, sideIncome: 100000, monthlyPension: 60000 };
  const rows = model({inputs: {...inputs, retirementAge:25}}).rows();
  approx(rows[0].income, 1000000);
  approx(rows[1].income, 720000);
  approx(rows[1].incomeTax, 0);
  approx(rows[1].liquidAssets - rows[0].liquidAssets, 720000);
  approx(model({inputs}).rows()[1].income, 1000000);
});
test('自訂階段優先，結束後恢復退休金', () => {
  const rows = model({inputs:{retirementAge:24,monthlyPension:20000},
    financeStages:[{name:'短期工作',startDate:'2026-01-01',endDate:'2026-12-31',annualIncome:360000}]}).rows();
  approx(rows[0].income,360000);
  approx(rows[0].pension,0);
  approx(rows[1].income,240000);
});
test('平準與階梯保費在末繳年齡之後停扣，保障仍有效', () => {
  for (const premiumMode of ['level','stepped']) {
    const rows = model({policies:[{...policy,premiumMode,payUntil:25,coverage:500000,
      premiumSchedule:[{startAge:24,endAge:100,annualPremium:120000}]}]}).rows();
    approx(rows[1].premium,120000);
    approx(rows[2].premium,0);
    approx(rows[2].coverage.death,500000);
  }
});
test('附約只在主附約交集有效，孤立附約不計費', () => {
  const rider = {...policy,contractType:'rider',parentId:'main',premium:2000};
  const rows = model({policies:[{...policy,id:'main',startAge:25,endAge:25},rider,{...rider,parentId:'missing'}]}).rows();
  approx(rows[0].premium,0);
  approx(rows[1].premium,122000);
  approx(rows[2].activeCount,0);
});
test('期初市值不扣現金，新投入扣一次，到期轉回', () => {
  const rows = model({investments:[{openingValue:90000,lumpSum:10000,startDate:'2025-01-01',
    endDate:'2027-01-01',returnRate:10}]}).rows();
  approx(rows[0].investmentContribution,10000);
  approx(rows[0].investmentLiquidation,110000);
  approx(rows[1].liquidAssets,1100000);
});
test('年初再平衡排除年中才開始的項目，未分配部分回現金', () => {
  const rows = model({investments:[{openingValue:100000,rebalanceSchedule:[{age:24,targetWeight:0.6}]},
    {startDate:'2026-06-01',rebalanceSchedule:[{age:24,targetWeight:0.4}]}]}).rows();
  approx(rows[0].investmentAssets,60000);
  approx(rows[0].liquidAssets,1040000);
  approx(rows[0].assets,1100000);
});
test('逐年 CSV 包含期初至百歲、可核對期末現金，無個人文字', () => {
  const csv = model({inputs:{retirementAge:24,monthlyPension:1000}}).run('annualCsv(projectPlan())');
  const lines = csv.split('\r\n');
  assert.equal(lines.length,78);
  assert.equal(lines[1].split(',')[14],'1012000');
  assert.match(lines.at(-1),/^100,/);
});

test('財務比率使用正確資產與負債，還本後的淨資產不重複扣本金', () => {
  const row = model({ inputs: { annualIncome: 600000, monthlyLivingExpense: 10000 }, debtItems: [debt] }).rows()[0];
  approx(row.debtValue, 0);
  approx(row.financialRatios.overallDebt, 0);
  approx(row.financialRatios.financialBurden, 120000 / (600000 - row.incomeTax) * 100);
  approx(row.assets, 1000000 + 600000 - row.incomeTax - 120000 - 120000);
});
test('保費門檻只分攤收入與存款來源，不會重複扣除保費', () => {
  const fixture = { inputs: { annualIncome: 600000, premiumCashCapRate: 10 }, policies: [policy] };
  const capped = model(fixture).rows()[0];
  const uncapped = model({ ...fixture, inputs: { ...fixture.inputs, premiumCashCapRate: 0 } }).rows()[0];
  approx(capped.liquidAssets, uncapped.liquidAssets);
  approx(capped.premiumCashCharge, 60000);
});
test('負現金不套用存款利率，不憑空產生借款利息', () => {
  const rows = model({ inputs: { assets: 0, monthlyLivingExpense: 100, cashReturnRate: 10 } }).rows();
  approx(rows[0].liquidAssets, -1200);
  approx(rows[1].liquidAssets, -2400);
});
test('投資到期後不再多計一整年報酬', () => {
  const rows = model({ investments: [{ id: 'a', lumpSum: 100000, returnRate: 10, startDate: '2026-01-01', endDate: '2027-01-01' }] }).rows();
  approx(rows[0].investmentLiquidation, 110000);
  approx(rows[0].assets, 1010000);
  approx(rows[1].assets, 1010000);
});
test('年中開始並到期的短期投資仍會被計算', () => {
  const row = model({ investments: [{ lumpSum: 100000, returnRate: 10, startDate: '2026-04-01', endDate: '2026-10-01' }] }).rows()[0];
  approx(row.investmentContribution, 100000);
  assert.ok(row.investmentLiquidation > 100000 && row.investmentLiquidation < 110000);
  approx(row.investmentAssets, 0);
});
test('投資起訖同日只歸還本金，不產生報酬或定期投入', () => {
  const row = model({ investments: [{ lumpSum: 100000, recurringAmount: 1000, returnRate: 10, startDate: '2026-04-01', endDate: '2026-04-01' }] }).rows()[0];
  approx(row.investmentContribution, 100000);
  approx(row.investmentLiquidation, 100000);
  approx(row.assets, 1000000);
});
test('再平衡權重超過一時不會創造資產，不足一時餘款轉現金', () => {
  for (const weight of [0.5, 2]) {
    const rows = model({ investments: [{ id: 'a', lumpSum: 100000, returnRate: 0, rebalanceSchedule: [{ age: 25, targetWeight: weight }] }] }).rows();
    approx(rows[1].assets, 1000000);
    approx(rows[1].investmentAssets, weight < 1 ? 50000 : 100000);
  }
});
test('貸款最後一期不超扣，零月付仍累計明示貸款利息', () => {
  const m = model();
  approx(m.run("debtPaymentForYear({value:15000, monthlyPayment:10000, interestRate:0, startDate:'2026-01-01'}, '2026-01-01')"), 15000);
  approx(m.run("debtBalanceAtDate({value:100000, monthlyPayment:0, interestRate:12, startDate:'2026-01-01'}, '2027-01-01')"), 100000 * 1.01 ** 12);
});
test('貸款到期會扣清餘額，避免負債憑空消失', () => {
  for (const endDate of ['2026-07-01', '2027-01-01']) {
    const rows = model({ debtItems: [{ ...debt, monthlyPayment: 0, endDate }] }).rows();
    approx(rows[0].expense, 120000);
    approx(rows[0].debtValue, 0);
    approx(rows[0].assets, 880000);
    approx(rows[1].expense, 0);
    approx(rows[1].assets, 880000);
  }
});
test('日期按完整月與週年計算，閏日加年不跨到三月', () => {
  const m = model();
  assert.equal(m.run("addYearsToIso('2024-02-29', 1)"), '2025-02-28');
  assert.equal(m.run("monthsBetween('2026-01-31', '2026-02-01')"), 0);
  assert.equal(m.run("monthsBetween('2026-01-31', '2026-02-28')"), 1);
  assert.equal(m.run("dateToAge('2027-01-01', {currentAge:24, planStartDate:'2026-10-21'})"), 24);
});
test('單利減值與極端投資報酬不產生負本金或 NaN', () => {
  const m = model();
  approx(m.run("applyAnnualChange(100, -80, 3, 'simple')"), 0);
  approx(m.run("periodicContributionFutureValue(1000, -150, 'monthly')"), 0);
  approx(m.run("periodicContributionFutureValue(1000, 0.000000000001, 'monthly')"), 12000);
});
test('投資型保單使用相同投入時點與報酬計算', () => {
  const row = model({ policies: [{ ...policy, premium: 0, productType: 'investmentLinked', investmentMode: 'lumpSum', investmentAmount: 100000, investmentReturnRate: 10 }] }).rows()[0];
  approx(row.policyInvestmentAssets, 110000);
  approx(row.assets, 1010000);
});

test('月定期投入按實際月份計算，年中起始不誤算整年', () => {
  const row = model({ investments: [{ recurringAmount: 1000, returnRate: 0, startDate: '2026-07-01', endDate: '2027-01-01' }] }).rows()[0];
  approx(row.investmentContribution, 6000);
  approx(row.investmentLiquidation, 6000);
  approx(row.assets, 1000000);
});
test('匯入文字數字的保費仍是數值，起保與結束年齡正確', () => {
  const row = model({ policies: [{ ...policy, premium: '120000', startAge: '24', endAge: '100' }] }).rows()[0];
  assert.equal(typeof row.premium, 'number');
  approx(row.premium, 120000);
  approx(row.assets, 880000);
});
test('貸款在本年度起始日到期時仍會清償剩餘餘額', () => {
  const row = model({ debtItems: [{ ...debt, monthlyPayment: 0, endDate: '2026-01-01' }] }).rows()[0];
  approx(row.debtRepayment, 120000);
  approx(row.assets, 880000);
});
test('極低貸款利率的月付額接近零利率月付額', () => {
  approx(model().run('calculateMonthlyLoanPayment(120000, 0.000000000001, 1)'), 10000);
});
test('完整舊版規劃檔可計算至百歲，每年現金與淨資產符合會計恆等式', async () => {
  const { state } = JSON.parse(await readFile(new URL('../output/林向野_主副業收入表_v10_網站可匯入.json', import.meta.url), 'utf8'));
  const inputs = { ...state.inputs };
  for (const [key, value] of Object.entries(baseInputs)) {
    if (typeof value === 'number' && key in inputs) inputs[key] = Number(inputs[key]);
  }
  const rows = model({ ...state, inputs }).rows();
  assert.equal(rows.length, 101 - inputs.currentAge);
  for (const row of rows) {
    approx(row.liquidAssets, row.openingCash + row.cashInterest + row.income - row.expense - row.premium
      - row.investmentContribution + row.investmentLiquidation, 0.01);
    approx(row.assets, row.liquidAssets + row.investmentAssets + row.heldAssetValue - row.debtValue, 0.01);
    for (const key of ['assets', 'liquidAssets', 'investmentAssets', 'premium', 'debtValue', 'totalGap']) {
      assert.ok(Number.isFinite(row[key]), `${row.age}歲的 ${key} 不是有限值`);
    }
    assert.ok(row.investmentAssets >= 0 && row.debtValue >= 0);
  }
});
