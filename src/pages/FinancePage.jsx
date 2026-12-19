import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCarCatalog } from '../context/CarCatalogContext';
import { formatIndianPrice } from '../components/CarCard';
import { handleCarImageError } from '../utils/carMedia';
import {
  FormField,
  TextInput,
  CustomSelect,
  RangeSliderInput,
  ToggleSwitch
} from '../components/common';
import { useUserPreferencesStore } from '../store/userPreferencesStore';
import { calculateFinanceMetrics } from '../utils/finance';
import './FinancePage.css';

/*
  FinancePage Component (Syllabus Modules 1, 2, 3)
  - Luxury Vehicle Finance & EMI Calculator built with Torque Talk reusable inputs
  - SVG Donut breakdown, expandable amortization schedule, & inline pre-approval checker
  - Persists saved plans directly to Zustand store (useUserPreferencesStore)
*/
function FinancePage() {
  const [searchParams] = useSearchParams();
  const preselectedCarId = searchParams.get('carId');
  const { cars } = useCarCatalog();

  const saveCalculation = useUserPreferencesStore((s) => s.saveCalculation);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');
  const saveTimerRef = useRef(null);

  const [selectedCarId, setSelectedCarId] = useState(() => {
    if (preselectedCarId && cars.some((c) => String(c.id) === String(preselectedCarId))) {
      return String(preselectedCarId);
    }
    return String(cars[0]?.id || '1');
  });

  const activeCar = useMemo(() => {
    return cars.find((c) => String(c.id) === String(selectedCarId)) || cars[0];
  }, [cars, selectedCarId]);

  const [downPaymentPercent, setDownPaymentPercent] = useState(25);
  const [tenureYears, setTenureYears] = useState(5);
  const [interestRate, setInterestRate] = useState(8.5);
  const [includeInsuranceInLoan, setIncludeInsuranceInLoan] = useState(false);
  const [showAmortization, setShowAmortization] = useState(false);

  const [preApprovalData, setPreApprovalData] = useState({
    applicantName: '',
    monthlyIncome: '',
    existingEmis: '0',
    employmentType: 'business',
    creditScore: '750+'
  });
  const [preApprovalError, setPreApprovalError] = useState('');
  const [preApprovalResult, setPreApprovalResult] = useState(null);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const financeMetrics = useMemo(() => {
    return calculateFinanceMetrics({
      basePrice: Number(activeCar?.price || 10000000),
      downPaymentPercent,
      tenureYears,
      interestRate,
      includeInsuranceInLoan
    });
  }, [activeCar, downPaymentPercent, tenureYears, interestRate, includeInsuranceInLoan]);

  const carSelectOptions = useMemo(() => {
    return cars.map((c) => ({
      value: String(c.id),
      label: `${c.brand} ${c.name} (${formatIndianPrice(c.price)})`
    }));
  }, [cars]);

  const handleSaveToStore = () => {
    if (!activeCar) return;
    saveCalculation({
      carId: activeCar.id,
      carName: `${activeCar.brand} ${activeCar.name}`,
      carPrice: activeCar.price,
      carImage: activeCar.image,
      downPayment: financeMetrics.downPaymentAmount,
      loanAmount: financeMetrics.principalLoanAmount,
      monthlyEmi: financeMetrics.monthlyEmi,
      tenureYears,
      interestRate
    });

    setSaveSuccessMsg('Calculation saved to your personal portfolio!');
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = setTimeout(() => setSaveSuccessMsg(''), 3200);
  };

  const handlePreApprovalSubmit = (e) => {
    e.preventDefault();
    setPreApprovalError('');
    setPreApprovalResult(null);

    const income = Number(preApprovalData.monthlyIncome);
    const existingEmis = Math.max(0, Number(preApprovalData.existingEmis) || 0);

    if (!preApprovalData.applicantName.trim() || !Number.isFinite(income) || income <= 0) {
      setPreApprovalError('Please enter your full legal name and a valid monthly net income.');
      return;
    }

    const totalObligations = financeMetrics.monthlyEmi + existingEmis;
    const debtRatio = (totalObligations / income) * 100;
    const isApproved = debtRatio <= 45;

    setPreApprovalResult({
      isApproved,
      debtRatio: Math.round(debtRatio),
      applicantName: preApprovalData.applicantName.trim(),
      maxEligibleEmi: Math.max(0, Math.round(income * 0.45 - existingEmis)),
      recommendedBank: income > 1500000 ? 'HDFC Infinia Private Wealth' : 'ICICI Bank Luxury Desk'
    });
  };

  return (
    <div className="finance-page-wrapper">
      <Header />

      <main className="finance-main-container">
        {/* Top Breadcrumbs */}
        <nav className="finance-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/new-cars" className="breadcrumb-link">Inventory</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Auto Finance &amp; EMI Calculator</span>
        </nav>

        {/* Executive Hero Header */}
        <header className="finance-hero-section">
          <div className="finance-hero-copy">
            <div className="finance-badge">
              <span className="finance-badge-dot" aria-hidden="true" />
              <span>TORQUE PRIVATE CLIENT WEALTH &amp; FINANCING</span>
            </div>
            <h1 className="finance-page-title">Supercar Finance &amp; EMI Calculator</h1>
            <p className="finance-page-desc">
              Model tailored financing structures with live interest simulations, year-by-year
              amortization visibility, and private wealth eligibility checks.
            </p>
          </div>

          <div className="finance-hero-stats" aria-label="Key financing benchmarks">
            <div className="fin-stat-tile">
              <span>Interest Range</span>
              <strong>7.0% – 14.0%</strong>
            </div>
            <div className="fin-stat-tile">
              <span>Max Tenure</span>
              <strong>7 Years</strong>
            </div>
            <div className="fin-stat-tile">
              <span>Decision Desk</span>
              <strong>Instant</strong>
            </div>
          </div>
        </header>

        {/* 2-Column Calculator Workspace */}
        <section className="finance-calculator-grid" aria-label="EMI Calculator Workspace">
          {/* LEFT: Interactive Parameters */}
          <div className="finance-controls-panel">
            <div className="panel-head-row">
              <span className="panel-eyebrow">01 · Configuration</span>
              <h2 className="panel-title">Financing Parameters</h2>
            </div>

            <FormField
              label="Selected Luxury Vehicle"
              helperText="Choose any model from the curated Torque Talk fleet"
              required
            >
              <CustomSelect
                name="carSelector"
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                options={carSelectOptions}
              />
            </FormField>

            {activeCar && (
              <div className="active-car-banner">
                <img
                  src={activeCar.image}
                  alt={activeCar.name}
                  className="active-car-thumb"
                  onError={handleCarImageError}
                />
                <div className="active-car-meta">
                  <span className="brand">{activeCar.brand}</span>
                  <strong>{activeCar.name}</strong>
                  <span className="specs">
                    {activeCar.fuel} · {activeCar.transmission}
                  </span>
                </div>
                <div className="active-car-price">
                  <span>Ex-Showroom</span>
                  <strong>{formatIndianPrice(activeCar.price)}</strong>
                </div>
              </div>
            )}

            <div className="finance-sliders-stack">
              <RangeSliderInput
                label="Down Payment Contribution"
                name="downPayment"
                min={15}
                max={80}
                step={5}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                formatValue={(val) => `${val}% (${formatIndianPrice(financeMetrics.downPaymentAmount)})`}
              />

              <RangeSliderInput
                label="Loan Tenure Period"
                name="tenure"
                min={1}
                max={7}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                formatValue={(val) => `${val} ${val === 1 ? 'Year' : 'Years'} (${val * 12} Months)`}
              />

              <RangeSliderInput
                label="Annual Interest Rate (Fixed OEM Rate)"
                name="interestRate"
                min={7.0}
                max={14.0}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                formatValue={(val) => `${val.toFixed(2)}% p.a.`}
              />
            </div>

            <div className="finance-toggle-wrap">
              <ToggleSwitch
                name="insuranceToggle"
                checked={includeInsuranceInLoan}
                onChange={(e) => setIncludeInsuranceInLoan(e.target.checked)}
                label="Capitalize 3-Year Zero-Dep Comprehensive Insurance in Loan"
                description={`Adds ~3% (${formatIndianPrice((activeCar?.price || 0) * 0.03)}) directly into financed principal.`}
              />
            </div>

            <div className="calculator-action-buttons">
              <button
                type="button"
                className="btn-save-calculation"
                onClick={handleSaveToStore}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" />
                  <polyline points="7 3 7 8 15 8" />
                </svg>
                <span>Save to Personal Portfolio</span>
              </button>

              {activeCar && (
                <Link
                  to={`/book-test-drive?carId=${activeCar.id}`}
                  className="btn-finance-secondary"
                >
                  Schedule Drive →
                </Link>
              )}
            </div>

            {saveSuccessMsg && (
              <div className="save-success-pill" role="status">
                ✓ {saveSuccessMsg}
              </div>
            )}
          </div>

          {/* RIGHT: Live EMI Summary & Donut Chart */}
          <div className="finance-results-panel">
            <div className="emi-highlight-card">
              <span className="emi-eyebrow">Estimated Monthly Installment (EMI)</span>
              <div className="emi-headline-amount">
                ₹ {financeMetrics.monthlyEmi.toLocaleString('en-IN')}
                <span className="per-month">/ Month</span>
              </div>
              <p className="emi-subtext">
                Calculated on ₹ {financeMetrics.principalLoanAmount.toLocaleString('en-IN')} financed
                across {financeMetrics.tenureMonths} monthly installments.
              </p>
            </div>

            {/* Compact 2x2 Summary KPI Strip */}
            <div className="finance-kpi-grid">
              <div className="finance-kpi-box">
                <span>Down Payment</span>
                <strong>{formatIndianPrice(financeMetrics.downPaymentAmount)}</strong>
              </div>
              <div className="finance-kpi-box">
                <span>Principal Loan</span>
                <strong>{formatIndianPrice(financeMetrics.principalLoanAmount)}</strong>
              </div>
              <div className="finance-kpi-box">
                <span>Total Interest</span>
                <strong className="kpi-accent-amber">
                  {formatIndianPrice(financeMetrics.totalInterestPayable)}
                </strong>
              </div>
              <div className="finance-kpi-box">
                <span>Total Repayment</span>
                <strong className="kpi-accent-azure">
                  {formatIndianPrice(financeMetrics.totalRepayment)}
                </strong>
              </div>
            </div>

            {/* SVG Donut Chart */}
            <div className="donut-chart-container">
              <h3 className="chart-title">Payment Breakdown</h3>

              <div className="donut-flex-layout">
                <div className="svg-donut-wrap">
                  <svg width="152" height="152" viewBox="0 0 36 36" className="donut-svg" aria-hidden="true">
                    <path
                      className="donut-bg-ring"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="donut-principal-ring"
                      strokeDasharray={`${financeMetrics.principalPercent}, 100`}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="donut-interest-ring"
                      strokeDasharray={`${financeMetrics.interestPercent}, 100`}
                      strokeDashoffset={`-${financeMetrics.principalPercent}`}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="donut-center-text">
                    <span className="pct-num">{financeMetrics.principalPercent}%</span>
                    <span className="pct-label">Principal</span>
                  </div>
                </div>

                <div className="donut-legend-list">
                  <div className="legend-item">
                    <span className="legend-color-dot principal-dot" aria-hidden="true" />
                    <div>
                      <span className="legend-label">
                        Principal Financed ({financeMetrics.principalPercent}%)
                      </span>
                      <strong className="legend-value">
                        {formatIndianPrice(financeMetrics.principalLoanAmount)}
                      </strong>
                    </div>
                  </div>

                  <div className="legend-item">
                    <span className="legend-color-dot interest-dot" aria-hidden="true" />
                    <div>
                      <span className="legend-label">
                        Total Interest Payable ({financeMetrics.interestPercent}%)
                      </span>
                      <strong className="legend-value">
                        {formatIndianPrice(financeMetrics.totalInterestPayable)}
                      </strong>
                    </div>
                  </div>

                  <div className="legend-item">
                    <span className="legend-color-dot total-dot" aria-hidden="true" />
                    <div>
                      <span className="legend-label">
                        Total Repayment Over {tenureYears} {tenureYears === 1 ? 'Yr' : 'Yrs'}
                      </span>
                      <strong className="legend-value">
                        {formatIndianPrice(financeMetrics.totalRepayment)}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn-toggle-amortization"
              aria-expanded={showAmortization}
              onClick={() => setShowAmortization((prev) => !prev)}
            >
              <span>
                {showAmortization
                  ? 'Hide Amortization Schedule'
                  : 'View Full Amortization Schedule'}
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className={showAmortization ? 'chevron-rotated' : ''}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showAmortization && (
              <div className="amortization-table-wrap">
                <table className="amortization-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Principal Paid</th>
                      <th>Interest Paid</th>
                      <th>Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {financeMetrics.amortizationSchedule.map((row) => (
                      <tr key={row.year}>
                        <td>Year {row.year}</td>
                        <td>{formatIndianPrice(row.principalPaid)}</td>
                        <td className="text-amber">{formatIndianPrice(row.interestPaid)}</td>
                        <td>{formatIndianPrice(row.remainingBalance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 2: INSTANT PRE-APPROVAL ELIGIBILITY */}
        <section className="pre-approval-section" aria-labelledby="pre-approval-heading">
          <div className="section-header-wrap">
            <span className="section-pill">02 · EXCLUSIVE LUXURY TIER</span>
            <h2 id="pre-approval-heading">Instant Loan Eligibility Check</h2>
            <p>
              Receive a confidential debt-to-income assessment for {activeCar?.brand || 'luxury'}{' '}
              financing without impacting your credit bureau score.
            </p>
          </div>

          {preApprovalError && (
            <div className="finance-inline-error" role="alert">
              {preApprovalError}
            </div>
          )}

          <form className="pre-approval-form" onSubmit={handlePreApprovalSubmit} noValidate>
            <div className="form-fields-grid">
              <FormField label="Applicant Full Legal Name" required>
                <TextInput
                  name="applicantName"
                  placeholder="e.g., Rajeshwar Rao"
                  value={preApprovalData.applicantName}
                  onChange={(e) => {
                    setPreApprovalData({ ...preApprovalData, applicantName: e.target.value });
                    if (preApprovalError) setPreApprovalError('');
                  }}
                />
              </FormField>

              <FormField label="Monthly Net In-Hand Income (₹)" required>
                <TextInput
                  type="number"
                  name="monthlyIncome"
                  prefixText="₹"
                  placeholder="e.g., 2500000"
                  value={preApprovalData.monthlyIncome}
                  onChange={(e) => {
                    setPreApprovalData({ ...preApprovalData, monthlyIncome: e.target.value });
                    if (preApprovalError) setPreApprovalError('');
                  }}
                />
              </FormField>

              <FormField label="Current Monthly EMI Commitments (₹)">
                <TextInput
                  type="number"
                  name="existingEmis"
                  prefixText="₹"
                  placeholder="0"
                  value={preApprovalData.existingEmis}
                  onChange={(e) =>
                    setPreApprovalData({ ...preApprovalData, existingEmis: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Employment Classification">
                <CustomSelect
                  name="employmentType"
                  value={preApprovalData.employmentType}
                  onChange={(e) =>
                    setPreApprovalData({ ...preApprovalData, employmentType: e.target.value })
                  }
                  options={[
                    { value: 'business', label: 'Business Owner / Industrialist' },
                    { value: 'corporate', label: 'C-Suite / Corporate Executive' },
                    { value: 'professional', label: 'High-Net-Worth Professional' }
                  ]}
                />
              </FormField>
            </div>

            <button type="submit" className="btn-check-eligibility">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Assess VIP Eligibility Instantly</span>
            </button>
          </form>

          {preApprovalResult && (
            <div
              className={`eligibility-result-card ${preApprovalResult.isApproved ? 'is-approved' : 'is-review'}`}
              role="status"
            >
              <div className="result-icon-wrap" aria-hidden="true">
                {preApprovalResult.isApproved ? '✓' : '!'}
              </div>
              <div className="result-text">
                <h3>
                  {preApprovalResult.isApproved
                    ? `Pre-Approval Approved for ${preApprovalResult.applicantName}`
                    : `Conditional Review Required for ${preApprovalResult.applicantName}`}
                </h3>
                <p>
                  {preApprovalResult.isApproved
                    ? `At a ${preApprovalResult.debtRatio}% debt-to-income ratio, you qualify for priority underwriting via ${preApprovalResult.recommendedBank}. Remaining eligible monthly EMI: ₹ ${preApprovalResult.maxEligibleEmi.toLocaleString('en-IN')}.`
                    : `Your estimated debt-to-income ratio is ${preApprovalResult.debtRatio}%. Increasing the down payment or extending tenure can bring this under 45% for instant approval.`}
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default FinancePage;
