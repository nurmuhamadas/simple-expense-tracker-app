# Expense Tracker App 📱💰

A modern, feature-rich expense tracking application built with React Native and Expo. This app helps users manage their finances by tracking transactions, organizing wallets, viewing statistics, and maintaining user profiles. Perfect for learning React Native development and integrating with backend services like Supabase.

## 🚀 Features

- **User Authentication**: Secure sign-up, login, and user management with Supabase.
- **Wallet Management**: Create, update, and delete multiple wallets to organize expenses.
- **Transaction Tracking**: Add, edit, and delete transactions with categories (e.g., groceries, rent, utilities, transportation, entertainment, dining, health, insurance, savings, clothing, personal, others for expenses, and income) and amounts.
- **Statistics Dashboard**: Visualize spending patterns with charts and summaries.
- **Profile Management**: Update user profiles, including avatars and personal details.
- **Responsive UI**: Clean, intuitive interface with theme support and modal overlays.
- **File-Based Routing**: Easy navigation using Expo Router.

## 🛠️ Tech Stack

- **Frontend**: React Native, Expo, TypeScript
- **Backend**: Supabase (Database, Authentication, Storage)
- **Styling**: Custom styles with theme context
- **State Management**: React Context and Hooks
- **Form Handling**: Custom form components with validation
- **Icons & Assets**: Expo Vector Icons and custom images

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn or pnpm
- Expo CLI
- A Supabase account and project setup

## 🔧 Installation

1. **Clone the repository**:

   ```bash
   git clone <your-repo-url>
   cd expense-tracker-app
   ```

2. **Install dependencies**:

   ```bash
   pnpm install
   ```

3. **Set up Supabase**:

   - Create a new project on [Supabase](https://supabase.com).
   - Copy your project URL and API key.
   - Update `constants/supabase.ts` with your Supabase credentials.

4. **Set up the database**:

   - Run the database migration:

     ```bash
     npx supabase db reset
     ```

     Or apply the migration manually in your Supabase SQL editor with the contents of `supabase/migrations/20251022153303_init_database.sql`.

   - (Optional) Seed the database with sample data:
     ```bash
     pnpm seed
     ```
     This script creates a sample user, 5 wallets, and generates transactions for the last 7 days, 30 days, and 12 months with categories like groceries, rent, utilities, transportation, entertainment, dining, health, insurance, savings, clothing, personal, others for expenses, and income. It also logs the sample user credentials for login.

5. **Configure environment variables** (if applicable):
   - Ensure any required env vars are set in your Supabase dashboard or local config.

## 🚀 Running the App

1. **Start the development server**:

   ```bash
   npx expo start
   ```

2. **Open the app**:
   - Use [Expo Go](https://expo.dev/go) on your phone (scan the QR code).
   - Or run on an [Android Emulator](https://docs.expo.dev/workflow/android-studio-emulator/) or [iOS Simulator](https://docs.expo.dev/workflow/ios-simulator/).
   - For a development build, follow [Expo's development build guide](https://docs.expo.dev/develop/development-builds/introduction/).

The app uses file-based routing, so navigate through screens like `app/(tabs)/home.tsx` for the home screen, `app/(auth)/login.tsx` for authentication, etc.

## 📁 Project Structure

```
expense-tracker-app/
├── app/                          # Main app directory with file-based routing
│   ├── (auth)/                   # Authentication screens (login, register, welcome)
│   ├── (modals)/                 # Modal screens (profile, transaction, wallets)
│   ├── (tabs)/                   # Tab screens (home, profile, statistics, wallets)
│   ├── _layout.tsx               # Root layout
│   └── index.tsx                 # Entry point
├── components/                   # Reusable UI components
├── features/                     # Feature-specific modules (auth, profiles, transactions, etc.)
├── services/                     # API services (auth, wallet, transaction, etc.)
├── constants/                    # App constants (theme, Supabase config)
├── context/                      # React contexts (theme, auth)
├── hooks/                        # Custom hooks
├── utils/                        # Utility functions
├── styles/                       # Styling files
├── assets/                       # Images and icons
├── supabase/                     # Supabase migrations and config
└── types/                        # TypeScript type definitions
```

## 🎯 Key Components & Features

- **Authentication Flow**: Handled via `features/auth/` with Supabase integration.
- **Wallet System**: Manage multiple wallets in `features/wallets/`.
- **Transaction Management**: Track expenses in `features/transactions/`.
- **Statistics**: Analyze data with `features/statistics/`.
- **UI Components**: Modular components in `components/` for buttons, inputs, modals, etc.

## 🧪 Testing & Development

- **Linting**: Run `npx eslint .` to check code quality.
- **Type Checking**: Ensure TypeScript is configured via `tsconfig.json`.

## 📚 Learning Resources

This project is part of my React Native learning journey. Key learnings include:

- Building with Expo for cross-platform development.
- Integrating Supabase for backend services.
- Implementing authentication and state management.
- Using TypeScript for type safety.

For more on Expo: [Expo Documentation](https://docs.expo.dev/)
For Supabase: [Supabase Docs](https://supabase.com/docs)

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React Native and Expo. Happy coding!
