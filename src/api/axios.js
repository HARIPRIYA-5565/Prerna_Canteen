// src/api/axios.js

import axios from "axios";
import CryptoJS from "crypto-js";

// ======================
// ENV VARIABLES
// ======================

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL;

const API_ID =
    import.meta.env.VITE_API_ID;

const API_KEY =
    import.meta.env.VITE_API_KEY;

const API_ENCRYPTION_KEY =
    import.meta.env.VITE_API_ENCRYPTION_KEY;

// ======================
// DEBUG LOGS
// ======================

console.log(
    "API_BASE_URL:",
    API_BASE_URL
);

console.log(
    "API_ID:",
    API_ID
);

console.log(
    "API_KEY:",
    API_KEY
);

// ======================
// API HEADER HELPER
// ======================

export function getApiHeaders() {
    return {
        apiId: API_ID,
        apiKey: API_KEY,
    };
}

// ======================
// AXIOS INSTANCE
// ======================

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
});

// ======================
// DECRYPT FUNCTION
// ======================

export const decryptPayload = (
    responseData
) => {
    if (
        !responseData ||
        typeof responseData !==
        "object" ||
        !responseData.iv ||
        !responseData.data
    ) {
        return responseData;
    }

    try {
        const key =
            CryptoJS.enc.Utf8.parse(
                API_ENCRYPTION_KEY
            );

        const iv =
            CryptoJS.enc.Base64.parse(
                responseData.iv
            );

        const ciphertext =
            CryptoJS.enc.Base64.parse(
                responseData.data
            );

        const cipherParams =
            CryptoJS.lib.CipherParams.create(
                {
                    ciphertext,
                }
            );

        const decrypted =
            CryptoJS.AES.decrypt(
                cipherParams,
                key,
                {
                    iv,
                    mode:
                        CryptoJS.mode.CBC,
                    padding:
                        CryptoJS.pad
                            .Pkcs7,
                }
            );

        const decryptedString =
            decrypted.toString(
                CryptoJS.enc.Utf8
            );

        return JSON.parse(
            decryptedString
        );
    } catch (error) {
        console.error(
            "Decrypt Error:",
            error
        );

        return responseData;
    }
};

// ======================
// REQUEST INTERCEPTOR
// ======================

api.interceptors.request.use(
    (config) => {
        config.headers =
            config.headers || {};

        const apiHdrs =
            getApiHeaders();

        config.headers[
            "X-API-ID"
        ] = apiHdrs.apiId;

        config.headers[
            "X-API-KEY"
        ] = apiHdrs.apiKey;

        console.log(
            "REQUEST URL:",
            `${config.baseURL}${config.url}`
        );

        console.log(
            "REQUEST HEADERS:",
            config.headers
        );

        return config;
    },
    (error) =>
        Promise.reject(error)
);

// ======================
// RESPONSE INTERCEPTOR
// ======================

api.interceptors.response.use(
    (response) => {
        if (response.data) {
            response.data =
                decryptPayload(
                    response.data
                );
        }

        return response;
    },
    (error) => {
        if (
            error.response &&
            error.response.data
        ) {
            error.response.data =
                decryptPayload(
                    error.response.data
                );
        }

        return Promise.reject(error);
    }
);

// ======================
// LOOKUP APIs
// ======================

export const LOOKUP_API = {
    // District List

    districts: () =>
        api.get(
            "/lookups/districts/",
            {
                params: {
                    page_size: 500,
                },
            }
        ),

    // Blocks By Distric

    blocksByDistrict: (
        districtId
    ) =>
        api.get(
            `/lookups/blocks/${districtId}/`,
            {
                params: {
                    district: districtId,
                    page_size: 500,
                },
            }
        ),

    // Panchayats By Block

    panchayatsByBlock: (
        blockId
    ) =>
        api.get(
            `/lookups/panchayats/${blockId}/`,
            {
                params: {
                    block: blockId,
                    page_size: 500,
                },
            }
        ),

    // Villages By Panchayat

    villagesByPanchayat: (
        panchayatId
    ) =>
        api.get(
            `/lookups/villages/${panchayatId}/`,
            {
                params: {
                    panchayat: panchayatId,
                    page_size: 500,
                },
            }
        ),
};

// ======================
// EXPORT
// ======================

export default api;