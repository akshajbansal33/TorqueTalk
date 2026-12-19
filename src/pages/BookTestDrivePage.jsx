import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { formatIndianPrice } from '../components/CarCard';
import { useCarCatalog } from '../context/CarCatalogContext';
import './BookTestDrivePage.css';

/*
  BookTestDrivePage (/book-test-drive)
  Centered luxury concierge reservation form:
  - Personal details: Salutation, First/Last Name, +91 Phone, Email
  - Experience preferences: State, Preferred Model, Dealership, Date/Time, Consent
*/

const SALUTATIONS = ['Mr.', 'Ms.', 'Mrs.', 'Dr.'];

const INDIAN_STATES = [
  'Maharashtra',
  'Delhi NCR',
  'Karnataka',
  'Telangana',
  'Tamil Nadu',
  'Gujarat'
];

const DEALERSHIP_HUBS = [
  { id: 'mumbai', name: 'Mumbai — BKC Signature Experience Centre' },
  { id: 'delhi', name: 'Delhi NCR — Golf Course Road Flagship Studio' },
  { id: 'bangalore', name: 'Bangalore — Indiranagar Performance Lounge' },
  { id: 'hyderabad', name: 'Hyderabad — Jubilee Hills Showroom' },
  { id: 'chennai', name: 'Chennai — OMR Luxury Hub' },
  { id: 'pune', name: 'Pune — Koregaon Park Experience Studio' }
];

const TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 02:00 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:30 PM'
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

function BookTestDrivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cars } = useCarCatalog();

  const carIdParam = searchParams.get('carId');
  const [userSelectedCarId, setUserSelectedCarId] = useState(null);
  const selectedCarId = userSelectedCarId ?? carIdParam ?? String(cars[0]?.id || '1');

  const selectedCar = useMemo(() => {
    return cars.find((c) => String(c.id) === String(selectedCarId)) || cars[0];
  }, [cars, selectedCarId]);

  const minDate = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  const [formData, setFormData] = useState({
    salutation: 'Mr.',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    stateName: 'Maharashtra',
    dealership: 'mumbai',
    driveDate: '',
    timeSlot: TIME_SLOTS[0],
    marketingOptIn: false,
    acceptedTerms: false
  });

  const [errors, setErrors] = useState({});
  const [bookingConfirmation, setBookingConfirmation] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleModelChange = (e) => {
    const nextId = e.target.value;
    setUserSelectedCarId(nextId);
    setSearchParams({ carId: nextId });
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.firstName.trim() || formData.firstName.trim().length < 2) {
      nextErrors.firstName = 'First name is required.';
    }
    if (!formData.lastName.trim() || formData.lastName.trim().length < 2) {
      nextErrors.lastName = 'Last name is required.';
    }
    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!PHONE_PATTERN.test(formData.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!formData.driveDate) {
      nextErrors.driveDate = 'Please select a preferred date.';
    } else if (formData.driveDate < minDate) {
      nextErrors.driveDate = 'Test drive date must be tomorrow or later.';
    }
    if (!formData.acceptedTerms) {
      nextErrors.acceptedTerms = 'Please accept the Terms, Driving License & Privacy Consent.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const chosenHub = DEALERSHIP_HUBS.find((h) => h.id === formData.dealership) || DEALERSHIP_HUBS[0];
    setBookingConfirmation({
      referenceId: `TT-${Math.floor(100000 + Math.random() * 900000)}`,
      guestName: `${formData.salutation} ${formData.firstName.trim()} ${formData.lastName.trim()}`,
      email: formData.email.trim(),
      phone: `+91 ${formData.phone.trim()}`,
      stateName: formData.stateName,
      dealershipName: chosenHub.name,
      carName: `${selectedCar?.brand || ''} ${selectedCar?.name || ''}`.trim(),
      carPrice: selectedCar ? formatIndianPrice(selectedCar.price) : '',
      driveDate: formData.driveDate,
      timeSlot: formData.timeSlot
    });
  };

  return (
    <div className="btd-page-wrapper">
      <Header />

      <main className="btd-main container">
        <nav className="btd-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/" className="btd-crumb-link">Home</Link>
          <span>/</span>
          <Link to="/new-cars" className="btd-crumb-link">Inventory</Link>
          <span>/</span>
          <span className="btd-crumb-current">Book a Test Drive</span>
        </nav>

        {bookingConfirmation ? (
          <section className="btd-confirmation-card" role="status" aria-label="Booking Confirmation">
            <span className="btd-confirm-badge">Reservation Confirmed</span>
            <h1 className="btd-confirm-title">Your Private Test Drive is Scheduled</h1>
            <p className="btd-confirm-sub">
              Reference ID: <strong>{bookingConfirmation.referenceId}</strong>
            </p>

            <div className="btd-confirm-grid">
              <div>
                <span>Guest</span>
                <strong>{bookingConfirmation.guestName}</strong>
              </div>
              <div>
                <span>Selected Model</span>
                <strong>
                  {bookingConfirmation.carName} ({bookingConfirmation.carPrice})
                </strong>
              </div>
              <div>
                <span>Dealership</span>
                <strong>{bookingConfirmation.dealershipName}</strong>
              </div>
              <div>
                <span>Date &amp; Time</span>
                <strong>
                  {bookingConfirmation.driveDate} · {bookingConfirmation.timeSlot}
                </strong>
              </div>
            </div>

            <div className="btd-confirm-actions">
              <button
                type="button"
                className="btd-btn-primary"
                onClick={() => setBookingConfirmation(null)}
              >
                Book Another Drive
              </button>
              <button
                type="button"
                className="btd-btn-secondary"
                onClick={() => navigate('/new-cars')}
              >
                Browse Inventory
              </button>
            </div>
          </section>
        ) : (
          <section className="btd-concierge-layout" aria-labelledby="btd-heading">
            <div className="btd-form-column">
              <header className="btd-form-header">
                <span className="btd-eyebrow">Private Concierge · Experience Drive</span>
                <h1 id="btd-heading" className="btd-title">
                  BOOK A TEST DRIVE
                </h1>
                <p className="btd-subtitle">
                  Please share your preferences below and a dedicated Torque Talk concierge will
                  arrange a private, tailored driving session at your chosen studio.
                </p>
                {selectedCar && (
                  <div className="btd-selected-pill">
                    <span>Selected Model:</span>
                    <strong>
                      {selectedCar.brand} {selectedCar.name}
                    </strong>
                    <span className="btd-selected-divider">·</span>
                    <span className="btd-selected-price">
                      {formatIndianPrice(selectedCar.price)}
                    </span>
                  </div>
                )}
              </header>

              <form className="btd-form" onSubmit={handleSubmit} noValidate>
                <div className="btd-section-label">01 · Guest Information</div>
                <div className="btd-row-three">
                  <div className="btd-field">
                    <label htmlFor="btd-salutation">Salutation *</label>
                    <select
                      id="btd-salutation"
                      name="salutation"
                      value={formData.salutation}
                      onChange={handleChange}
                    >
                      {SALUTATIONS.map((sal) => (
                        <option key={sal} value={sal}>
                          {sal}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="btd-field">
                    <label htmlFor="btd-firstName">First Name *</label>
                    <input
                      id="btd-firstName"
                      name="firstName"
                      type="text"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                    {errors.firstName && <span className="btd-error">{errors.firstName}</span>}
                  </div>

                  <div className="btd-field">
                    <label htmlFor="btd-lastName">Last Name *</label>
                    <input
                      id="btd-lastName"
                      name="lastName"
                      type="text"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                    {errors.lastName && <span className="btd-error">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="btd-section-label">02 · Vehicle &amp; Studio Preferences</div>
                <div className="btd-row-two">
                  <div className="btd-field">
                    <label htmlFor="btd-phone">Phone Number *</label>
                    <div className="btd-phone-wrap">
                      <span className="btd-phone-prefix">+91</span>
                      <input
                        id="btd-phone"
                        name="phone"
                        type="tel"
                        maxLength={10}
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.phone && <span className="btd-error">{errors.phone}</span>}
                  </div>

                  <div className="btd-field">
                    <label htmlFor="btd-email">Email Address *</label>
                    <input
                      id="btd-email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="btd-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="btd-section-label">02 · Vehicle &amp; Studio Preferences</div>
                <div className="btd-row-two">
                  <div className="btd-field">
                    <label htmlFor="btd-state">State *</label>
                    <select
                      id="btd-state"
                      name="stateName"
                      value={formData.stateName}
                      onChange={handleChange}
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="btd-field">
                    <label htmlFor="btd-dealership">Preferred Dealership *</label>
                    <select
                      id="btd-dealership"
                      name="dealership"
                      value={formData.dealership}
                      onChange={handleChange}
                    >
                      {DEALERSHIP_HUBS.map((hub) => (
                        <option key={hub.id} value={hub.id}>
                          {hub.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="btd-section-label">02 · Vehicle &amp; Studio Preferences</div>
                <div className="btd-row-two">
                  <div className="btd-field">
                    <label htmlFor="btd-model">Preferred Model *</label>
                    <select
                      id="btd-model"
                      name="model"
                      value={selectedCarId}
                      onChange={handleModelChange}
                    >
                      {cars.map((c) => (
                        <option key={c.id} value={String(c.id)}>
                          {c.brand} {c.name} ({formatIndianPrice(c.price)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="btd-field">
                    <label htmlFor="btd-driveDate">Preferred Date *</label>
                    <input
                      id="btd-driveDate"
                      name="driveDate"
                      type="date"
                      min={minDate}
                      value={formData.driveDate}
                      onChange={handleChange}
                    />
                    {errors.driveDate && <span className="btd-error">{errors.driveDate}</span>}
                  </div>
                </div>

                <div className="btd-field">
                  <label htmlFor="btd-timeSlot">Preferred Time Slot</label>
                  <select
                    id="btd-timeSlot"
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleChange}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="btd-consents">
                  <label className="btd-checkbox-label">
                    <input
                      type="checkbox"
                      name="marketingOptIn"
                      checked={formData.marketingOptIn}
                      onChange={handleChange}
                    />
                    <span>I&apos;d like to receive exclusive updates &amp; invitations from Torque Talk</span>
                  </label>

                  <label className="btd-checkbox-label">
                    <input
                      type="checkbox"
                      name="acceptedTerms"
                      checked={formData.acceptedTerms}
                      onChange={handleChange}
                    />
                    <span>
                      I confirm I hold a valid driving license and agree to the Terms &amp; Privacy
                      Notice *
                    </span>
                  </label>
                  {errors.acceptedTerms && (
                    <span className="btd-error">{errors.acceptedTerms}</span>
                  )}
                </div>

                <button type="submit" className="btd-submit-btn">
                  Submit Test Drive Request
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default BookTestDrivePage;
