# 🩸 Blood Donation Management System

A responsive and user-friendly **Blood Donation Management System** developed using **HTML, CSS, and JavaScript**. This web application enables users to register blood donors, manage donor records, organize blood donation campaigns, and securely store data using the browser's **Local Storage**, eliminating the need for a backend database.

---

## 📖 Overview

The Blood Donation Management System is designed to simplify the management of blood donors and donation campaigns. It provides an intuitive interface for performing CRUD (Create, Read, Update, Delete) operations on donor and campaign data while ensuring data persistence through Local Storage.

This project is ideal for learning JavaScript DOM manipulation, Local Storage, event handling, and responsive web development.

---

## ✨ Features

### 👨‍⚕️ Donor Management

- Register new blood donors
- Automatically generate a unique Donor ID
- Edit existing donor information
- Delete donor records
- Display all registered donors in a table
- Search donors by blood group
- Form validation for donor registration

### 🩸 Campaign Management

- Create blood donation campaigns
- Edit campaign details
- Delete campaigns
- Display campaigns in attractive cards
- Store campaign details permanently using Local Storage

### 💾 Data Persistence

- Uses Browser Local Storage
- No backend server required
- Data remains available after page refresh

### 🎨 User Interface

- Clean and modern design
- Responsive layout
- Interactive buttons
- Easy navigation between sections
- Organized data tables and campaign cards

---

## 🛠️ Technologies Used

| Technology        | Purpose                                |
| ----------------- | -------------------------------------- |
| HTML5             | Structure of the application           |
| CSS3              | Styling and responsive design          |
| JavaScript (ES6)  | Application logic and DOM manipulation |
| Local Storage API | Client-side data storage               |

---

## 📂 Project Structure

```
Blood-Donation-Management-System/
│
├── index.html        # Main application interface
├── style.css         # Styling and responsive layout
├── blood1.js         # JavaScript functionality
└── README.md         # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Edge, Safari)
- Visual Studio Code (Recommended)
- Live Server Extension (Optional)

### Installation

1. Clone the repository

```bash
git clone https://github.com/Brahma-Teja936/Blood-Donation-Management-System.git
```

2. Navigate to the project folder

```bash
cd Blood-Donation-Management-System
```

3. Open the project in Visual Studio Code.

4. Run the project using Live Server or simply open `index.html` in your browser.

---

## 📋 Application Modules

### 1️⃣ Donor Registration

Users can register donors by entering:

- Full Name
- Age
- Blood Group
- Phone Number
- Address

Each donor is assigned a unique Donor ID automatically.

---

### 2️⃣ Donor List

The donor list displays:

- Donor ID
- Name
- Age
- Blood Group
- Phone Number
- Address

Users can:

- Edit donor details
- Delete donor records
- Search donors by blood group

---

### 3️⃣ Campaign Management

Users can create campaigns by providing:

- Campaign Name
- Campaign Date
- Campaign Location
- Campaign Description

Campaigns can also be edited or deleted.

---

## 🔍 Search Functionality

The application supports real-time searching of donors by blood group.

Example:

```
A+
A-
B+
B-
AB+
AB-
O+
O-
```

The donor table updates automatically as the user types.

---

## 💾 Local Storage

The application stores all information in the browser using the Local Storage API.

```javascript
localStorage.setItem("donors", JSON.stringify(donors));
localStorage.setItem("campaigns", JSON.stringify(campaigns));
```

This allows data to remain available even after refreshing or reopening the browser.

---

## 🧩 Functionalities

### Donor Module

- Add donor
- View donor list
- Update donor
- Delete donor
- Search donor
- Generate unique Donor IDs

### Campaign Module

- Add campaign
- View campaigns
- Update campaign
- Delete campaign

---

## 📸 Screenshots

> Add screenshots after uploading them to your repository.

| Feature             | Screenshot                           |
| ------------------- | ------------------------------------ |
| Home Page           | `screenshots/home.png`               |
| Donor Registration  | `screenshots/donor-registration.png` |
| Donor List          | `screenshots/donor-list.png`         |
| Campaign Management | `screenshots/campaign.png`           |

---

## 🔮 Future Improvements

- User Authentication
- Admin Dashboard
- Blood Request Management
- Blood Stock Inventory
- Hospital Integration
- Email Notifications
- SMS Alerts
- MongoDB Database Integration
- Node.js & Express Backend
- REST API
- Search by Name, City, and Phone Number
- Export Data to Excel/PDF
- Dashboard Analytics
- Dark Mode

---

## 🎯 Learning Outcomes

This project demonstrates practical knowledge of:

- HTML Forms
- CSS Styling
- Responsive Design
- JavaScript ES6
- DOM Manipulation
- CRUD Operations
- Event Handling
- Arrays & Objects
- Browser Local Storage
- Dynamic Table Rendering

---

## 🤝 Contributing

Contributions are welcome!

1. Fork this repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Brahma Teja**

- GitHub: https://github.com/Brahma-Teja936

**Sri Lokesh**
- GitHub: https://github.com/srilokeshyelisetty
--- 
## 🌟 Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.

---

**Made with ❤️ using HTML, CSS & JavaScript**
