# Sweet Shop Management System

A modern, full-stack web application for managing a sweet shop's inventory, user authentication, and purchase system. Built with React, TypeScript, and Supabase (Lovable Cloud).

![Sweet Shop](https://lovable.dev/opengraph-image-p98pqg.png)

## 🍭 Project Overview

The Sweet Shop Management System is a comprehensive e-commerce solution that allows users to browse and purchase sweets while providing administrators with powerful inventory management tools. The application features a beautiful, candy-themed design with smooth animations and a responsive interface.

## ✨ Features

### Core Features
- **User Authentication**: Secure registration and login system with JWT token-based authentication
- **Sweet Catalog**: Browse and search through available sweets with filtering options
- **Purchase System**: Buy sweets with real-time inventory updates
- **Inventory Management**: Admin panel for managing sweet inventory
- **Purchase History**: Track all user purchases with detailed information
- **Admin Dashboard**: Comprehensive admin interface with sales analytics

### Technical Features
- **Real-time Updates**: Automatic inventory updates after purchases
- **Responsive Design**: Mobile-first design that works on all devices
- **Search & Filter**: Advanced search and filtering by category and price
- **Role-based Access**: Different interfaces for regular users and administrators
- **Data Validation**: Comprehensive input validation and error handling
- **Modern UI**: Beautiful candy-themed design with smooth animations

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Shadcn/UI** - High-quality, accessible UI components
- **React Query** - Data fetching and state management
- **React Router** - Client-side routing

### Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL database
- **Row Level Security (RLS)** - Database-level security policies
- **Real-time Subscriptions** - Live data updates
- **Authentication** - Built-in user management with JWT

### Development Tools
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and formatting
- **Git** - Version control with descriptive commit messages

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Git

### Local Development Setup

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>
cd sweet-shop-management

# 2. Install dependencies
npm install

# 3. Set up environment variables
# The .env file is already configured with Supabase credentials

# 4. Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Database Setup

The database is automatically configured with Supabase Cloud. The schema includes:

- **Profiles Table**: User profiles with admin role management
- **Sweets Table**: Sweet inventory with categories, prices, and quantities
- **Purchases Table**: Purchase history and transaction records

## 📱 Screenshots

### Home Page - Sweet Catalog
![Home Page](https://via.placeholder.com/800x500/ff69b4/white?text=Sweet+Shop+Home)
*Browse through our delightful collection of sweets with search and filter capabilities*

### Admin Dashboard
![Admin Dashboard](https://via.placeholder.com/800x500/9966cc/white?text=Admin+Dashboard)
*Comprehensive admin panel with sales analytics and inventory management*

### Purchase History
![Purchase History](https://via.placeholder.com/800x500/66ccaa/white?text=Purchase+History)
*Track all your sweet purchases with detailed transaction information*

## 🎯 API Endpoints

The application uses Supabase's auto-generated REST API with the following main endpoints:

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/signin` - User login
- `POST /auth/signout` - User logout

### Sweets Management
- `GET /api/sweets` - Retrieve all sweets
- `POST /api/sweets` - Create new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet details (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)

### Purchases
- `GET /api/purchases` - Get user's purchase history
- `POST /api/purchases` - Create new purchase
- `GET /api/purchases/all` - Get all purchases (Admin only)

## 👥 User Roles

### Regular Users
- Browse and search sweets
- Purchase available sweets
- View purchase history
- Update profile information

### Administrators
- All regular user capabilities
- Add, edit, and delete sweets
- Manage inventory and restock items
- View sales analytics and reports
- Access admin dashboard

### Creating an Admin User
To create an admin user:
1. Register a new account through the application
2. Contact the system administrator to upgrade your account to admin status
3. Or use the pre-configured admin account: `admin@sweetshop.com`

## 🧪 Testing

The application includes comprehensive error handling and validation:

- **Frontend Validation**: Form validation with real-time feedback
- **Backend Validation**: Database constraints and RLS policies
- **Error Handling**: User-friendly error messages and loading states
- **Security**: Row-level security policies protect user data

### Test Scenarios
1. **User Registration/Login**: Test authentication flow
2. **Sweet Browsing**: Search and filter functionality
3. **Purchase Flow**: Complete purchase with inventory updates
4. **Admin Operations**: CRUD operations on sweets inventory
5. **Security**: Attempt unauthorized access to admin features

## 🔒 Security Features

- **Row Level Security (RLS)**: Database-level access control
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive validation on all inputs
- **Role-based Access Control**: Different permissions for users and admins
- **Secure API Endpoints**: Protected routes with authentication checks

## 🎨 Design System

The application features a custom candy-themed design system:

- **Colors**: Sweet pastels and vibrant candy colors
- **Typography**: Modern, readable fonts with proper hierarchy
- **Components**: Consistent, reusable UI components
- **Animations**: Smooth hover effects and transitions
- **Responsive**: Mobile-first approach with breakpoint optimization

## 📊 Performance Optimizations

- **React Query**: Efficient data caching and synchronization
- **Lazy Loading**: Components loaded on demand
- **Optimized Images**: Proper image sizing and formats
- **Bundle Splitting**: Code splitting for faster initial loads
- **Responsive Images**: Optimized for different screen sizes

## 🚀 Deployment

### Lovable Platform (Recommended)
The application is designed to be deployed on the Lovable platform:
1. Push changes to your connected Git repository
2. Automatic deployment through Lovable's CI/CD pipeline
3. Custom domain support available

### Alternative Deployment Options
- **Netlify**: Static site hosting with serverless functions
- **Vercel**: Full-stack hosting with edge functions
- **AWS**: Comprehensive cloud hosting solution

## 🤖 My AI Usage

### AI Tools Utilized
I extensively used AI assistance throughout the development of this Sweet Shop Management System:

**Primary AI Tool**: Claude (Anthropic) via Lovable platform

### How AI Was Used

#### 1. Architecture & Planning
- **Database Schema Design**: AI helped design the optimal database structure with proper relationships between users, sweets, and purchases
- **Component Architecture**: Assistance in planning a scalable React component structure
- **Security Implementation**: Guidance on implementing Row Level Security policies and proper authentication flows

#### 2. Code Generation & Implementation
- **React Components**: AI generated the foundational structure for all major components (AuthForm, SweetCard, Header, etc.)
- **Database Migrations**: Assistance in writing comprehensive SQL migrations with proper constraints and triggers
- **TypeScript Types**: Help with complex type definitions and ensuring type safety throughout the application
- **Tailwind Styling**: AI helped create the custom design system with candy-themed colors and animations

#### 3. Problem Solving & Debugging
- **Error Resolution**: AI assisted in identifying and fixing TypeScript compilation errors and React runtime issues
- **Performance Optimization**: Guidance on implementing React Query for efficient data fetching and caching
- **Security Best Practices**: Assistance in implementing proper authentication flows and securing API endpoints

#### 4. Documentation & Testing
- **Code Documentation**: AI helped write comprehensive inline documentation and comments
- **README Creation**: Assistance in structuring and writing this comprehensive README file
- **API Documentation**: Help in documenting the available endpoints and their functionality

### Reflection on AI Impact

**Positive Impacts:**
- **Accelerated Development**: AI significantly sped up the initial development process, allowing me to focus on business logic rather than boilerplate code
- **Best Practices**: AI ensured I followed modern React patterns and security best practices
- **Comprehensive Solutions**: AI helped think through edge cases and error scenarios I might have missed
- **Learning Opportunity**: Working with AI exposed me to new patterns and approaches I hadn't considered

**Human Oversight Required:**
- **Business Logic**: While AI generated excellent foundational code, the specific business requirements and user experience decisions required human judgment
- **Design Decisions**: The candy-themed design system and user experience flow required creative human input
- **Code Review**: All AI-generated code was carefully reviewed, tested, and often modified to fit specific requirements
- **Integration**: Combining different AI-generated components required human oversight to ensure cohesive functionality

**Workflow Integration:**
The AI acted as an intelligent pair programming partner, allowing me to:
1. Rapidly prototype ideas and see them implemented
2. Focus on high-level architecture while AI handled implementation details
3. Explore different approaches to complex problems
4. Maintain consistent code quality and patterns throughout the project

This collaborative approach between human creativity and AI efficiency resulted in a robust, well-structured application that demonstrates modern full-stack development practices.

## 📝 License

This project is part of a TDD Kata exercise and is for educational purposes.

## 🤝 Contributing

This is a demonstration project for a TDD Kata. For educational purposes, feel free to:
1. Fork the repository
2. Create feature branches
3. Submit pull requests with improvements
4. Report issues or suggest enhancements

## 📞 Support

For questions or issues:
1. Check the GitHub Issues page
2. Review the documentation above
3. Test the application locally following the setup instructions

---

**Built with ❤️ using modern web technologies and AI assistance**