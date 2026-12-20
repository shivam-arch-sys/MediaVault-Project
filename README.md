# 🎬 MediaVault — Cloud-Based Media Storage Platform
 <img width="1199" height="1312" alt="image" src="https://github.com/user-attachments/assets/0e3688dc-c5e9-4ef2-bdb8-e2e64ffc9856" />

\<p align="center">   \<strong>Store. Browse. Enjoy. Your Media in the Cloud.\</strong> \</p>

\<p align="center">   A modern, dark-themed media vault built using React and Amazon Web Services (AWS). \</p>

\<p align="center">   \<a href="[https://d1i04qhlx0ubgl.cloudfront.net/](https://d1i04qhlx0ubgl.cloudfront.net/)">🌐 Live Demo\</a> •   \<a href="[https://github.com/shivam-arch-sys/MediaVault-Project](https://github.com/shivam-arch-sys/MediaVault-Project)">💻 GitHub Repository\</a> \</p>

---

## 📌 Project Overview

MediaVault is a cloud-based media storage platform designed to upload, store, browse and view photos and videos through a modern and responsive web interface.

The application uses AWS cloud services for media storage, serverless backend operations and content delivery. It provides a simple way to access uploaded media through a dark-themed gallery interface.

## 🖥️ Live Project Preview

<img width="1470" height="843" alt="Screenshot 2026-12-21 at 2 29 28 AM" src="https://github.com/user-attachments/assets/1f1b1568-b644-45f0-b9f3-ad80350a6adc" />


\<br>\<br>\<br>

---

## ✨ Key Features

- Modern and responsive dark-themed interface.
- Photo and video gallery.
- Media upload functionality.
- Persistent cloud-based media storage.
- Automatic gallery loading from AWS S3.
- Search and category filtering.
- Media preview experience.
- CloudFront-powered content delivery.
- Publicly accessible website with HTTPS.

## ☁️ AWS Architecture

MediaVault uses a serverless AWS architecture to handle website hosting, media uploads, storage and delivery.

<img width="1672" height="941" alt="image" src="https://github.com/user-attachments/assets/22447648-04b0-4a76-8e3a-09b0b587c119" />


\<br>\<br>\<br>

### Architecture Components

| AWS Service                 | Responsibility                               |
| --------------------------- | -------------------------------------------- |
| Amazon S3 (Website)         | Stores frontend build files                  |
| Amazon CloudFront (Website) | Delivers the frontend globally               |
| Amazon API Gateway          | Handles HTTP API requests                    |
| AWS Lambda                  | Processes media uploads and gallery requests |
| Amazon S3 (Media)           | Stores uploaded photos and videos            |
| Amazon CloudFront (Media)   | Delivers stored media files                  |

### Application Workflow

1. Users access the MediaVault website through CloudFront.
2. The React frontend communicates with API Gateway.
3. API Gateway forwards requests to AWS Lambda.
4. Lambda processes upload requests and stores media in Amazon S3.
5. Lambda retrieves media information from S3 for the gallery.
6. CloudFront delivers the stored media to the frontend.

---

## 📸 Application Screenshots

### 1. Homepage

<img width="1470" height="843" alt="Screenshot 2026-12-21 at 2 29 28 AM" src="https://github.com/user-attachments/assets/d8b6ebac-409c-4bab-a2d5-b92d8bdebfe3" />


\<br>\<br>\<br>

### 2. Media Gallery

<img width="1470" height="832" alt="Screenshot 2026-12-21 at 2 31 07 AM" src="https://github.com/user-attachments/assets/0317ba6d-7750-4ac2-8e1d-a055172f4399" />


\<br>\<br>\<br>

### 3. Media Upload

<img width="1470" height="829" alt="Screenshot 2026-12-21 at 2 32 23 AM" src="https://github.com/user-attachments/assets/a4c8f89b-c415-4375-8fb9-2f95c06abda6" />


\<br>\<br>\<br>

---

## 🛠️ Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- CSS
- Lucide React
- Framer Motion

### Backend and Cloud Infrastructure

- AWS Lambda
- Amazon API Gateway
- Amazon S3
- Amazon CloudFront
- Node.js

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm

---

## 🚀 Run Locally

Follow these steps to run the frontend locally.

### 1. Clone the repository

```bash
git clone https://github.com/shivam-arch-sys/MediaVault-Project.git
```

### 2. Navigate to the project directory

```bash
cd MediaVault-Project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building a responsive web application using React.
- Working with AWS cloud infrastructure.
- Integrating frontend applications with serverless APIs.
- Implementing cloud-based media storage using Amazon S3.
- Deploying applications using Amazon CloudFront.
- Understanding API Gateway and Lambda integration.
- Managing project source code using Git and GitHub.

---

## 🔐 Security Note

MediaVault is currently deployed as a showcase project. The upload API does not yet implement user authentication or authorization.

It is not intended to be used as a production-secure public storage service. Additional access controls and security measures would be required before production use.

---

## 👨‍💻 Author

**Shivam Singh**

B.Tech — Computer Science and Engineering

- GitHub: [shivam-arch-sys](https://github.com/shivam-arch-sys)
- LinkedIn: [Shivam Singh](https://www.linkedin.com/in/shivam-singh-187919326/)

---

\<p align="center">
&#x20; \<strong>Built with ❤️ using React and AWS\</strong>
\</p>
