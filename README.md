# Employee Dashboard

A modern, scalable Employee Management Dashboard built with React, TypeScript, TailwindCSS, and React Query.

## Features

- ✅ Hamburger menu with nested submenus
- ✅ Horizontal navigation bar
- ✅ Grid view (table format)
- ✅ Tile view (card format)
- ✅ Detailed employee view modal
- ✅ Action menu (Edit, Flag, Delete)
- ✅ React Query for data fetching
- ✅ TypeScript for type safety
- ✅ Responsive design
- ✅ Modern UI with Tailwind CSS

## Project Structure

```
employee-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── api/                    # API services
│   ├── components/
│   │   ├── common/            # Reusable components
│   │   ├── layout/            # Layout components
│   │   └── employees/         # Employee-specific components
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript type definitions
│   ├── config/                # Configuration files
│   ├── constants/             # Constants and static data
│   ├── utils/                 # Utility functions
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

```bash
npm start
```

Opens at [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **React Query (TanStack Query)** - Data fetching and caching
- **Lucide React** - Icon library
- **Dummy REST API** - Sample employee data

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## API Endpoint

Using public API: `https://dummy.restapiexample.com/api/v1/employees`

## Features Breakdown

### 1. Navigation
- Hamburger menu with smooth slide-in animation
- One-level deep submenus
- Horizontal top navigation bar

### 2. View Options
- **Grid View**: Table format showing all employee details
- **Tile View**: Card-based layout with essential information

### 3. Actions
- Edit employee
- Flag employee
- Delete employee

### 4. Detail View
- Modal popup showing complete employee information
- Back navigation to return to list view

## Customization

### Add New Menu Items
Edit `src/constants/menuItems.ts`

### Add New Actions
Edit `src/constants/actions.ts`

### Modify API Endpoint
Edit `src/api/employeeApi.ts`

### Change Styling
Modify `tailwind.config.js` or component-specific classes

## License

MIT License'