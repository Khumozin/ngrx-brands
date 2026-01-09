# NgRx Brands Management System

A production-ready Angular application demonstrating enterprise-level state management using NgRx. This project implements a complete CRUD (Create, Read, Update, Delete) system for brand management with reactive state management patterns, effects-based side effect handling, and a modern component-driven architecture.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [State Management Lifecycle](#state-management-lifecycle)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Getting Started](#getting-started)
- [Development](#development)
- [Testing](#testing)
- [Build](#build)

## Overview

This application provides a comprehensive brand management interface built on Angular's latest features and best practices. It leverages NgRx for predictable state management, implementing the Redux pattern with Actions, Reducers, Effects, and Selectors to manage application state in a scalable and maintainable way.

The system allows users to perform full CRUD operations on brand entities, with each operation flowing through a well-defined state management pipeline that ensures data consistency, error handling, and optimistic UI updates.

## Architecture

The application follows a feature-based architecture with clear separation of concerns:

### Core Layers

1. **Presentation Layer**: Angular components using zoneless change detection for optimal performance
2. **State Management Layer**: NgRx store with entity adapters for normalized state management
3. **Service Layer**: HTTP services for API communication
4. **Data Layer**: Type-safe models and interfaces

### Design Patterns

- **Reactive Programming**: Extensive use of RxJS for asynchronous data streams
- **Redux Pattern**: Unidirectional data flow with centralized state
- **Entity Adapter Pattern**: Normalized state shape for efficient entity management
- **Effect Pattern**: Isolation of side effects from pure reducer functions
- **Dependency Injection**: Angular's DI system for loose coupling

## State Management Lifecycle

The following diagram illustrates the complete NgRx state management lifecycle implemented in this application:

![NgRx State Management Lifecycle](src/assets/state-management-lifecycle.png)

### Lifecycle Flow

1. **User Interaction**: User triggers an action through the UI (e.g., creating, updating, or deleting a brand)

2. **Action Dispatch**: Component dispatches a typed action to the NgRx store
   - Actions are created using `createAction()` with type-safe payloads
   - Examples: `addBrand`, `updateBrand`, `deleteBrand`, `loadBrands`

3. **Effects Processing**: Effects intercept actions to handle side effects
   - HTTP requests to the backend API
   - Success/failure action dispatching based on API response
   - Toast notifications for user feedback
   - Navigation after successful operations

4. **Reducer Execution**: Reducers process success/failure actions to update state
   - Pure functions that create new state objects
   - Entity adapter methods for normalized state updates
   - Error state management

5. **Selector Evaluation**: Selectors compute derived state
   - Memoized selectors for performance optimization
   - Feature selectors for state slicing
   - Composite selectors for complex data transformations

6. **Component Update**: Components receive new state via observables
   - Automatic change detection triggers
   - UI re-renders with updated data
   - Reactive forms update when editing brands

## Technology Stack

### Core Framework
- **Angular 21.0.6**: Latest Angular framework with zoneless change detection
- **TypeScript 5.9.3**: Strongly-typed superset of JavaScript
- **RxJS 7.8.2**: Reactive extensions for composing asynchronous operations

### State Management
- **@ngrx/store 21.0.1**: Redux-inspired state management
- **@ngrx/effects 21.0.1**: Side effect model for @ngrx/store
- **@ngrx/entity 21.0.1**: Entity state adapter for managing collections
- **@ngrx/store-devtools 21.0.1**: Debugging and time-travel capabilities

### UI Framework
- **TailwindCSS 4.1.18**: Utility-first CSS framework
- **Spartan UI**: Modern component library built on Angular CDK
- **ngx-sonner**: Toast notification system
- **ng-icons**: Icon system with Lucide icons

### Testing
- **Vitest 4.0.16**: Fast unit testing framework
- **@vitest/ui**: Interactive testing UI
- **@vitest/browser**: Browser-based testing capabilities

### Development Tools
- **Angular CLI 21.0.4**: Command-line interface for Angular
- **Angular DevKit**: Build and development tools
- **PostCSS**: CSS transformation tool

## Project Structure

```
ngrx-brands/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   └── ui/
│   │   │       └── navbar.component.ts          # Navigation component
│   │   ├── features/
│   │   │   └── brands/
│   │   │       ├── data/
│   │   │       │   ├── brand.model.ts           # Brand entity interface
│   │   │       │   └── internal/
│   │   │       │       └── brand.service.ts     # HTTP service for API calls
│   │   │       ├── store/
│   │   │       │   ├── brand.actions.ts         # Action creators
│   │   │       │   ├── brand.effects.ts         # Side effect handlers
│   │   │       │   ├── brand.reducer.ts         # State reducer
│   │   │       │   └── brand.selectors.ts       # State selectors
│   │   │       ├── brands.component.ts          # Main brands container
│   │   │       └── brands.routes.ts             # Feature routing
│   │   ├── reducers/
│   │   │   └── index.ts                         # Root state configuration
│   │   ├── app.component.ts                     # Root component
│   │   ├── app.config.ts                        # Application configuration
│   │   └── app.routes.ts                        # Root routing
│   ├── assets/
│   │   └── state-management-lifecycle.png       # Architecture diagram
│   ├── environments/
│   │   ├── environment.ts                       # Production environment
│   │   └── environment.development.ts           # Development environment
│   └── main.ts                                  # Application bootstrap
├── libs/
│   └── ui/                                      # Reusable UI components
│       ├── button/
│       ├── field/
│       ├── input/
│       ├── textarea/
│       └── sonner/                              # Toast notifications
└── package.json                                 # Dependencies and scripts
```

## Key Features

### Brand Management
- **Create**: Add new brands with name and description
- **Read**: View all brands in a responsive list
- **Update**: Edit existing brand information with reactive forms
- **Delete**: Remove brands with confirmation

### State Management
- **Normalized State**: Entity adapter for efficient data management
- **Optimistic Updates**: Immediate UI feedback before server confirmation
- **Error Handling**: Comprehensive error state management
- **Loading States**: Track async operations for better UX

### Developer Experience
- **Type Safety**: Full TypeScript coverage with strict mode
- **DevTools Integration**: Redux DevTools for state inspection and time travel
- **Hot Module Replacement**: Fast development iteration
- **Component Testing**: Vitest integration for unit and component tests

### User Experience
- **Toast Notifications**: Real-time feedback for all operations
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Form Validation**: Reactive form validation with error messages
- **Loading Indicators**: Visual feedback during async operations

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn package manager
- Modern web browser with JavaScript enabled

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ngrx-brands
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
Edit `src/environments/environment.development.ts` to set your API endpoint:
```typescript
export const environment = {
  production: false,
  api: 'http://localhost:3000/api' // Update with your API URL
};
```

## Development

### Development Server

Start the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload when source files change.

### Code Scaffolding

Generate new components, services, and other artifacts:
```bash
ng generate component component-name
ng generate service service-name
ng generate module module-name
```

Available schematics: component, directive, pipe, service, class, guard, interface, enum, module

### NgRx Schematics

Generate NgRx artifacts:
```bash
ng generate @ngrx/schematics:store State --root --module app.module.ts
ng generate @ngrx/schematics:entity Feature --module feature.module.ts
ng generate @ngrx/schematics:effect Feature --module feature.module.ts
```

## Testing

### Unit Tests

Run unit tests with Vitest:
```bash
npm test
```

### Interactive Testing UI

Launch the Vitest UI for interactive test running:
```bash
npm run test:ui
```

### Coverage Reports

Generate test coverage reports:
```bash
npm run test:coverage
```

Coverage reports will be generated in the `coverage/` directory.

## Build

### Development Build

Build the project for development:
```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

### Production Build

Create an optimized production build:
```bash
ng build --configuration production
```

Production builds include:
- Ahead-of-Time (AOT) compilation
- Tree-shaking for smaller bundle sizes
- Minification and uglification
- Source map generation
- Output hashing for cache busting

### Build Optimization Features

- **Zoneless Change Detection**: Improved performance with signal-based reactivity
- **Lazy Loading**: Route-based code splitting for faster initial loads
- **Component Input Binding**: Direct route parameter binding to component inputs
- **Standalone Components**: Simplified dependency management

## State Management Implementation Details

### Actions

Actions are typed events dispatched throughout the application:

```typescript
// Load all brands
loadBrands()

// Load single brand by ID
loadBrand({ id: string })

// Create new brand
addBrand({ brand: Brand })

// Update existing brand
updateBrand({ brand: Update<Brand> })

// Delete brand
deleteBrand({ id: string })
```

### Reducers

Reducers use the entity adapter pattern for normalized state:

- `addOne()`: Add single entity
- `setAll()`: Replace entire collection
- `updateOne()`: Update single entity
- `removeOne()`: Delete single entity

### Effects

Effects handle side effects and dispatch success/failure actions:

- HTTP requests to backend API
- Error handling with toast notifications
- Navigation after successful operations
- Timestamp formatting for user feedback

### Selectors

Memoized selectors for efficient state access:

- `selectBrands`: All brands from entity state
- `selectedBrand`: Currently selected brand
- `selectBrandState`: Entire feature state slice

## API Integration

The application expects a REST API with the following endpoints:

```
GET    /api/brands           - Retrieve all brands
GET    /api/brands/:id       - Retrieve brand by ID
POST   /api/brands           - Create new brand
PUT    /api/brands/:id       - Update brand
DELETE /api/brands/:id       - Delete brand
```

### Brand Model

```typescript
interface Brand {
  id: string;
  name: string;
  description: string;
  dateCreated: string;
  dateUpdated: string;
}
```

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [NgRx Documentation](https://ngrx.io)
- [RxJS Documentation](https://rxjs.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Vitest Documentation](https://vitest.dev)
