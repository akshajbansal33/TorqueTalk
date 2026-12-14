import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCarCatalog } from '../../context/CarCatalogContext';
import { useGarage } from '../../context/GarageContext';
import { formatIndianPrice } from '../CarCard';
import './AddCarForm.css';

const INITIAL_FORM_STATE = {
  brand: '',
  model: '',
  year: '',
  price: '',
  fuelType: 'Petrol',
  bodyType: 'Sedan',
  transmission: 'Automatic',
  mileage: '',
  horsepower: '',
  acceleration: '',
  topSpeed: '',
  engineDetails: '',
  imageUrl: '',
  description: '',
  features: '',
  stockAvailability: 'In Stock'
};

// Field definitions keep the JSX short and consistent across all 15 single-line inputs
const CAR_FORM_FIELDS = [
  { name: 'brand', label: 'Car Brand *', type: 'text', placeholder: 'e.g. Porsche' },
  { name: 'model', label: 'Car Model *', type: 'text', placeholder: 'e.g. 911 Turbo S' },
  { name: 'year', label: 'Manufacturing Year *', type: 'number', placeholder: 'e.g. 2026' },
  { name: 'price', label: 'Price (INR) *', type: 'number', placeholder: 'e.g. 33500000' },
  {
    name: 'fuelType',
    label: 'Fuel Type *',
    type: 'select',
    options: ['Petrol', 'Electric', 'Hybrid', 'Diesel']
  },
  {
    name: 'bodyType',
    label: 'Body Type *',
    type: 'select',
    options: ['Sedan', 'SUV', 'Coupe', 'Hatchback', 'MUV']
  },
  {
    name: 'transmission',
    label: 'Transmission *',
    type: 'select',
    options: ['Automatic', 'Manual']
  },
  {
    name: 'mileage',
    label: 'Mileage (kmpl / km per charge) *',
    type: 'number',
    step: '0.1',
    placeholder: 'e.g. 9.8'
  },
  { name: 'horsepower', label: 'Horsepower (bhp) *', type: 'number', placeholder: 'e.g. 641' },
  {
    name: 'acceleration',
    label: '0–100 km/h Acceleration *',
    type: 'text',
    placeholder: 'e.g. 2.7 sec'
  },
  { name: 'topSpeed', label: 'Top Speed (km/h) *', type: 'number', placeholder: 'e.g. 330' },
  {
    name: 'stockAvailability',
    label: 'Stock Availability *',
    type: 'select',
    options: ['In Stock', 'Limited Allocation', 'Pre-Order']
  },
  {
    name: 'engineDetails',
    label: 'Engine Details *',
    type: 'text',
    placeholder: 'e.g. 3.7L Twin-Turbo Flat-6',
    fullWidth: true
  },
  {
    name: 'imageUrl',
    label: 'Car Image URL *',
    type: 'url',
    placeholder: 'https://example.com/car-image.jpg',
    fullWidth: true
  },
  {
    name: 'features',
    label: 'Available Features (comma-separated) *',
    type: 'text',
    placeholder: 'e.g. Carbon Ceramic Brakes, Burmester Audio, Rear-Axle Steering',
    fullWidth: true
  }
];

function isPositiveNumber(value) {
  const num = Number(value);
  return Boolean(value) && !Number.isNaN(num) && num > 0;
}

function validateCarForm(values) {
  const errors = {};
  const maxYear = new Date().getFullYear() + 1;
  const yearNum = Number(values.year);

  if (!values.brand.trim()) errors.brand = 'Car Brand is required.';
  if (!values.model.trim()) errors.model = 'Car Model is required.';
  if (!values.year || Number.isNaN(yearNum) || yearNum < 1980 || yearNum > maxYear) {
    errors.year = `Enter a valid Manufacturing Year (1980–${maxYear}).`;
  }
  if (!isPositiveNumber(values.price)) errors.price = 'Enter a valid positive Price in INR.';
  if (!values.fuelType.trim()) errors.fuelType = 'Fuel Type is required.';
  if (!values.bodyType.trim()) errors.bodyType = 'Body Type is required.';
  if (!values.transmission.trim()) errors.transmission = 'Transmission is required.';
  if (!isPositiveNumber(values.mileage)) errors.mileage = 'Enter a valid positive numeric Mileage.';
  if (!isPositiveNumber(values.horsepower)) {
    errors.horsepower = 'Enter a valid positive Horsepower value.';
  }
  if (!values.acceleration.trim()) errors.acceleration = '0–100 km/h Acceleration is required.';
  if (!isPositiveNumber(values.topSpeed)) errors.topSpeed = 'Enter a valid positive Top Speed (km/h).';
  if (!values.engineDetails.trim()) errors.engineDetails = 'Engine Details are required.';

  if (!/^https?:\/\/.+/.test(values.imageUrl.trim())) {
    errors.imageUrl = 'Enter a valid Car Image URL starting with http:// or https://.';
  }
  if (values.description.trim().length < 10) {
    errors.description = 'Car Description must be at least 10 characters.';
  }
  if (!values.features.trim()) errors.features = 'Enter at least one feature (comma-separated).';
  if (!values.stockAvailability.trim()) {
    errors.stockAvailability = 'Stock Availability is required.';
  }

  return errors;
}

