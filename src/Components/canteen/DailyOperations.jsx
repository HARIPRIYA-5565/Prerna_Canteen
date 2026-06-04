import React from "react";

function Step4DailyOperations({
    formData,
    updateField,
}) {
    const foodCategories = [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Snacks",
        "Tea/Coffee",
    ];

    const handleNumberChange = (
        field,
        value
    ) => {
        updateField(field, value);
    };

    const handleFoodCategory = (
        category
    ) => {
        const existing =
            formData.food_categories || [];

        const updated =
            existing.includes(category)
                ? existing.filter(
                    (item) =>
                        item !== category
                )
                : [
                    ...existing,
                    category,
                ];

        updateField(
            "food_categories",
            updated
        );
    };

    return (
        <>
            <style>{`
                .daily-step {
                    background: #fff;
                    padding: 24px;
                    border-radius: 12px;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
                }

                .daily-title {
                    font-size: 24px;
                    font-weight: 600;
                    color: #1f2937;
                    margin-bottom: 20px;
                }

                .daily-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
                    gap: 18px;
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

                .field-group input {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    font-size: 14px;
                    box-sizing: border-box;
                }

                .field-group input:focus {
                    outline: none;
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
                }

                .food-section {
                    margin-top: 30px;
                }

                .food-grid {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 12px;
                }

                .food-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 14px;
                    border: 1px solid #e5e7eb;
                    border-radius: 8px;
                    background: #f9fafb;
                }

                .summary-box {
                    margin-top: 30px;
                    padding: 20px;
                    border-radius: 12px;
                    background: #f8fafc;
                    border: 1px solid #e5e7eb;
                }

                .summary-box p {
                    margin: 8px 0;
                }
            `}</style>

            <div className="daily-step">
                <h2 className="daily-title">
                    Daily Operations Module
                </h2>

                <div className="daily-grid">
                    <div className="field-group">
                        <label>
                            Meals Prepared
                        </label>

                        <input
                            type="number"
                            value={
                                formData.meals_prepared ??
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "meals_prepared",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Meals Sold
                        </label>

                        <input
                            type="number"
                            value={
                                formData.meals_sold ??
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "meals_sold",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Visitors Count
                        </label>

                        <input
                            type="number"
                            value={
                                formData.visitors_count ??
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "visitors_count",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Daily Sales (₹)
                        </label>

                        <input
                            type="number"
                            value={
                                formData.daily_sales ??
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "daily_sales",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Raw Material Used
                        </label>

                        <input
                            type="text"
                            value={
                                formData.raw_material_used ??
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "raw_material_used",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Remaining Stock
                        </label>

                        <input
                            type="text"
                            value={
                                formData.remaining_stock ??
                                ""
                            }
                            onChange={(e) =>
                                updateField(
                                    "remaining_stock",
                                    e.target.value
                                )
                            }
                        />
                    </div>
                </div>

                <div className="food-section">
                    <h3>
                        Food Categories
                    </h3>

                    <div className="food-grid">
                        {foodCategories.map(
                            (category) => (
                                <label
                                    key={
                                        category
                                    }
                                    className="food-item"
                                >
                                    <input
                                        type="checkbox"
                                        checked={(
                                            formData.food_categories ||
                                            []
                                        ).includes(
                                            category
                                        )}
                                        onChange={() =>
                                            handleFoodCategory(
                                                category
                                            )
                                        }
                                    />

                                    {category}
                                </label>
                            )
                        )}
                    </div>
                </div>

                <div className="summary-box">
                    <h3>
                        Daily Summary
                    </h3>

                    <p>
                        Meals Prepared:
                        {" "}
                        {formData.meals_prepared ||
                            0}
                    </p>

                    <p>
                        Meals Sold:
                        {" "}
                        {formData.meals_sold ||
                            0}
                    </p>

                    <p>
                        Visitors:
                        {" "}
                        {formData.visitors_count ||
                            0}
                    </p>

                    <p>
                        Daily Sales: ₹
                        {formData.daily_sales ||
                            0}
                    </p>

                    <p>
                        Food Categories:
                        {" "}
                        {(
                            formData.food_categories ||
                            []
                        ).join(", ") ||
                            "None Selected"}
                    </p>
                </div>
            </div>
        </>
    );
}

export default Step4DailyOperations;