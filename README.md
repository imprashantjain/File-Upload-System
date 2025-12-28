# File Upload System with Email Notifications 

A robust backend application built with **Node.js** and **Express.js** that handles file uploads to **Cloudinary** (Images & Videos) and local storage. It features automatic email notifications via **Nodemailer** whenever a new file entry is saved to the **MongoDB** database.

##  Key Features

- **Local File Upload:** Upload files directly to the server's local storage.
- **Cloudinary Integration:**
  - **Image Upload:** Uploads images to Cloudinary and saves the URL to MongoDB.
  - **Video Upload:** Supports large video uploads with size validation (Max 40MB).
  - **Image Compression:** Automatically compresses images to reduce size before uploading.
- **Automatic Email Alerts:**
  - Uses a **Mongoose Post-Save Hook** to trigger an email immediately after data is saved.
  - Sends a confirmation email to the user containing the link to their uploaded file.
- **Validation:** Checks for supported file types (JPG, PNG, MP4, MOV) and file sizes.

##  Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Storage:** Cloudinary
- **Email Service:** Nodemailer (Gmail SMTP)
- **Middleware:** Express-Fileupload

