# Founder

A modern full-stack web application built with Laravel 12 and React 19, powered by Inertia.js for seamless server-side routing with client-side rendering.

## 🚀 Tech Stack

### Backend
- **Laravel 12** - PHP framework
- **Laravel Fortify** - Authentication scaffolding
- **Laravel Wayfinder** - Advanced routing
- **Inertia.js** - Modern monolith architecture

### Frontend
- **React 19** - UI library with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible components
- **Headless UI** - Accessible UI components
- **Lucide React** - Beautiful icon library
- **Vite 7** - Next-generation frontend tooling

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PHPUnit & Pest** - PHP testing
- **Laravel Pail** - Real-time log tailing
- **Laravel Sail** - Docker development environment

## 📋 Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js (latest LTS version recommended)
- npm or yarn
- SQLite, MySQL, or PostgreSQL

## 🛠️ Installation

### Quick Setup

```bash
# Clone the repository
git clone https://github.com/abuel3ees/founder.git
cd founder

# Run the automated setup
composer setup
```

The setup script will:
1. Install PHP dependencies
2. Copy `.env.example` to `.env`
3. Generate application key
4. Run database migrations
5. Install npm dependencies
6. Build frontend assets

### Manual Setup

If you prefer manual setup:

```bash
# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure your database in .env, then run migrations
php artisan migrate

# Install JavaScript dependencies
npm install

# Build assets
npm run build
```

## 🏃 Running the Application

### Development Mode

Start all development servers concurrently:

```bash
composer dev
```

This will start:
- Laravel development server (http://localhost:8000)
- Queue worker
- Real-time logs (Pail)
- Vite dev server with HMR

### Individual Services

```bash
# Start Laravel server only
php artisan serve

# Start Vite dev server only
npm run dev

# Run queue worker
php artisan queue:listen

# Tail logs
php artisan pail
```

### Server-Side Rendering (SSR)

For improved SEO and performance:

```bash
# Build SSR bundle
npm run build:ssr

# Start development with SSR
composer dev:ssr
```

## 📝 Available Scripts

### Composer Scripts

```bash
composer setup      # Initial project setup
composer dev        # Start development environment
composer dev:ssr    # Start development with SSR
composer test       # Run PHP tests
```

### NPM Scripts

```bash
npm run dev         # Start Vite dev server
npm run build       # Build for production
npm run build:ssr   # Build with SSR support
npm run format      # Format code with Prettier
npm run format:check # Check code formatting
npm run lint        # Lint and fix code
npm run types       # Type-check TypeScript
```

## 🧪 Testing

```bash
# Run all tests
composer test

# Or use artisan directly
php artisan test

# Run Pest directly
./vendor/bin/pest
```

## 🏗️ Project Structure

```
founder/
├── app/              # Laravel application code
├── bootstrap/        # Application bootstrap
├── config/           # Configuration files
├── database/         # Migrations, factories, seeders
├── public/           # Public assets
├── resources/        # Views, React components, styles
├── routes/           # Application routes
├── storage/          # Logs, cache, uploads
├── tests/            # Test files
├── composer.json     # PHP dependencies
├── package.json      # JavaScript dependencies
└── vite.config.ts    # Vite configuration
```

## 🎨 Frontend Development

The project uses modern React with TypeScript and includes:

- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS 4 with utility classes
- **State Management**: Inertia.js for shared data
- **Type Safety**: Full TypeScript support
- **Code Quality**: ESLint + Prettier with auto-formatting

### Adding New Components

Components can be added using the shadcn-style structure. Check `components.json` for configuration.

## 🔐 Authentication

Authentication is handled by Laravel Fortify, providing:
- User registration
- Login/Logout
- Password reset
- Email verification
- Two-factor authentication

## 🚢 Deployment

### Build for Production

```bash
# Build frontend assets
npm run build

# Optimize Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Environment Variables

Make sure to configure your `.env` file for production:
- Set `APP_ENV=production`
- Set `APP_DEBUG=false`
- Configure your database
- Set up mail driver
- Configure queue driver

## 🐛 Debugging

- **Laravel Logs**: Check `storage/logs/laravel.log`
- **Real-time Logs**: Use `php artisan pail` during development
- **React DevTools**: Install the React DevTools browser extension
- **Laravel Debugbar**: Consider installing `barryvdh/laravel-debugbar` for development

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

**Project Owner**: [@abuel3ees](https://github.com/abuel3ees)

---

Built with ❤️ using Laravel and React
