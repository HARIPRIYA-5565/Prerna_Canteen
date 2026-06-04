import React from "react";

function Step1CanteenDetails({
    formData,
    updateField,
}) {
    return (
        <>
            <style>{`
                .canteen-step {
                    background: #fff;
                    padding: 24px;
                    border-radius: 12px;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
                }

                .canteen-title {
                    margin-bottom: 20px;
                    color: #1f2937;
                    font-size: 24px;
                    font-weight: 600;
                }

                .canteen-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 16px;
                }

                .full-width {
                    grid-column: 1 / -1;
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
                .field-group select,
                .field-group textarea {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    font-size: 14px;
                    outline: none;
                    transition: 0.2s;
                    box-sizing: border-box;
                }

                .field-group input:focus,
                .field-group select:focus,
                .field-group textarea:focus {
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
                }

                .field-group textarea {
                    resize: vertical;
                    min-height: 90px;
                }

                @media (max-width: 768px) {
                    .canteen-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>

            <div className="canteen-step">
                <h2 className="canteen-title">
                    Canteen Details
                </h2>

                <div className="canteen-grid">
                    <div className="field-group">
                        <label>
                            Canteen Name *
                        </label>

                        <input
                            placeholder="Enter canteen name"
                            value={
                                formData.canteen_name ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "canteen_name",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group full-width">
                        <label>
                            Location / Address *
                        </label>

                        <textarea
                            placeholder="Enter complete address"
                            value={
                                formData.address ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "address",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Latitude
                        </label>

                        <input
                            type="number"
                            step="any"
                            placeholder="Latitude"
                            value={
                                formData.latitude ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "latitude",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Longitude
                        </label>

                        <input
                            type="number"
                            step="any"
                            placeholder="Longitude"
                            value={
                                formData.longitude ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "longitude",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Opening Date *
                        </label>

                        <input
                            type="date"
                            value={
                                formData.opening_date ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "opening_date",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Canteen Type *
                        </label>

                        <select
                            value={
                                formData.canteen_type ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "canteen_type",
                                    e.target.value
                                )
                            }
                        >
                            <option value="">
                                Select Type
                            </option>

                            <option value="Block Office">
                                Block Office
                            </option>

                            <option value="District Office">
                                District Office
                            </option>

                            <option value="College">
                                College
                            </option>

                            <option value="Government Hospital">
                                Government Hospital
                            </option>

                            <option value="Any Other">
                                Any Other
                            </option>
                        </select>
                    </div>

                    <div className="field-group">
                        <label>
                            Registration Number
                        </label>

                        <input
                            placeholder="Registration Number"
                            value={
                                formData.registration_number ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "registration_number",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            GST Number
                        </label>

                        <input
                            placeholder="GST Number"
                            value={
                                formData.gst_number ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "gst_number",
                                    e.target.value.toUpperCase()
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Contact Number *
                        </label>

                        <input
                            maxLength={10}
                            placeholder="Contact Number"
                            value={
                                formData.contact_number ||
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "contact_number",
                                    e.target.value.replace(
                                        /\D/g,
                                        ""
                                    )
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Status *
                        </label>

                        <select
                            value={
                                formData.status ||
                                "Active"
                            }
                            onChange={(e) =>
                                updateField(
                                    "status",
                                    e.target.value
                                )
                            }
                        >
                            <option value="Active">
                                Active
                            </option>

                            <option value="Inactive">
                                Inactive
                            </option>
                        </select>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Step1CanteenDetails;