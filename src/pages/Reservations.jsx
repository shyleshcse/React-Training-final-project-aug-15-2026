import {
    useId,
    useRef,
    useState
} from "react";

import { useNavigate } from "react-router-dom";

function Reservations() {

    const navigate = useNavigate();

    const nameId = useId();
    const emailId = useId();
    const phoneId = useId();
    const dateId = useId();
    const timeId = useId();
    const guestsId = useId();
    const requestId = useId();

    const nameRef = useRef(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        request: ""
    });

    const [errors, setErrors] = useState({});

    const [success, setSuccess] = useState(false);


    function handleChange(event) {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });

    }


    function validateForm() {
        const newErrors = {};

        // 1. Name validation (Minimum 3 characters)
        if (!formData.name.trim()) {
            newErrors.name = "Name is required.";
        } else if (formData.name.trim().length < 3) {
            newErrors.name = "Name must be at least 3 characters.";
        }

        // 2. Email validation (Standard format check)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = "Please enter a valid email address (e.g. name@domain.com).";
        }

        // 3. Phone validation (Exactly 10 digits)
        
        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required.";
        } else if (!/^\d{10}$/.test(formData.phone.trim())) {
            newErrors.phone = "Phone number must be exactly 10 digits.";
        }

        // Date validation
        if (!formData.date) {
            newErrors.date = "Please select a date.";
        }

        // Time validation
        if (!formData.time) {
            newErrors.time = "Please select a time.";
        }

        // Guests validation
        if (!formData.guests) {
            newErrors.guests = "Please select number of guests.";
        }

        return newErrors;
    }


    function handleSubmit(event) {

        event.preventDefault();

        const validationErrors =
            validateForm();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {

            nameRef.current.focus();

            return;
        }

        setSuccess(true);

    }


    if (success) {

        return (
            <main className="status-page">

                <div className="success-icon">
                    ✓
                </div>

                <h1>
                    Reservation Confirmed!
                </h1>

                <p>
                    Thank you, {formData.name}.
                    Your table has been reserved.
                </p>

                <button
                    className="primary-button"
                    onClick={() => navigate("/")}
                >
                    Go to Home
                </button>

            </main>
        );

    }


    return (
        <main className="page">

            <section className="page-header">

                <span className="page-label">
                    RESERVATIONS
                </span>

                <h1>
                    Reserve Your Table
                </h1>

                <p>
                    Choose your preferred date and time
                    for a memorable dining experience.
                </p>

            </section>


            <form
                className="reservation-form"
                onSubmit={handleSubmit}
            >

                <div className="form-grid">


                    <div className="form-group">

                        <label htmlFor={nameId}>
                            Full Name
                        </label>

                        <input
                            ref={nameRef}
                            id={nameId}
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                        />

                        {errors.name && (
                            <span className="form-error">
                                {errors.name}
                            </span>
                        )}

                    </div>


                    <div className="form-group">

                        <label htmlFor={emailId}>
                            Email Address
                        </label>

                        <input
                            id={emailId}
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />

                        {errors.email && (
                            <span className="form-error">
                                {errors.email}
                            </span>
                        )}

                    </div>


                    <div className="form-group">

                        <label htmlFor={phoneId}>
                            Phone Number
                        </label>

                        <input
                            id={phoneId}
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                        />

                        {errors.phone && (
                            <span className="form-error">
                                {errors.phone}
                            </span>
                        )}

                    </div>


                    <div className="form-group">

                        <label htmlFor={guestsId}>
                            Number of Guests
                        </label>

                        <select
                            id={guestsId}
                            name="guests"
                            value={formData.guests}
                            onChange={handleChange}
                        >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5 Guests</option>
                            <option value="6">6 Guests</option>
                        </select>

                        {errors.guests && (
                            <span className="form-error">
                                {errors.guests}
                            </span>
                        )}

                    </div>


                    <div className="form-group">

                        <label htmlFor={dateId}>
                            Date
                        </label>

                        <input
                            id={dateId}
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                        />

                        {errors.date && (
                            <span className="form-error">
                                {errors.date}
                            </span>
                        )}

                    </div>


                    <div className="form-group">

                        <label htmlFor={timeId}>
                            Time
                        </label>

                        <input
                            id={timeId}
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                        />

                        {errors.time && (
                            <span className="form-error">
                                {errors.time}
                            </span>
                        )}

                    </div>


                    <div className="form-group full-width">

                        <label htmlFor={requestId}>
                            Special Request
                        </label>

                        <textarea
                            id={requestId}
                            name="request"
                            value={formData.request}
                            onChange={handleChange}
                            placeholder="Any special requests?"
                            rows="4"
                        />

                    </div>

                </div>


                <button
                    type="submit"
                    className="primary-button form-submit"
                >
                    Confirm Reservation
                </button>

            </form>

        </main>
    );
}

export default Reservations;