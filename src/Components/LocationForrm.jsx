import { useEffect, useState } from "react";
import { LOOKUP_API } from "../api/axios";

function LocationForm() {
    const [districts, setDistricts] = useState([]);
    const [blocks, setBlocks] = useState([]);
    const [gps, setGps] = useState([]);

    const [district, setDistrict] = useState("");
    const [block, setBlock] = useState("");

    useEffect(() => {
        fetchDistricts();
    }, []);

    const fetchDistricts = async () => {
        try {
            const res = await LOOKUP_API.districts();

            console.log("DISTRICT RESPONSE");
            console.log(res.data);

            let districtData = [];

            if (Array.isArray(res.data)) {
                districtData = res.data;
            } else if (Array.isArray(res.data?.results)) {
                districtData = res.data.results;
            } else if (Array.isArray(res.data?.data)) {
                districtData = res.data.data;
            }

            setDistricts(districtData);
        } catch (err) {
            console.error("District Fetch Error:", err);
            setDistricts([]);
        }
    };

    const handleDistrict = async (e) => {
        const id = e.target.value;

        setDistrict(id);
        setBlock("");
        setBlocks([]);
        setGps([]);

        if (!id) return;

        try {
            const res = await LOOKUP_API.blocksByDistrict(id);

            console.log("BLOCK RESPONSE");
            console.log(res.data);

            let blockData = [];

            if (Array.isArray(res.data)) {
                blockData = res.data;
            } else if (Array.isArray(res.data?.results)) {
                blockData = res.data.results;
            } else if (Array.isArray(res.data?.data)) {
                blockData = res.data.data;
            }

            setBlocks(blockData);
        } catch (err) {
            console.error("Block Fetch Error:", err);
            setBlocks([]);
        }
    };

    const handleBlock = async (e) => {
        const id = e.target.value;

        setBlock(id);
        setGps([]);

        if (!id) return;

        try {
            const res = await LOOKUP_API.panchayatsByBlock(id);

            console.log("PANCHAYAT RESPONSE");
            console.log(res.data);

            let gpData = [];

            if (Array.isArray(res.data)) {
                gpData = res.data;
            } else if (Array.isArray(res.data?.results)) {
                gpData = res.data.results;
            } else if (Array.isArray(res.data?.data)) {
                gpData = res.data.data;
            }

            setGps(gpData);
        } catch (err) {
            console.error("Panchayat Fetch Error:", err);
            setGps([]);
        }
    };

    const fieldStyle = {
        width: "100%",
        padding: "12px 14px",
        borderRadius: "10px",
        border: "1px solid #d1d5db",
        fontSize: "14px",
        outline: "none",
        background: "#fff",
        boxSizing: "border-box",
        transition: "all 0.2s ease",
        marginTop: "6px",
    };

    const labelStyle = {
        fontSize: "14px",
        fontWeight: "600",
        color: "#374151",
        display: "block",
        marginBottom: "4px",
    };

    return (
        <div
            style={{
                maxWidth: "650px",
                margin: "30px auto",
                background: "#ffffff",
                padding: "24px",
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
        >
            <h2
                style={{
                    marginBottom: "24px",
                    color: "#1f2937",
                    fontSize: "24px",
                    fontWeight: "700",
                }}
            >
                District → Block → Gram Panchayat
            </h2>

            {/* District */}

            <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>District</label>

                <select
                    value={district}
                    onChange={handleDistrict}
                    style={fieldStyle}
                >
                    <option value="">Select District</option>

                    {Array.isArray(districts) &&
                        districts.map((d, index) => (
                            <option
                                key={
                                    d.id ||
                                    d.district_id ||
                                    d.code ||
                                    index
                                }
                                value={
                                    d.id ||
                                    d.district_id ||
                                    d.code
                                }
                            >
                                {d.name ||
                                    d.district_name_en ||
                                    d.label ||
                                    "District"}
                            </option>
                        ))}
                </select>
            </div>

            {/* Block */}

            <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Block</label>

                <select
                    value={block}
                    onChange={handleBlock}
                    disabled={!district}
                    style={{
                        ...fieldStyle,
                        background: !district
                            ? "#f3f4f6"
                            : "#ffffff",
                        cursor: !district
                            ? "not-allowed"
                            : "pointer",
                    }}
                >
                    <option value="">Select Block</option>

                    {Array.isArray(blocks) &&
                        blocks.map((b, index) => (
                            <option
                                key={
                                    b.id ||
                                    b.block_id ||
                                    b.code ||
                                    index
                                }
                                value={
                                    b.id ||
                                    b.block_id ||
                                    b.code
                                }
                            >
                                {b.name ||
                                    b.block_name_en ||
                                    b.label ||
                                    "Block"}
                            </option>
                        ))}
                </select>
            </div>

            {/* Gram Panchayat */}

            <div>
                <label style={labelStyle}>Gram Panchayat</label>

                <select
                    disabled={!block}
                    style={{
                        ...fieldStyle,
                        background: !block
                            ? "#f3f4f6"
                            : "#ffffff",
                        cursor: !block
                            ? "not-allowed"
                            : "pointer",
                    }}
                >
                    <option value="">Select Panchayat</option>

                    {Array.isArray(gps) &&
                        gps.map((gp, index) => (
                            <option
                                key={
                                    gp.id ||
                                    gp.panchayat_id ||
                                    gp.code ||
                                    index
                                }
                                value={
                                    gp.id ||
                                    gp.panchayat_id ||
                                    gp.code
                                }
                            >
                                {gp.name ||
                                    gp.panchayat_name_en ||
                                    gp.label ||
                                    "Panchayat"}
                            </option>
                        ))}
                </select>
            </div>
        </div>
    );
}

export default LocationForm;