# Employee Dashboard

A modern React-based employee management dashboard built with Vite, featuring employee profiles, attendance tracking, and performance reviews.

## Features

- **Employee Profiles** - View and edit employee information
- **Attendance Tracking** - Visual charts showing attendance patterns
- **Performance Reviews** - Comprehensive performance review system
- **Dashboard Overview** - Quick stats and employee overview

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

To verify installation, run:
```bash
node --version
npm --version
```

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd path/to/employee-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Project

### Development Server

To start the development server and open the project in your browser:

```bash
npm run dev
```

This command will:
- Start a local development server (typically at `http://localhost:5173`)
- Automatically open the project in your default browser
- Enable hot module replacement (HMR) for instant updates as you code

### Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Available Scripts

- **`npm run dev`** - Start the development server
- **`npm run build`** - Build the project for production
- **`npm run lint`** - Run ESLint to check code quality
- **`npm run preview`** - Preview the production build locally

## Project Structure

```
employee-dashboard/
├── src/
│   ├── components/
│   │   ├── AttendanceChart.jsx
│   │   ├── AttendanceTable.jsx
│   │   ├── PerformanceReview.jsx
│   │   ├── ProfileCard.jsx
│   │   └── ProfileEditForm.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   ├── index.css
│   └── mockData.js
├── public/
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Technologies Used

- **React** ^19.2.0 - UI library
- **Vite** ^7.2.4 - Build tool and dev server
- **Chart.js** ^4.5.1 - Data visualization
- **React Chart.js 2** ^5.3.1 - React wrapper for Chart.js
- **ESLint** - Code quality tool

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port.

### Dependencies Not Installing

If you encounter issues installing dependencies:
```bash
npm cache clean --force
npm install
```

### Browser Not Opening Automatically

If the browser doesn't open automatically when running `npm run dev`, manually navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Support

For issues or questions about the project, please check the project's issue tracker or contact the development team.

## License

This project is private and proprietary.
