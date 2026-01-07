# SPF Checker Web App

A simple, modern single-page web application that allows users to check the **SPF (Sender Policy Framework)** record of any domain.  
The app performs a DNS TXT lookup and displays all SPF records (`v=spf1`) in a clean, readable UI.

---

## 🌐 Live Demo

The application is live and accessible at the following URL:

🔗 **Live Website:** https://spf-by-nafiz.netlify.app/

You can use this live version to:
- Instantly check SPF records for any domain
- Test the user interface and responsiveness
- Verify DNS lookup functionality in real time

> Note: The live demo uses Google DNS-over-HTTPS and requires an active internet connection.


---

## 🚀 Features

- 🔍 Check SPF records for any domain
- 🌐 DNS lookup using Google DNS-over-HTTPS API
- ✅ Client-side domain validation
- ⚠️ Graceful error handling (invalid domain, no SPF, network issues)
- ⏳ Loading indicator during DNS lookup
- 🎨 Modern, responsive UI with glassmorphism design
- ✨ Highlighted SPF mechanisms (`include:` and `redirect=`)

---

## 🛠️ Tech Stack

- **React** (functional components & hooks)
- **Tailwind CSS** (styling)
- **Google DNS-over-HTTPS API** for DNS lookups

---

## 📦 Installation & Running Locally

### 1. Clone the repository
```bash
https://github.com/nafizfuadsharkar/Simple-SPF-Checker-Web-App.git
cd Simple-SPF-Checker-Web-App
```
### 2. Install dependencies
```bash
npm install
```
### 3. Start the development server
```bash
npm run dev
```
### 3. Open your browser and visit:
```bash
http://localhost:5173
```
---

## 🧪 How It Works

- User enters a domain name (e.g. `example.com`)
- The app validates the domain format
-A DNS TXT lookup is performed using:
```bash
https://dns.google/resolve
```
- All TXT records are retrieved
- Only records starting with v=spf1 are displayed
- Important SPF mechanisms (`include:` and `redirect=`) are visually highlighted
---

## ⚠️ Assumptions & Limitations

- The app does not recursively resolve include: or redirect= domains
- SPF records split across multiple TXT strings are not recombined
- DNS data depends on the public Google DNS resolver
- This is a frontend-only implementation (no backend server)
These trade-offs were made to keep the app simple and aligned with the task scope.
---
### 📸 Example Output
```bash
v=spf1 include:_spf.google.com include:mail.example.net ~all
```
---

## 📈 Possible Improvements
- Recursively expand include: and redirect= mechanisms
- Combine split SPF TXT records
- Add copy-to-clipboard functionality
- Add caching for repeated lookups
- Add dark/light theme toggle

---
## 📄 License

This project has been developed by **Md Nafiz Fuad Sharkar** as part of a technical evaluation and for educational purposes.

The source code is intended to demonstrate frontend development skills, DNS concepts, and basic web application design. It may be reviewed, tested, and evaluated by recruiters or technical reviewers.

Unauthorized commercial use, redistribution, or modification of this project without prior permission from the author is not allowed.

If you have any questions regarding this project, feel free to contact:

- **Name:** Md Nafiz Fuad Sharkar  
- **Email:** sharkarnafiz@gmail.com  

© 2026 Md Nafiz Fuad Sharkar. All rights reserved.

