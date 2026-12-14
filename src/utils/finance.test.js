import { describe, it, expect } from 'vitest';
import { calculateFinanceMetrics, generateAmortizationSchedule } from './finance';

describe('finance utility', () => {
  it('calculates EMI accurately for a standard loan', () => {
    const result = calculateFinanceMetrics({
      basePrice: 10000000, // 1 Cr
      downPaymentPercent: 20, // 20L down payment -> 80L principal
      tenureYears: 5, // 60 months
      interestRate: 9.0,
      includeInsuranceInLoan: false
    });

    expect(result.finalAssetPrice).toBe(10000000);
    expect(result.downPaymentAmount).toBe(2000000);
    expect(result.principalLoanAmount).toBe(8000000);
    expect(result.tenureMonths).toBe(60);
    // Expected EMI for 80L at 9% p.a. for 60 months is ~166067
    expect(result.monthlyEmi).toBe(166067);
    expect(result.totalRepayment).toBe(result.monthlyEmi * 60);
    expect(result.totalInterestPayable).toBe(result.totalRepayment - 8000000);
    expect(result.principalPercent + result.interestPercent).toBe(100);
  });

  it('handles 0% interest edge case cleanly', () => {
    const result = calculateFinanceMetrics({
      basePrice: 12000000,
      downPaymentPercent: 50, // 60L principal
      tenureYears: 5, // 60 months
      interestRate: 0,
      includeInsuranceInLoan: false
    });

    expect(result.principalLoanAmount).toBe(6000000);
    expect(result.monthlyEmi).toBe(100000);
    expect(result.totalInterestPayable).toBe(0);
    expect(result.totalRepayment).toBe(6000000);
    expect(result.interestPercent).toBe(0);
    expect(result.principalPercent).toBe(100);
  });

  it('includes 3% insurance when includeInsuranceInLoan is true', () => {
    const result = calculateFinanceMetrics({
      basePrice: 10000000,
      downPaymentPercent: 25,
      tenureYears: 5,
      interestRate: 8.5,
      includeInsuranceInLoan: true
    });

    expect(result.finalAssetPrice).toBe(10300000);
    expect(result.downPaymentAmount).toBe(2575000);
    expect(result.principalLoanAmount).toBe(7725000);
  });

  it('produces amortization schedule totals matching principal and zero ending balance', () => {
    const result = calculateFinanceMetrics({
      basePrice: 10000000,
      downPaymentPercent: 20,
      tenureYears: 4,
      interestRate: 8.5,
      includeInsuranceInLoan: false
    });

    expect(result.amortizationSchedule).toHaveLength(4);
    expect(result.amortizationSchedule[0].year).toBe(1);
    expect(result.amortizationSchedule[3].year).toBe(4);

    const totalPrincipalPaid = result.amortizationSchedule.reduce(
      (sum, row) => sum + row.principalPaid,
      0
    );
    const totalInterestPaid = result.amortizationSchedule.reduce(
      (sum, row) => sum + row.interestPaid,
      0
    );

    // Due to monthly rounding of EMI, total principal paid is within a few rupees of principalLoanAmount
    expect(Math.abs(totalPrincipalPaid - result.principalLoanAmount)).toBeLessThan(100);
    expect(Math.abs(totalInterestPaid - result.totalInterestPayable)).toBeLessThan(100);
    expect(result.amortizationSchedule[3].remainingBalance).toBeLessThan(100);
  });

  it('generateAmortizationSchedule handles 0 principal gracefully', () => {
    const schedule = generateAmortizationSchedule(0, 0.007, 0, 2);
    expect(schedule).toHaveLength(2);
    expect(schedule[0]).toEqual({
      year: 1,
      principalPaid: 0,
      interestPaid: 0,
      remainingBalance: 0
    });
  });
});
