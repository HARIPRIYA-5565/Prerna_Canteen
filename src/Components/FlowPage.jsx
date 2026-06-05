import React, { useState } from "react";


const locationData = {
    Agra: {
        clf: "Agra CLF",
        blocks: {
            Acchnera: {
                shgs: {
                    "SHG 1": [
                        "Member 1",
                        "Member 2",
                        "Member 3",
                        "Member 4",
                        "Member 5",
                        "Member 6",
                        "Member 7",
                        "Member 8",
                        "Member 9",
                        "Member 10",
                        "Member 11",
                        "Member 12",
                    ],
                    "SHG 2": ["Member 13", "Member 14", "Member 15"],
                    "SHG 3": ["Member 16", "Member 17"],
                    "SHG 4": ["Member 18", "Member 19"],
                },
            },
            Akoola: {
                shgs: {
                    "SHG A": ["Member A1", "Member A2"],
                },
            },
            Bah: {
                shgs: {
                    "SHG B": ["Member B1", "Member B2"],
                },
            },
            Jagner: {
                shgs: {
                    "SHG J": ["Member J1", "Member J2"],
                },
            },
        },
    },

    Aligarh: {
        clf: "Aligarh CLF",
        blocks: {},
    },

    AmbedkarNagar: {
        clf: "Ambedkar Nagar CLF",
        blocks: {},
    },
};

