import { useState } from "react";

function Step2Registration({
    formData,
    updateField,
}) {
    const [errors, setErrors] =
        useState({});

    const validateField = (
        name,
        value
    ) => {
        let error = "";

        switch (name) {
            case "gst_number":
                if (
                    value &&
                    !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{3}$/.test(
                        value.toUpperCase()
                    )
                ) {
                    error =
                        "Invalid GST Number";
                }
                break;

            case "pan_number":
                if (
                    value &&
                    !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(
                        value.toUpperCase()
                    )
                ) {
                    error =
                        "Invalid PAN Number";
                }
                break;

            case "fssai_license":
                if (
                    value &&
                    value.length !== 14
                ) {
                    error =
                        "FSSAI License must be 14 digits";
                }
                break;

            default:
                break;
        }

        setErrors((prev) => ({
            ...prev,
            [name]: error,
        }));
    };

    const handleChange = (
        field,
        value
    ) => {
        updateField(field, value);
        validateField(field, value);
    };

    return (
        <>
            <style>{`
                .registration-step {
                    background: #fff;
                    padding: 24px;
                    border-radius: 12px;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
                }

                .registration-title {
                    margin-bottom: 20px;
                    color: #1f2937;
                    font-size: 24px;
                    font-weight: 600;
                }

                .registration-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
                    gap: 16px;
                }

                .field-group {
                    display: flex;
                    flex-direction: column;
                }

                .field-group label {
                    font-size: 14px;
                    font-weight: 600;
                    margin-bottom: 6px;
                    color: #374151;
                }

                .field-group input,
                .field-group select {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    font-size: 14px;
                    outline: none;
                    transition: all 0.2s;
                    box-sizing: border-box;
                }

                .field-group input:focus,
                .field-group select:focus {
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
                }

                .error-text {
                    color: #dc2626;
                    font-size: 12px;
                    margin-top: 4px;
                }

                .summary-card {
                    margin-top: 25px;
                    padding: 18px;
                    border-radius: 10px;
                    background: #f8fafc;
                    border: 1px solid #e5e7eb;
                }

                .summary-card h4 {
                    margin: 0 0 12px 0;
                    color: #111827;
                }

                .summary-card p {
                    margin: 8px 0;
                    font-size: 14px;
                }

                @media (max-width: 768px) {
                    .registration-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>

            <div className="registration-step">
                <h2 className="registration-title">
                    GST Registration &
                    Compliance Module
                </h2>

                <div className="registration-grid">

                    {/* GST */}

                    <div className="field-group">
                        <label>
                            GST Number *
                        </label>

                        <input
                            type="text"
                            placeholder="Enter GST Number"
                            value={
                                formData.gst_number ||
                                ""
                            }
                            onChange={(e) =>
                                handleChange(
                                    "gst_number",
                                    e.target.value.toUpperCase()
                                )
                            }
                        />

                        {errors.gst_number && (
                            <span className="error-text">
                                {
                                    errors.gst_number
                                }
                            </span>
                        )}
                    </div>

                    {/* FSSAI */}

                    <div className="field-group">
                        <label>
                            FSSAI License Number *
                        </label>

                        <input
                            type="text"
                            maxLength="14"
                            placeholder="Enter FSSAI License"
                            value={
                                formData.fssai_license ||
                                ""
                            }
                            onChange={(e) =>
                                handleChange(
                                    "fssai_license",
                                    e.target.value
                                )
                            }
                        />

                        {errors.fssai_license && (
                            <span className="error-text">
                                {
                                    errors.fssai_license
                                }
                            </span>
                        )}
                    </div>

                    {/* Shop Registration */}

                    <div className="field-group">
                        <label>
                            Shop Registration Number
                        </label>

                        <input
                            type="text"
                            placeholder="Enter Shop Registration Number"
                            value={
                                formData.shop_registration ||
                                ""
                            }
                            onChange={(e) =>
                                handleChange(
                                    "shop_registration",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    {/* PAN */}

                    <div className="field-group">
                        <label>
                            PAN Number *
                        </label>

                        <input
                            type="text"
                            maxLength="10"
                            placeholder="Enter PAN Number"
                            value={
                                formData.pan_number ||
                                ""
                            }
                            onChange={(e) =>
                                handleChange(
                                    "pan_number",
                                    e.target.value.toUpperCase()
                                )
                            }
                        />

                        {errors.pan_number && (
                            <span className="error-text">
                                {
                                    errors.pan_number
                                }
                            </span>
                        )}
                    </div>

                    {/* Bank Verification */}

                    <div className="field-group">
                        <label>
                            Bank Verification
                        </label>

                        <select
                            value={
                                formData.bank_verified ??
                                ""
                            }
                            onChange={(e) =>
                                handleChange(
                                    "bank_verified",
                                    e.target.value
                                )
                            }
                        >
                            <option value="">
                                Select Status
                            </option>

                            <option value="true">
                                Verified
                            </option>

                            <option value="false">
                                Not Verified
                            </option>
                        </select>
                    </div>

                    {/* Udyam */}

                    <div className="field-group">
                        <label>
                            Udyam Registration Number
                        </label>

                        <input
                            type="text"
                            placeholder="Enter Udyam Registration Number"
                            value={
                                formData.udyam_registration ||
                                ""
                            }
                            onChange={(e) =>
                                handleChange(
                                    "udyam_registration",
                                    e.target.value
                                )
                            }
                        />
                    </div>
                </div>

                {/* Summary */}

                <div className="summary-card">
                    <h4>
                        Registration Status Summary
                    </h4>

                    <p>
                        GST :
                        {formData.gst_number
                            ? " ✅ Added"
                            : " ❌ Missing"}
                    </p>

                    <p>
                        FSSAI :
                        {formData.fssai_license
                            ? " ✅ Added"
                            : " ❌ Missing"}
                    </p>

                    <p>
                        PAN :
                        {formData.pan_number
                            ? " ✅ Added"
                            : " ❌ Missing"}
                    </p>

                    <p>
                        Udyam :
                        {formData.udyam_registration
                            ? " ✅ Added"
                            : " ❌ Missing"}
                    </p>
                </div>
            </div>
        </>
    );
}

export default Step2Registration;