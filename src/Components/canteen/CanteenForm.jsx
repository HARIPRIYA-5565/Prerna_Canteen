import { useState } from "react";

import Step1CanteenDetails from "./CanteenDetails";
import Step2Registration from "./Registration";
import Step3FundManagement from "./FundManagement";
import Step4DailyOperations from "./DailyOperations";
import Step5MonthlyMonitoring from "./MonthlyMonitoring";
import "./CanteenTabs.css";

const steps = [
    "Canteen Details",
    "Registrations",
    "Fund Management",
    "Daily Operations",
    "Monthly Monitoring",
];

function CanteenForm() {
    const [currentStep, setCurrentStep] =
        useState(0);

    const [formData, setFormData] =
        useState({
            // STEP 1
            canteen_name: "",
            address: "",
            latitude: "",
            longitude: "",
            opening_date: "",
            canteen_type: "",
            registration_number: "",
            gst_number: "",
            contact_number: "",
            status: "Active",

            // STEP 2
            fssai_license: "",
            shop_registration: "",
            pan_number: "",
            bank_verified: false,
            udyam_registration: "",

            // STEP 3
            government_fund: "",
            shg_contribution: "",
            bank_loan: "",
            subsidy: "",
            sanctioned_amount: "",
            released_amount: "",
            utilized_amount: "",
            remaining_balance: "",

            // STEP 4
            meals_prepared: "",
            meals_sold: "",
            visitors_count: "",
            daily_sales: "",
            raw_material_used: "",
            remaining_stock: "",
            food_category: "",

            // STEP 5
            total_revenue: "",
            total_expenses: "",
            net_profit: "",
            customers: "",
            beneficiary_income: "",
            fund_utilization: "",
            food_consumption: "",
        });

    const updateField = (
        field,
        value
    ) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const validateStep = () => {
        switch (currentStep) {
            case 0: {
                const requiredFields = [
                    "canteen_name",
                    "address",
                    "contact_number",
                    "opening_date",
                    "canteen_type",
                ];

                return requiredFields.every(
                    (field) =>
                        formData[field] &&
                        String(
                            formData[field]
                        ).trim() !== ""
                );
            }

            case 1: {
                const requiredFields = [
                    "gst_number",
                    "fssai_license",
                ];

                return requiredFields.every(
                    (field) =>
                        formData[field] &&
                        String(
                            formData[field]
                        ).trim() !== ""
                );
            }

            case 2: {
                const requiredFields = [
                    "sanctioned_amount",
                    "released_amount",
                ];

                return requiredFields.every(
                    (field) =>
                        formData[field] !== ""
                );
            }

            case 3: {
                const requiredFields = [
                    "meals_prepared",
                    "daily_sales",
                ];

                return requiredFields.every(
                    (field) =>
                        formData[field] !== ""
                );
            }

            case 4: {
                const requiredFields = [
                    "total_revenue",
                    "total_expenses",
                ];

                return requiredFields.every(
                    (field) =>
                        formData[field] !== ""
                );
            }

            default:
                return true;
        }
    };

    const nextStep = () => {
        console.log(
            "Current Step:",
            currentStep
        );
        console.log(
            "Form Data:",
            formData
        );

        if (!validateStep()) {
            alert(
                "Please fill all required fields."
            );
            return;
        }

        setCurrentStep((prev) => prev + 1);
    };

    const prevStep = () => {
        setCurrentStep((prev) => prev - 1);
    };

    const handleSubmit = () => {
        console.log(
            "Final Form Data:",
            formData
        );

        alert(
            "Form submitted successfully!"
        );

        // API Call Here
        // await API.submit(formData)
    };

    return (
        <><style>{`
            .container {
                max-width: 1400px;
                margin: 30px auto;
                padding: 24px;
                background: #ffffff;
                border-radius: 16px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.08);
            }

            .tabs {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
                margin-bottom: 30px;
                padding-bottom: 15px;
                border-bottom: 1px solid #e5e7eb;
            }

            .tabs button {
                border: none;
                outline: none;
                cursor: pointer;
                padding: 12px 20px;
                border-radius: 10px;
                background: #f3f4f6;
                color: #374151;
                font-size: 14px;
                font-weight: 600;
                transition: all 0.25s ease;
            }

            .tabs button:hover {
                background: #dbeafe;
                color: #1d4ed8;
                transform: translateY(-2px);
            }

            .tabs button.active {
                background: #2563eb;
                color: #fff;
                box-shadow: 0 4px 12px rgba(37,99,235,0.35);
            }

            .navigation-buttons {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
            }

            .nav-btn {
                border: none;
                cursor: pointer;
                padding: 12px 24px;
                border-radius: 10px;
                font-size: 14px;
                font-weight: 600;
                transition: all 0.25s ease;
            }

            .prev-btn {
                background: #6b7280;
                color: white;
            }

            .prev-btn:hover {
                background: #4b5563;
            }

            .next-btn {
                background: #2563eb;
                color: white;
            }

            .next-btn:hover {
                background: #1d4ed8;
            }

            .submit-btn {
                background: #16a34a;
                color: white;
            }

            .submit-btn:hover {
                background: #15803d;
            }

            @media (max-width: 768px) {
                .container {
                    padding: 15px;
                }

                .tabs {
                    flex-direction: column;
                }

                .tabs button {
                    width: 100%;
                }

                .navigation-buttons {
                    flex-direction: column;
                    gap: 12px;
                }

                .nav-btn {
                    width: 100%;
                }
            }
        `}</style><div className="container">
                {/* Tabs */}
                <div className="tabs">
                    {steps.map(
                        (step, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentStep(
                                    index
                                )}
                                className={currentStep ===
                                    index
                                    ? "active"
                                    : ""}
                            >
                                {step}
                            </button>
                        )
                    )}
                </div>

                {/* Step Components */}
                {currentStep === 0 && (
                    <Step1CanteenDetails
                        formData={formData}
                        updateField={updateField} />
                )}

                {currentStep === 1 && (
                    <Step2Registration
                        formData={formData}
                        updateField={updateField} />
                )}

                {currentStep === 2 && (
                    <Step3FundManagement
                        formData={formData}
                        updateField={updateField} />
                )}

                {currentStep === 3 && (
                    <Step4DailyOperations
                        formData={formData}
                        updateField={updateField} />
                )}

                {currentStep === 4 && (
                    <Step5MonthlyMonitoring
                        formData={formData}
                        updateField={updateField} />
                )}

                {/* Navigation Buttons */}
                {/* <div
        style={{
            display: "flex",
            justifyContent:
                "space-between",
            marginTop: "24px",
        }}
    >
        {currentStep > 0 ? (
            <button
                type="button"
                onClick={prevStep}
            >
                Previous
            </button>
        ) : (
            <div />
        )}

        {currentStep <
            steps.length - 1 ? (
            <button
                type="button"
                onClick={nextStep}
            >
                Next
            </button>
        ) : (
            <button
                type="button"
                onClick={handleSubmit}
            >
                Submit
            </button>
        )}
    </div> */}
                <div className="navigation-buttons">
                    {currentStep > 0 ? (
                        <button
                            type="button"
                            onClick={prevStep}
                            className="nav-btn prev-btn"
                        >
                            ← Previous
                        </button>
                    ) : (
                        <div />
                    )}

                    {currentStep < steps.length - 1 ? (
                        <button
                            type="button"
                            onClick={nextStep}
                            className="nav-btn next-btn"
                        >
                            Next →
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="nav-btn submit-btn"
                        >
                            ✓ Submit
                        </button>
                    )}
                </div>
            </div></>
    );
}

export default CanteenForm;