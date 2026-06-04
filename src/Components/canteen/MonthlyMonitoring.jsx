import React from "react";

function MonthlyMonitoring({
    formData,
    updateField,
    errors = {},
}) {
    const handleChange = (e) => {
        const { name, value } = e.target;

        updateField(name, value);
    };

    return (
        <>
            <style>{`
                .monthly-container {
                    background: #fff;
                    padding: 25px;
                    border-radius: 12px;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
                }

                .monthly-title {
                    margin-bottom: 20px;
                    color: #1f2937;
                    font-size: 24px;
                    font-weight: 600;
                }

                .monthly-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
                    gap: 18px;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                }

                .form-group label {
                    font-size: 14px;
                    font-weight: 600;
                    margin-bottom: 6px;
                }

                .form-group input,
                .form-group textarea {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    font-size: 14px;
                    box-sizing: border-box;
                }

                .form-group textarea {
                    resize: vertical;
                }

                .full-width {
                    grid-column: 1 / -1;
                }

                .summary-card {
                    margin-top: 25px;
                    padding: 20px;
                    background: #f8fafc;
                    border-radius: 12px;
                    border: 1px solid #e5e7eb;
                }

                .summary-card p {
                    margin: 8px 0;
                }

                .error {
                    color: red;
                    font-size: 12px;
                    margin-top: 4px;
                }
            `}</style>

            <div className="monthly-container">
                <h2 className="monthly-title">
                    Monthly Monitoring Module
                </h2>

                <div className="monthly-grid">

                    <div className="form-group">
                        <label>Total Revenue (₹)</label>

                        <input
                            type="number"
                            name="total_revenue"
                            value={
                                formData.total_revenue || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Total Expenses (₹)</label>

                        <input
                            type="number"
                            name="total_expenses"
                            value={
                                formData.total_expenses || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Net Profit (₹)</label>

                        <input
                            type="number"
                            value={
                                Number(
                                    formData.total_revenue || 0
                                ) -
                                Number(
                                    formData.total_expenses || 0
                                )
                            }
                            readOnly
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            Number of Customers
                        </label>

                        <input
                            type="number"
                            name="customers"
                            value={
                                formData.customers || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            Beneficiary Income (₹)
                        </label>

                        <input
                            type="number"
                            name="beneficiary_income"
                            value={
                                formData.beneficiary_income || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            Fund Utilization (₹)
                        </label>

                        <input
                            type="number"
                            name="fund_utilization"
                            value={
                                formData.fund_utilization || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            Food Consumption (Kg)
                        </label>

                        <input
                            type="number"
                            name="food_consumption"
                            value={
                                formData.food_consumption || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            Monitoring Month
                        </label>

                        <input
                            type="month"
                            name="monitoring_month"
                            value={
                                formData.monitoring_month || ""
                            }
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>
                            Remarks / Observations
                        </label>

                        <textarea
                            rows="4"
                            name="remarks"
                            value={
                                formData.remarks || ""
                            }
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="summary-card">
                    <h3>Monthly Summary</h3>

                    <p>
                        Total Revenue: ₹
                        {Number(
                            formData.total_revenue || 0
                        ).toLocaleString()}
                    </p>

                    <p>
                        Total Expenses: ₹
                        {Number(
                            formData.total_expenses || 0
                        ).toLocaleString()}
                    </p>

                    <p>
                        Net Profit: ₹
                        {(
                            Number(
                                formData.total_revenue || 0
                            ) -
                            Number(
                                formData.total_expenses || 0
                            )
                        ).toLocaleString()}
                    </p>

                    <p>
                        Customers:
                        {" "}
                        {Number(
                            formData.customers || 0
                        ).toLocaleString()}
                    </p>
                </div>
            </div>
        </>
    );
}

export default MonthlyMonitoring;