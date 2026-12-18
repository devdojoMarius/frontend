# Changelog

## Version 1.2.0

### 🚀 Features

- Add progress bar to tasks
- Improve query refresh logic and enhance tooltip formatting in TaskPage and
  TaskProgressChart
- Refresh task queries upon task completion and export GraphQL queries
- Implement custom MUI icons in tooltip for task progress chart
- Add sorting options for task completion and average scores in
  TaskProgressChart
- Update chart to display completed tasks and average scores by programming
  language
- Update comments and alt text for clarity and consistency in StartPage and
  TaskPage
- Bump version to 1.2.0

### 🐛 Fixes

- Make table auto-scale with application size
- Enforce required name field and disable save button in LanguageDialog if empty
- Refetch tasks after creating or updating a task in TaskEditor
- Fix spelling

### 🧪 Tests

- Add tests for language tabs
- Add tests for code editor
- Add test for UserManagementComponent
- Add test for AdminOverview
- Work in progress: test withUserManagementLogic

### 🧹 Chores

- Run Prettier for code formatting
- Add initial changelog
- Rename changelog file

### 📄 Docs

- Update README: clarify and reorganize available scripts section

---

## Version 1.1.2

### 🚀 Features

- Bump version to 1.1.2
- Implement standardized loader

### 🐛 Fixes

- Visual app improvements (UI)
- Add base environment file for default values in CI/CD
- Fix ESLint unused imports

### 🧹 Chores

- Run code formatting

---

## Version 1.1.1

### 🚀 Features

- Bump version to 1.1.1
- Add dynamic environment variable support in CI/CD pipeline

### 🐛 Fixes

- Fix ESLint violations in CI/CD configuration

---

## Version 1.1.0

### 🚀 Features

- Add pipeline build command to CI/CD pipeline
- Publish container to internal registry via CI/CD
- Add test-results folder to .gitignore
- Publish Vite test results to GitLab in CI/CD
- Implement rate limiting for code requests
- Implement cookie to remember currently selected language
- Quick patches for medianight mode

### 🐛 Fixes

- Exclude node_modules folder from TypeScript checks
- Reload new page after navigation in task module

### 🧹 Chores

- Run Prettier code formatting multiple times to ensure consistency

### 🔄 Updates

- Update playground image
- Update color tags for UI consistency

---

## Version 1.0.0

### 🚀 Features

- Bump version 1.0.0
- Update review images and text for improved user experience on StartPage
- Add BreadcrumbsNav component to Admin, Scoreboard, Settings, and User
  Management pages
- Comment sidebar for playground
- Remove playground
- After creating task, navigate to task exercise
- Create docker file with nginx server instance
- Enhance mock data generation with locale support and update translation
  handling in TaskProgressChart
- Integrate Chart.js for line chart visualization in TaskProgressChart
- Add TaskProgressChart component and update translations in Dashboard
- Implement user statistic functionality
- Snackbar after create/edit task
- Implement compiler overview
- Implement create task page and task creation flow
- Add input/output types and template/example solution inputs to create task
  page
- Add code editor and playground page
- Implement 404 error page
- Add i18n check fail on update to GitLab CI and related i18n tooling
  improvements
- Implement snackbar and snackbar context
- Implement user management
- Add search bar and ranking table components for programming languages
- Add ContinueTaskCard to navigate from Dashboard to last or new tasks
- Replace AppBar with PublicAppBar for non-authenticated users and refactor
  Sidebar
- Implement programming language edit/create page
- Implement task overview and dynamic task page routing
- Add dashboard page title and validation/error handling to login
- Add public and private route components and tests
- Add graphql client

### 🐛 Fixes

- Styling task page editor to show errors without scrolling
- Fix eslint and prettier formatting errors in various components
- Pagination state in task list
- Fix show complete dialog
- Wrap user provider around route unit tests
- Link to task edit
- Fix language string issues
- Styling tasks page
- Remove unused props in code editor
- Fix prettier and eslint violations
- Remove .env files and update imports accordingly
- Fix import for supabase hook
- Fix i18n violations and compare locale files
- Fix styling for loading spinner in public route
- Fix path for register page
- Fix language strings in various places
- Remove empty placeholders
- Fix json files
- Fix linting errors

### ♻️ Refactors

- Refactor task editor styling and implementation
- Refactor unit tests for task editor and form
- Move zod TaskSchema into CreateTask component folder
- Simplify ContinueTaskCard props and improve navigation handling
- Sort i18n list
- Move private route tests into router folder
- Use auth status for public and private routes
- Refactor language overview components and programming language page styling
- Move hasRole logic into UserProvider
- Refactor difficulty into enum
- Refactor various utility functions and table components

### 🧹 Chores

- Remove @mui/x-charts dependency from package.json
- Add .env with examples (later removed)
- Sort local keys

### 🔄 Updates

- Update translation and json files
- Update eslint, prettier, and i18n configurations
