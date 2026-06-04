import { useEffect, useState } from "react";

function Step3FundManagement({
    formData,
    updateField,
}) {
    const [transactions, setTransactions] =
        useState(
            formData.transaction_history || [
                {
                    date: "",
                    amount: "",
                    remarks: "",
                },
            ]
        );

    // Auto Calculate Remaining Balance
    useEffect(() => {
        const released =
            Number(
                formData.released_amount
            ) || 0;

        const utilized =
            Number(
                formData.utilized_amount
            ) || 0;

        updateField(
            "remaining_balance",
            released - utilized
        );
    }, [
        formData.released_amount,
        formData.utilized_amount,
    ]);

    const handleNumberChange = (
        field,
        value
    ) => {
        if (
            value === "" ||
            /^\d*\.?\d*$/.test(value)
        ) {
            updateField(
                field,
                value
            );
        }
    };

    const addTransaction = () => {
        const updated = [
            ...transactions,
            {
                date: "",
                amount: "",
                remarks: "",
            },
        ];

        setTransactions(updated);

        updateField(
            "transaction_history",
            updated
        );
    };

    const removeTransaction = (
        index
    ) => {
        const updated =
            transactions.filter(
                (_, i) =>
                    i !== index
            );

        setTransactions(updated);

        updateField(
            "transaction_history",
            updated
        );
    };

    const updateTransaction = (
        index,
        field,
        value
    ) => {
        const updated = [
            ...transactions,
        ];

        updated[index][field] =
            value;

        setTransactions(updated);

        updateField(
            "transaction_history",
            updated
        );
    };

    return (
        <>
            <style>{`
                .fund-step {
                    background: #fff;
                    padding: 24px;
                    border-radius: 12px;
                    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
                }

                .fund-title {
                    font-size: 24px;
                    font-weight: 600;
                    color: #1f2937;
                    margin-bottom: 20px;
                }

                .section-title {
                    font-size: 18px;
                    font-weight: 600;
                    color: #374151;
                    margin-bottom: 16px;
                }

                .fund-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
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

                .field-group input {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    font-size: 14px;
                    outline: none;
                    box-sizing: border-box;
                    transition: 0.2s;
                }

                .field-group input:focus {
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
                }

                .divider {
                    margin: 30px 0;
                    border: none;
                    border-top: 1px solid #e5e7eb;
                }

                .transaction-card {
                    border: 1px solid #e5e7eb;
                    padding: 16px;
                    border-radius: 10px;
                    margin-bottom: 15px;
                    background: #fafafa;
                }

                .transaction-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr 2fr auto;
                    gap: 12px;
                    align-items: center;
                }

                .transaction-grid input {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    box-sizing: border-box;
                }

                .btn {
                    border: none;
                    padding: 10px 16px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                }

                .btn-add {
                    background: #2563eb;
                    color: white;
                }

                .btn-delete {
                    background: #dc2626;
                    color: white;
                }

                .summary-box {
                    background: #f8fafc;
                    border: 1px solid #e5e7eb;
                    border-radius: 12px;
                    padding: 20px;
                }

                .summary-box h4 {
                    margin-bottom: 12px;
                    color: #1f2937;
                }

                .summary-box p {
                    margin: 8px 0;
                    color: #4b5563;
                }

                @media (max-width: 768px) {
                    .transaction-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>

            <div className="fund-step">
                <h2 className="fund-title">
                    Fund Management Module
                </h2>

                {/* FUND SOURCES */}

                <h3 className="section-title">
                    Fund Sources
                </h3>

                <div className="fund-grid">
                    <div className="field-group">
                        <label>
                            Government Fund
                        </label>

                        <input
                            type="text"
                            value={
                                formData.government_fund ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "government_fund",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            SHG Contribution
                        </label>

                        <input
                            type="text"
                            value={
                                formData.shg_contribution ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "shg_contribution",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Bank Loan
                        </label>

                        <input
                            type="text"
                            value={
                                formData.bank_loan ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "bank_loan",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Subsidy
                        </label>

                        <input
                            type="text"
                            value={
                                formData.subsidy ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "subsidy",
                                    e.target.value
                                )
                            }
                        />
                    </div>
                </div>

                <hr className="divider" />

                {/* FUND TRACKING */}

                <h3 className="section-title">
                    Fund Tracking
                </h3>

                <div className="fund-grid">
                    <div className="field-group">
                        <label>
                            Sanctioned Amount
                        </label>

                        <input
                            type="text"
                            value={
                                formData.sanctioned_amount ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "sanctioned_amount",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Released Amount
                        </label>

                        <input
                            type="text"
                            value={
                                formData.released_amount ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "released_amount",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Utilized Amount
                        </label>

                        <input
                            type="text"
                            value={
                                formData.utilized_amount ||
                                ""
                            }
                            onChange={(e) =>
                                handleNumberChange(
                                    "utilized_amount",
                                    e.target.value
                                )
                            }
                        />
                    </div>

                    <div className="field-group">
                        <label>
                            Remaining Balance
                        </label>

                        <input
                            type="text"
                            value={
                                formData.remaining_balance ||
                                0
                            }
                            readOnly
                        />
                    </div>
                </div>

                <hr className="divider" />

                {/* TRANSACTION HISTORY */}

                <h3 className="section-title">
                    Date-wise Transaction
                    History
                </h3>

                {transactions.map(
                    (
                        transaction,
                        index
                    ) => (
                        <div
                            key={index}
                            className="transaction-card"
                        >
                            <div className="transaction-grid">
                                <input
                                    type="date"
                                    value={
                                        transaction.date
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        updateTransaction(
                                            index,
                                            "date",
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Amount"
                                    value={
                                        transaction.amount
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        updateTransaction(
                                            index,
                                            "amount",
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                />

                                <input
                                    type="text"
                                    placeholder="Remarks"
                                    value={
                                        transaction.remarks
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        updateTransaction(
                                            index,
                                            "remarks",
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                />

                                <button
                                    type="button"
                                    className="btn btn-delete"
                                    onClick={() =>
                                        removeTransaction(
                                            index
                                        )
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    )
                )}

                <button
                    type="button"
                    className="btn btn-add"
                    onClick={
                        addTransaction
                    }
                >
                    + Add Transaction
                </button>

                <hr className="divider" />

                {/* SUMMARY */}

                <div className="summary-box">
                    <h4>
                        Fund Summary
                    </h4>

                    <p>
                        Government Fund:
                        ₹
                        {formData.government_fund ||
                            0}
                    </p>

                    <p>
                        SHG Contribution:
                        ₹
                        {formData.shg_contribution ||
                            0}
                    </p>

                    <p>
                        Bank Loan: ₹
                        {formData.bank_loan ||
                            0}
                    </p>

                    <p>
                        Subsidy: ₹
                        {formData.subsidy ||
                            0}
                    </p>

                    <p>
                        Remaining Balance:
                        ₹
                        {formData.remaining_balance ||
                            0}
                    </p>
                </div>
            </div>
        </>
    );
}

export default Step3FundManagement;