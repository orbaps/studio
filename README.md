# FaceLock: AI-Powered Facial Recognition Lock System

FaceLock is a modern, proof-of-concept web application that demonstrates a facial recognition system for door access control. It provides a clean, intuitive interface for enrolling users, recognizing faces to grant access, and monitoring access history. The application leverages generative AI to simulate facial encoding and to provide intelligent summaries of access logs.

## Features

- **User Enrollment**: Easily enroll new users by capturing their photo through the device's camera.
- **Facial Recognition**: Securely unlock the door by scanning a face. The system simulates matching the live photo against enrolled users.
- **Access Control**: A visual door lock interface shows the current status (Locked, Unlocked, Access Denied).
- **Comprehensive Logging**: All access attempts (granted or denied) are logged with a timestamp, user identification, and the photo used for the attempt.
- **AI-Powered Log Analysis**: With a single click, generate an AI-powered summary of the access logs to quickly identify unusual patterns or potential security concerns.
- **Responsive UI**: A clean and modern user interface built with ShadCN UI and Tailwind CSS that works seamlessly across devices.

## How It Works

The application is divided into three main sections:

1.  **Home**: View the current lock status and initiate a face scan to unlock the door.
2.  **Users**: Manage authorized users. You can add new users to the system by providing their name and capturing a clear photo of their face.
3.  **Logs**: See a detailed history of every access attempt. You can also use the "Analyze Logs" feature to let an AI assistant review the logs for you.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Generative AI**: [Firebase Genkit](https://firebase.google.com/docs/genkit)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/)

This project was built in Firebase Studio.