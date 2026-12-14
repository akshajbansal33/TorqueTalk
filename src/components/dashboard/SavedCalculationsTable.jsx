import React from 'react';
import { useUserPreferencesStore } from '../../store/userPreferencesStore';
import { formatIndianPrice } from '../CarCard';
import './SavedCalculationsTable.css';

function SavedCalculationsTable() {
  const savedCalculations = useUserPreferencesStore((s) => s.savedCalculations);
  const deleteCalculation = useUserPreferencesStore((s) => s.deleteCalculation);

  return (
    <section className="dashboard-panel" aria-label="Saved EMI Calculations">
      <div className="dashboard-panel-header">
        <div>
          <h2 className="dashboard-panel-title">Saved EMI Calculations</h2>
          <p className="dashboard-panel-subtitle">
            Manage saved customer financing plans from the EMI Calculator
          </p>
        </div>
        <span className="dashboard-count-pill">{savedCalculations.length} Plans</span>
      </div>

      {savedCalculations.length === 0 ? (
        <div className="dashboard-empty-box">
          <p>No EMI calculations have been saved yet.</p>
        </div>
      ) : (
        <div className="saved-calc-table-wrap">
          <table className="saved-calc-table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Loan Principal</th>
                <th>Tenure</th>
                <th>Rate</th>
                <th>Monthly EMI</th>
                <th>Saved On</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {savedCalculations.map((calc) => (
                <tr key={calc.id}>
                  <td className="calc-car-name">{calc.carName}</td>
                  <td>{formatIndianPrice(calc.loanAmount)}</td>
                  <td>{calc.tenureYears} yrs</td>
                  <td>{calc.interestRate}%</td>
                  <td className="calc-emi-val">
                    ₹ {Number(calc.monthlyEmi || 0).toLocaleString('en-IN')}
                  </td>
                  <td>{calc.savedAt || '—'}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-delete-calc"
                      onClick={() => deleteCalculation(calc.id)}
                      aria-label={`Delete calculation for ${calc.carName}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default SavedCalculationsTable;