function AddCarForm() {
  const { isAdmin } = useAuth();
  const { adminCars, addCar, removeCar } = useCarCatalog();
  const { triggerToast } = useGarage();

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  if (!isAdmin) {
    return (
      <section className="dashboard-panel" aria-label="Add New Car">
        <div className="add-car-restricted" role="alert">
          Administrator privileges are required to add or remove vehicles.
        </div>
      </section>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setSubmitStatus({ type: '', message: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus({ type: '', message: '' });

    const validationErrors = validateCarForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      const msg = 'Please fix the highlighted validation errors before submitting.';
      setErrors(validationErrors);
      setSubmitStatus({ type: 'error', message: msg });
      triggerToast(msg, 'info');
      return;
    }

    const result = addCar(formData);
    if (!result.ok) {
      setSubmitStatus({ type: 'error', message: result.error });
      triggerToast(result.error, 'info');
      return;
    }

    const successMessage = `${result.car.brand} ${result.car.name} added to the Torque Talk catalog!`;
    setSubmitStatus({ type: 'success', message: successMessage });
    triggerToast(successMessage, 'success');
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
  };

  const handleRemoveAdminCar = (car) => {
    const result = removeCar(car.id);
    const msg = result.ok
      ? `Removed ${car.brand} ${car.name} from catalog.`
      : result.error;
    setSubmitStatus({ type: result.ok ? 'success' : 'error', message: msg });
    triggerToast(msg, 'info');
  };

  return (
    <section className="dashboard-panel" aria-label="Add New Car">
      <div className="dashboard-panel-header">
        <div>
          <h2 className="dashboard-panel-title">Add New Car</h2>
          <p className="dashboard-panel-subtitle">
            Publish a new luxury vehicle directly into the live Torque Talk catalog
          </p>
        </div>
      </div>

      {submitStatus.message && (
        <div
          className={`add-car-status ${submitStatus.type === 'error' ? 'is-error' : 'is-success'}`}
          role={submitStatus.type === 'error' ? 'alert' : 'status'}
        >
          {submitStatus.message}
        </div>
      )}

      <form className="add-car-form" onSubmit={handleSubmit} noValidate>
        <div className="add-car-grid">
          {CAR_FORM_FIELDS.map((field) => {
            const fieldId = `car-${field.name}`;
            return (
              <div
                key={field.name}
                className={`add-car-field ${field.fullWidth ? 'add-car-field-full' : ''}`}
              >
                <label htmlFor={fieldId}>{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    id={fieldId}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                  >
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={fieldId}
                    name={field.name}
                    type={field.type}
                    step={field.step}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                )}
                {errors[field.name] && <span className="field-error">{errors[field.name]}</span>}
              </div>
            );
          })}

          <div className="add-car-field add-car-field-full">
            <label htmlFor="car-description">Car Description *</label>
            <textarea
              id="car-description"
              name="description"
              rows={3}
              placeholder="Enter a detailed overview of the vehicle's performance, craftsmanship, and highlights..."
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>
        </div>

        <div className="add-car-actions">
          <button type="button" className="btn-reset-car-form" onClick={handleReset}>
            Reset Form
          </button>
          <button type="submit" className="btn-submit-car-form">
            Add Car to Catalog
          </button>
        </div>
      </form>

      <div className="admin-added-cars-list">
        <h3 className="admin-added-heading">Admin-Added Vehicles ({adminCars.length})</h3>
        {adminCars.length === 0 ? (
          <p className="dashboard-empty-text">No custom vehicles added by admin yet.</p>
        ) : (
          <div className="admin-cars-items">
            {adminCars.map((car) => (
              <div key={car.id} className="admin-car-row">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  className="admin-car-thumb"
                />
                <div className="admin-car-info">
                  <strong>
                    {car.brand} {car.name} ({car.year})
                  </strong>
                  <span>
                    {formatIndianPrice(car.price)} • {car.fuel} • {car.bodyType} •{' '}
                    {car.stockAvailability}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-remove-admin-car"
                  onClick={() => handleRemoveAdminCar(car)}
                  aria-label={`Remove ${car.brand} ${car.name}`}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AddCarForm;