export default function CanteenForm() {
    const [district, setDistrict] = useState("");
    const [block, setBlock] = useState("");
    const [shg, setShg] = useState("");

    const [availableMembers, setAvailableMembers] = useState([]);
    const [selectedMember, setSelectedMember] = useState("");
    const [selectedMembers, setSelectedMembers] = useState([]);

    const [canteenType, setCanteenType] = useState("");
    const [otherCanteenType, setOtherCanteenType] = useState("");

    const [foodType, setFoodType] = useState("");
    const [otherFoodType, setOtherFoodType] = useState("");

    const [aopName, setAopName] = useState("");
    const [aopMembers, setAopMembers] = useState("");
    const [accountNo, setAccountNo] = useState("");
    const [ifsc, setIfsc] = useState("");
    const [branch, setBranch] = useState("");
    const [bankName, setBankName] = useState("");

    const [investment, setInvestment] = useState("");
    const [monthlySale, setMonthlySale] = useState("");
    const [rent, setRent] = useState("");
    const [salary, setSalary] = useState("");
    const [electricity, setElectricity] = useState("");
    const [miscellaneous, setMiscellaneous] = useState("");
    const [otherExpense, setOtherExpense] = useState("");

    const [packedFood, setPackedFood] = useState("");
    const [packedProducts, setPackedProducts] = useState([]);

    const [training, setTraining] = useState("");
    const [trainingSource, setTrainingSource] = useState("");
    const [trainingAmount, setTrainingAmount] = useState("");

    const clf = district ? locationData[district]?.clf : "";

    const totalExpense =
        Number(rent || 0) +
        Number(salary || 0) +
        Number(electricity || 0) +
        Number(miscellaneous || 0) +
        Number(otherExpense || 0);

    const totalIncome = Number(monthlySale || 0);

    const profitLoss = totalIncome - totalExpense;

    const handleDistrictChange = (value) => {
        setDistrict(value);
        setBlock("");
        setShg("");
        setAvailableMembers([]);
        setSelectedMembers([]);
    };

    const handleBlockChange = (value) => {
        setBlock(value);
        setShg("");
        setAvailableMembers([]);
        setSelectedMembers([]);
    };

    const handleShgChange = (value) => {
        setShg(value);

        const members =
            locationData[district]?.blocks?.[block]?.shgs?.[value] || [];

        setAvailableMembers(members);
        setSelectedMembers([]);
    };

    const addMember = (member) => {
        if (!member) return;

        if (!selectedMembers.includes(member)) {
            setSelectedMembers([...selectedMembers, member]);
        }

        setSelectedMember("");
    };

    const removeMember = (member) => {
        setSelectedMembers(
            selectedMembers.filter((m) => m !== member)
        );
    };

    const toggleProduct = (product) => {
        if (packedProducts.includes(product)) {
            setPackedProducts(
                packedProducts.filter((item) => item !== product)
            );
        } else {
            setPackedProducts([...packedProducts, product]);
        }
    };

    const submitForm = () => {
        const payload = {
            district,
            block,
            shg,
            clf,
            selectedMembers,
            canteenType,
            otherCanteenType,
            foodType,
            otherFoodType,
            aopName,
            aopMembers,
            accountNo,
            ifsc,
            branch,
            bankName,
            investment,
            monthlySale,
            rent,
            salary,
            electricity,
            miscellaneous,
            otherExpense,
            totalIncome,
            totalExpense,
            profitLoss,
            packedProducts,
            training,
            trainingSource,
            trainingAmount,
        };

        console.log(payload);
        alert("Form Submitted");
    };

    return (
        <div className="container">
            <h1>Canteen Survey Form</h1>

            {/* Location */}

            <div className="section">
                <h2>Location Details</h2>

                <div className="grid">
                    <div>
                        <label>District</label>

                        <select
                            value={district}
                            onChange={(e) =>
                                handleDistrictChange(e.target.value)
                            }
                        >
                            <option value="">Select District</option>

                            {Object.keys(locationData).map((item) => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Block</label>

                        <select
                            value={block}
                            onChange={(e) =>
                                handleBlockChange(e.target.value)
                            }
                        >
                            <option value="">Select Block</option>

                            {district &&
                                Object.keys(
                                    locationData[district].blocks
                                ).map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                        </select>
                    </div>

                    <div>
                        <label>SHG</label>

                        <select
                            value={shg}
                            onChange={(e) =>
                                handleShgChange(e.target.value)
                            }
                        >
                            <option value="">Select SHG</option>

                            {district &&
                                block &&
                                Object.keys(
                                    locationData[district]?.blocks?.[
                                        block
                                    ]?.shgs || {}
                                ).map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                        </select>
                    </div>

                    <div>
                        <label>CLF</label>
                        <input value={clf} readOnly />
                    </div>
                </div>

                {availableMembers.length > 0 && (
                    <>
                        <div className="memberSection">
                            <label>SHG Members</label>

                            <select
                                value={selectedMember}
                                onChange={(e) => {
                                    setSelectedMember(e.target.value);
                                    addMember(e.target.value);
                                }}
                            >
                                <option value="">
                                    Select Member
                                </option>

                                {availableMembers.map((member) => (
                                    <option
                                        key={member}
                                        value={member}
                                    >
                                        {member}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="chips">
                            {selectedMembers.map((member) => (
                                <div
                                    className="chip"
                                    key={member}
                                >
                                    {member}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeMember(member)
                                        }
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Canteen */}

            <div className="section">
                <h2>Canteen Details</h2>

                <label>Type Of Canteen</label>

                <select
                    value={canteenType}
                    onChange={(e) =>
                        setCanteenType(e.target.value)
                    }
                >
                    <option value="">Select</option>
                    <option>Prerna Canteen</option>
                    <option>Model PC</option>
                    <option>Prerna Cafe</option>
                    <option>Sarvodaya Vidyalaya</option>
                    <option>Janjatiya</option>
                    <option>Others</option>
                </select>

                {canteenType === "Others" && (
                    <input
                        placeholder="Enter Other Type"
                        value={otherCanteenType}
                        onChange={(e) =>
                            setOtherCanteenType(e.target.value)
                        }
                    />
                )}

                {/* Type Of Food - For ALL Canteens */}

                <div className="fieldGroup">
                    <label>Type Of Food</label>

                    <select
                        value={foodType}
                        onChange={(e) => setFoodType(e.target.value)}
                    >
                        <option value="">Select Food Type</option>
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Dinner</option>
                        <option>Tea & Snacks</option>
                        <option>Fast Food</option>
                        <option>Beverages</option>
                        <option>Others</option>
                    </select>

                    {foodType === "Others" && (
                        <input
                            placeholder="Enter Food Type"
                            value={otherFoodType}
                            onChange={(e) =>
                                setOtherFoodType(e.target.value)
                            }
                        />
                    )}
                </div>

                {canteenType === "Model PC" && (
                    <>
                        <div className="section">
                            <h3>Model PC Details</h3>

                            {/* <label>Type Of Food</label>

                            <select
                                value={foodType}
                                onChange={(e) =>
                                    setFoodType(e.target.value)
                                }
                            >
                                <option value="">Select</option>
                                <option>Snack</option>
                                <option>Tea</option>
                                <option>Food</option>
                                <option>Others</option>
                            </select>

                            {foodType === "Others" && (
                                <input
                                    placeholder="Enter Food Type"
                                    value={otherFoodType}
                                    onChange={(e) =>
                                        setOtherFoodType(
                                            e.target.value
                                        )
                                    }
                                />
                            )} */}

                            <div className="grid">
                                <input
                                    placeholder="Name Of AOP"
                                    value={aopName}
                                    onChange={(e) =>
                                        setAopName(e.target.value)
                                    }
                                />

                                <input
                                    placeholder="No Of Members In AOP"
                                    value={aopMembers}
                                    onChange={(e) =>
                                        setAopMembers(
                                            e.target.value
                                        )
                                    }
                                />

                                <input
                                    placeholder="A/C Number"
                                    value={accountNo}
                                    onChange={(e) =>
                                        setAccountNo(
                                            e.target.value
                                        )
                                    }
                                />

                                <input
                                    placeholder="IFSC"
                                    value={ifsc}
                                    onChange={(e) =>
                                        setIfsc(e.target.value)
                                    }
                                />

                                <input
                                    placeholder="Branch"
                                    value={branch}
                                    onChange={(e) =>
                                        setBranch(e.target.value)
                                    }
                                />

                                <input
                                    placeholder="Bank Name"
                                    value={bankName}
                                    onChange={(e) =>
                                        setBankName(
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Financial */}

            <div className="section">
                <h2>Financial Details</h2>

                <div className="grid">
                    <input
                        placeholder="Total Investment"
                        value={investment}
                        onChange={(e) =>
                            setInvestment(e.target.value)
                        }
                    />

                    <input
                        placeholder="Monthly Sale"
                        value={monthlySale}
                        onChange={(e) =>
                            setMonthlySale(e.target.value)
                        }
                    />

                    <input
                        placeholder="Rent"
                        value={rent}
                        onChange={(e) =>
                            setRent(e.target.value)
                        }
                    />

                    <input
                        placeholder="Salary"
                        value={salary}
                        onChange={(e) =>
                            setSalary(e.target.value)
                        }
                    />

                    <input
                        placeholder="Electricity"
                        value={electricity}
                        onChange={(e) =>
                            setElectricity(
                                e.target.value
                            )
                        }
                    />

                    <input
                        placeholder="Miscellaneous"
                        value={miscellaneous}
                        onChange={(e) =>
                            setMiscellaneous(
                                e.target.value
                            )
                        }
                    />

                    <input
                        placeholder="Other Expense"
                        value={otherExpense}
                        onChange={(e) =>
                            setOtherExpense(
                                e.target.value
                            )
                        }
                    />

                    <input
                        value={totalIncome}
                        readOnly
                        placeholder="Total Income"
                    />

                    <input
                        value={profitLoss}
                        readOnly
                        placeholder="Profit/Loss"
                    />
                </div>

                <div className="uploadBox">
                    <label>FSSAI License</label>
                    <input type="file" />
                </div>
            </div>

            {/* Packed Food */}

            <div className="section">
                <h2>
                    Are any other packaged food products manufactured by SHGs also being sold at the canteen?
                </h2>

                <select
                    value={packedFood}
                    onChange={(e) =>
                        setPackedFood(e.target.value)
                    }
                >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                </select>

                {packedFood === "Yes" && (
                    <div className="productGrid">
                        {[
                            "Spices",
                            "Edible Oil",
                            "Chips",
                            "Papad",
                            "Pickle",
                            "Sweets",
                            "Biscuits",
                            "Namkeen",
                            "Others"
                        ].map((item) => (
                            <label key={item}>
                                <input
                                    type="checkbox"
                                    checked={packedProducts.includes(
                                        item
                                    )}
                                    onChange={() =>
                                        toggleProduct(item)
                                    }
                                />
                                {item}
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Training */}

            <div className="section">
                <h2>
                    Have you received any training related to operating or managing the canteen?
                </h2>

                <select
                    value={training}
                    onChange={(e) =>
                        setTraining(e.target.value)
                    }
                >
                    <option value="">Select</option>
                    <option>Yes</option>
                    <option>No</option>
                </select>

                {training === "Yes" && (
                    <div className="grid">
                        <input
                            placeholder="Training Source"
                            value={trainingSource}
                            onChange={(e) =>
                                setTrainingSource(
                                    e.target.value
                                )
                            }
                        />

                        <input
                            placeholder="Training Amount"
                            value={trainingAmount}
                            onChange={(e) =>
                                setTrainingAmount(
                                    e.target.value
                                )
                            }
                        />
                    </div>
                )}
            </div>

            <button
                className="submitBtn"
                onClick={submitForm}
            >
                Submit
            </button>
            <style>{`.container {
  max-width: 1400px;
  margin: 30px auto;
  padding: 30px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  font-family: Inter, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
  color: #1e293b;
}

.section {
  margin-bottom: 28px;
  padding: 24px;
  border-radius: 16px;
  background: #fafafa;
  border: 1px solid #e5e7eb;
}

.section h2,
.section h3 {
  margin-bottom: 20px;
  color: #1e293b;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 22px;
 
}

.fieldGroup {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 20px;
}

label {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

input,
select,
textarea {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  background: white;
  font-size: 14px;
  transition: all 0.25s ease;
  box-sizing: border-box;
  margin-top: 15px;
}

input:hover,
select:hover {
  border-color: #2563eb;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37,99,235,.15);
}

input[readonly] {
  background: #f3f4f6;
  cursor: not-allowed;
}

.memberSection {
  margin-top: 25px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 15px;
}

.chip {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #2563eb;
  color: white;
  border-radius: 50px;
  padding: 8px 14px;
}

.chip button {
  border: none;
  background: transparent;
  color: white;
  cursor: pointer;
  font-size: 18px;
}

.productGrid {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(180px,1fr));
  gap: 15px;
}

.productGrid label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: white;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
}

.productGrid input[type="checkbox"] {
  width: auto;
  height: auto;
}

.uploadBox {
  margin-top: 25px;
}

.uploadBox input[type="file"] {
  padding: 12px;
  height: auto;
}

.submitBtn {
  width: 100%;
  height: 54px;
  border: none;
  border-radius: 12px;
  background: #16a34a;
  color: white;
  font-size: 16px;
  font-weight: 600;
  margin-top: 30px;
  cursor: pointer;
  transition: .25s;
}

.submitBtn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(22,163,74,.25);
}

.submitBtn:active {
  transform: scale(.98);
}`}</style>
        </div>
    );
}