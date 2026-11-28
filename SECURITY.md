# 🛡️ Security Policy — Krishi Sadhan

[![Security: Responsible Disclosure](https://img.shields.io/badge/Security-Responsible%20Disclosure-green?style=for-the-badge&logo=shield)](./SECURITY.md)
[![Secrets: Protected](https://img.shields.io/badge/Secrets-Environment%20Variables-blue?style=for-the-badge)](./.env.example)
[![Maintainer: Kishan Sah](https://img.shields.io/badge/Maintainer-Kishan%20Sah-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/kishan-sah-b97a73315/)

> **Protecting farmer data, equipment listings, and platform trust is our highest priority.**  
> This guide explains how security works in **Krishi Sadhan** and how anyone can safely report a vulnerability.

---

## 📋 Supported Versions

Only the latest production branch receives active security patches and updates:

| Version / Branch | Status | Security Updates |
| :--- | :--- | :--- |
| **`main` (v1.0.x)** | ✅ Active | Supported with security patches |
| Older / Unreleased | ❌ Unsupported | Not maintained — please upgrade |

---

## 🔒 How We Protect Krishi Sadhan & Farmer Data

We follow simple, strong security principles so that farmers, equipment owners, and contributors stay safe:

| Pillar | What It Means in Simple Terms |
| :--- | :--- |
| **🔑 Zero Hardcoded Secrets** | All API keys (Firebase, Chat Engine, EmailJS) live strictly in environment variables (`.env`), never inside source code. |
| **🪪 Secure Authentication** | Sessions use short-lived JWT access tokens and refresh-token interceptors (`src/api/config.js`) with automatic expiry handling. |
| **🛡️ Input & Form Validation** | User inputs (OTP, phone numbers, booking dates, dispute forms) are validated before processing (`src/utils/validation.js`). |
| **🌐 Safe Transport (HTTPS)** | All API calls, Firestore database syncs, and real-time chat messages travel over encrypted HTTPS / TLS connections. |
| **🚫 Least Privilege** | Users can only edit their own profiles, equipment listings, and bookings. Admin moderation is strictly separated. |

---

## 🚨 Reporting a Vulnerability (Responsible Disclosure)

If you discover a security bug, leaked credential, or vulnerability in **Krishi Sadhan**, **please do NOT open a public GitHub issue.** Publicly posting a vulnerability puts users at risk before a fix can be deployed.

### 📩 How to Report Privately
Please send a confidential report directly to the Founder & Lead Maintainer:

* **👨‍💼 Maintainer**: **Kishan Sah**
* **📧 Email**: [kishansah574@gmail.com](mailto:kishansah574@gmail.com) *(Subject: `[SECURITY] Krishi Sadhan Vulnerability Report`)*
* **🌐 LinkedIn**: [https://www.linkedin.com/in/kishan-sah-b97a73315/](https://www.linkedin.com/in/kishan-sah-b97a73315/)

### 📝 What to Include in Your Report
To help us verify and fix the issue quickly, please include:
1. **Summary**: A short description of the vulnerability and where it occurs (URL, file, or component).
2. **Steps to Reproduce**: Clear step-by-step instructions so we can replicate the issue.
3. **Impact**: What an attacker could do if this bug is exploited (e.g., data exposure, unauthorized booking).
4. **Proof of Concept (Optional)**: Screenshots, payloads, or logs (please do not access or modify real user data).

---

## ⏱️ Our Response Timeline

We take every security report seriously and follow a clear timeline:

| Stage | Target Timeframe | What Happens |
| :--- | :--- | :--- |
| **1. Acknowledgement** | Within **48 hours** | We confirm receipt of your report and assign it for review. |
| **2. Investigation** | Within **3–5 days** | We reproduce the issue, assess severity, and plan a fix. |
| **3. Fix & Verification** | Within **7–14 days** | We patch the vulnerability, test it, and deploy to `main`. |
| **4. Credit & Closure** | Upon release | With your permission, we credit you for responsible disclosure. |

---

## 👨‍💻 Security Rules for Contributors

If you are working on this codebase, you **must** follow these rules:

- ✅ **Always use `.env`** for API keys, tokens, and credentials (refer to [`.env.example`](./.env.example)).
- ✅ **Never commit `.env` files** or paste live secrets into `.js`, `.jsx`, `.json`, or `.md` files.
- ✅ **Avoid unapproved dependencies** — do not install unverified packages or modify `node_modules` without maintainer approval.
- ✅ **Sanitize user input** — never render raw unescaped HTML or pass unsanitized user data into APIs.
- ✅ **Follow our [Code of Conduct](./CODE_OF_CONDUCT.md)** and [Contributing Guidelines](./CONTRIBUTING.md).

---

## ⚖️ Proprietary & Legal Notice

> **Copyright (c) 2026 Kishan Sah. All Rights Reserved.**  
> Unauthorized scanning, automated exploitation, data scraping, or unauthorized copying of this software is strictly prohibited under our [LICENSE](./LICENSE). Good-faith security research reported privately through the channels above is welcomed and appreciated.
