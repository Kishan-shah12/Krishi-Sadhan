# 🤝 Contributing Guidelines & Contributor Rights

[![Contributions: Structured](https://img.shields.io/badge/Contributions-Welcome%20(Approved)-2e7d32?style=for-the-badge)](./CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Code%20of%20Conduct-2.1-4baaaa?style=for-the-badge)](./CODE_OF_CONDUCT.md)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All%20Rights%20Reserved-red?style=for-the-badge)](./LICENSE)

> **Welcome to Krishi Sadhan!**  
> Thank you for your interest in improving **Krishi Sadhan** — our platform empowering smallholder farmers with affordable, on-demand agricultural machinery. Please read these guidelines and your contributor rights carefully before submitting issues or pull requests.

---

## 🌟 Ways You Can Contribute

Everyone can help make **Krishi Sadhan** better, whether through code, design, or feedback:

| Contribution Type | How to Get Started | Template to Use |
| :--- | :--- | :--- |
| **🐛 Report a Bug** | Found a broken page, UI glitch, or error? Let us know! | [Bug Report Template](./.github/ISSUE_TEMPLATE/bug_report.md) |
| **💡 Suggest a Feature** | Have an idea to help farmers or equipment owners? | [Feature Request Template](./.github/ISSUE_TEMPLATE/feature_request.md) |
| **💬 Ask a Question** | Need help understanding the architecture or setup? | [Question & Support Template](./.github/ISSUE_TEMPLATE/question_or_support.md) |
| **💻 Submit Code / Docs** | Fix a bug, improve accessibility, or refine documentation. | [Pull Request Template](./.github/pull_request_template.md) |

---

## 🚀 Step-by-Step Contribution Workflow

### 1️⃣ Get Approved & Set Up Locally
Before making major changes, please open an issue or discuss your idea with the maintainer (**Kishan Sah**) so your effort aligns with the project roadmap.

```bash
# 1. Fork the repository on GitHub, then clone your fork
git clone https://github.com/Kishan-shah12/Krishi-Sadhan.git
cd Krishi-Sadhan

# 2. Copy the environment template (never commit your real .env!)
cp .env.example .env

# 3. Create a dedicated feature or fix branch
git checkout -b feat/your-feature-name
```

### 2️⃣ Coding Standards & Best Practices
To keep **Krishi Sadhan** clean, fast, and maintainable:
- **Follow Existing Architecture**: Keep components modular inside `src/components/`, pages in `src/pages/`, and API logic in `src/api/`.
- **Preserve Copyright Headers**: Keep the existing `Copyright (c) 2026 Kishan Sah` header intact in all files you touch, and add it to any new files you create.
- **Keep Dependencies Clean**: Do **not** install unnecessary packages or modify `node_modules` / `package.json` without prior approval.
- **Protect Secrets**: Never hardcode API keys, tokens, or passwords. Always use `process.env.REACT_APP_*` variables.
- **Accessibility First**: Remember that rural farmers use budget smartphones and regional languages — ensure mobile responsiveness and clean contrast.

### 3️⃣ Commit Message Convention
Use clear, descriptive commit messages following Conventional Commits:

| Prefix | Use Case | Example |
| :--- | :--- | :--- |
| `feat:` | Adding a new feature | `feat: add voice search filter for tractors` |
| `fix:` | Fixing a bug | `fix: resolve date picker overlap on mobile` |
| `docs:` | Documentation updates | `docs: clarify environment setup in README` |
| `style:` | Formatting / CSS tweaks | `style: improve button spacing on dashboard` |
| `refactor:` | Code cleanup without behavior change | `refactor: simplify booking status helper` |

### 4️⃣ Submit a Pull Request
1. Push your branch to your fork.
2. Open a Pull Request targeting `main`.
3. Fill out all sections of the [Pull Request Template](./.github/pull_request_template.md), including screenshots if you changed the UI.
4. Wait for review from **Kishan Sah** and respond constructively to feedback.

---

## ⚖️ Contributor Rights & Intellectual Property

We believe in being 100% transparent about both **your rights as a contributor** and the **proprietary ownership** of the project.

### ✅ Your Rights as a Contributor
1. **Right to Attribution**: Every contributor whose Pull Request is accepted and merged has the right to be credited in [CONTRIBUTORS.md](./CONTRIBUTORS.md) and in project release notes.
2. **Right to Respectful Review**: You have the right to timely, constructive, and respectful feedback under our [Code of Conduct](./CODE_OF_CONDUCT.md).
3. **Right to Transparency**: If a contribution cannot be merged, you have the right to a clear, polite explanation of the reason.
4. **Right to Safe Participation**: Zero tolerance for harassment, discrimination, or personal attacks in issues, PRs, or discussions.

### 📜 Intellectual Property & Licensing Terms
> **Important:** **Krishi Sadhan** is proprietary software owned exclusively by **Kishan Sah** (see [LICENSE](./LICENSE)).

- **Ownership**: All rights, title, and intellectual property in **Krishi Sadhan** remain solely with **Kishan Sah**.
- **Contribution Grant**: By submitting a Pull Request or patch, you confirm that your contribution is your original work and you grant **Kishan Sah** a perpetual, worldwide, royalty-free, irrevocable license to use, modify, display, and distribute your contribution as part of **Krishi Sadhan**.
- **No Copying Outside Authorized Work**: Contributing to this repository does **not** grant permission to copy, clone for commercial/competitive use, resell, or redistribute the Krishi Sadhan codebase.

---

## 📬 Need Help?

- **Founder & Lead Maintainer**: **Kishan Sah**
- **LinkedIn**: [https://www.linkedin.com/in/kishan-sah-b97a73315/](https://www.linkedin.com/in/kishan-sah-b97a73315/)
- **Security Issues**: Please follow our [Security Policy](./SECURITY.md) instead of posting publicly.
