/**
 * Pure financial calculation helpers for the EMI & Loan Calculator.
 */

// Builds a year-by-year breakdown of principal paid, interest paid, and remaining balance.
export function generateAmortizationSchedule(principal, monthlyRate, monthlyEmi, tenureYears) {
  const schedule = [];
  let balance = Math.max(0, principal);

  for (let year = 1; year <= tenureYears; year++) {
    let yearlyInterest = 0;
    let yearlyPrincipal = 0;

    for (let month = 1; month <= 12; month++) {
      const interest = balance * monthlyRate;
      const principalPart = monthlyEmi - interest;

      yearlyInterest += interest;
      yearlyPrincipal += principalPart;
      balance = Math.max(0, balance - principalPart);
    }

    schedule.push({
      year,
      principalPaid: Math.round(yearlyPrincipal),
      interestPaid: Math.round(yearlyInterest),
      remainingBalance: Math.round(balance)
    });
  }

  return schedule;
}

// Calculates monthly EMI, total interest, repayment totals, and amortization schedule.
export function calculateFinanceMetrics({
  basePrice = 10000000,
  downPaymentPercent = 25,
  tenureYears = 5,
  interestRate = 8.5,
  includeInsuranceInLoan = false
} = {}) {
  const carPrice = Number(basePrice) || 10000000;
  const insuranceAddon = includeInsuranceInLoan ? Math.round(carPrice * 0.03) : 0;
  const finalAssetPrice = carPrice + insuranceAddon;

  const downPaymentAmount = Math.round(finalAssetPrice * (downPaymentPercent / 100));
  const principalLoanAmount = Math.max(0, finalAssetPrice - downPaymentAmount);

  const tenureMonths = Math.max(1, tenureYears * 12);
  const monthlyRate = Math.max(0, interestRate) / (12 * 100);

  let monthlyEmi = 0;
  if (principalLoanAmount > 0) {
    if (monthlyRate > 0) {
      const factor = Math.pow(1 + monthlyRate, tenureMonths);
      monthlyEmi = Math.round((principalLoanAmount * monthlyRate * factor) / (factor - 1));
    } else {
      monthlyEmi = Math.round(principalLoanAmount / tenureMonths);
    }
  }

  const totalRepayment = monthlyEmi * tenureMonths;
  const totalInterestPayable = Math.max(0, totalRepayment - principalLoanAmount);
  const interestPercent = Math.round((totalInterestPayable / (totalRepayment || 1)) * 100);
  const principalPercent = 100 - interestPercent;

  const amortizationSchedule = generateAmortizationSchedule(
    principalLoanAmount,
    monthlyRate,
    monthlyEmi,
    tenureYears
  );

  return {
    finalAssetPrice,
    downPaymentAmount,
    principalLoanAmount,
    tenureMonths,
    monthlyEmi,
    totalInterestPayable,
    totalRepayment,
    interestPercent,
    principalPercent,
    amortizationSchedule
  };
}
