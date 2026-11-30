# CITYMART – MASTER PROJECT NOTES

## PRODUCT VISION
CITYMART is a hyperlocal city-based marketplace and business ecosystem connecting customers, local shopkeepers, dealers, job seekers and service providers. Its purpose is to make every local business discoverable and help customers find nearby products, services, prices, deals, jobs and useful city information.

## USER TYPES
1. **Guest/Customer**: Browse without login, search stores/products/services, compare prices, view deals, browse jobs and city phonebook. Mobile OTP required only for booking, chatting, enquiries or applying for jobs.
2. **Business/Shopkeeper**: OTP registration, mandatory business profile, store/branch management, products, inventory, deals, orders, delivery, advertising, analytics and employee management.
3. **Dealer**: Wholesale business profile, bulk products, retailer discovery, quotations, enquiries and wholesale orders. Visible only to Business and Dealer accounts.
4. **Job**: Job seeker profile, resume, skills, job discovery, applications and application tracking. Employers can post local jobs through their Business account.

## AUTHENTICATION
Mobile OTP authentication. Persistent device session until logout or security expiry. Guest browsing never requires login. Business/Dealer accounts require profile completion within 15 days, with daily reminders and advance warnings before any deletion. Implement secure recovery, audit and retention policies.

## CORE MODULES
1. **Location and city selection**: GPS/manual city, nearby area, radius filters, multi-city architecture.
2. **Marketplace**: Universal product/service/store search, nearby small and large stores, product details, prices, distance, availability and comparisons.
3. **Deals**: Today Deals, Weekly Sale, Flash Deals, Weekend Sale, Festival Sale, product discounts, storewide offers and automatic expiry.
4. **Booking and orders**: Product booking, pickup, optional delivery, shopkeeper approval, order status, notifications and customer history.
5. **Business dashboard**: Profile, branches, products, inventory, orders, customers, visits, enquiries, revenue and analytics.
6. **Advertising and monetization**: Free listings, premium subscriptions, Top 10 sponsored ranking, sponsored search, banners, push campaigns, featured products and paid storage.
7. **Jobs**: Local market vacancies, salary, shifts, qualifications, requirements, applications, employer dashboard and candidate management.
8. **Dealer network**: Wholesale products, bulk prices, MOQ, retailer enquiries, quotations and orders.
9. **Free City Phonebook**: Yellow Pages style public directory of doctors, shops, workers, service providers and businesses. Free listing submission, verification, claim listing and moderation.
10. **Employee management**: Employee profiles, photos, documents, attendance, leave, daily/monthly salary, advances, deductions, overtime and payroll reports.
11. **Customer account**: Bookings, orders, chats, enquiries, job applications, saved deals, favourites and addresses.
12. **Admin system**: User management, business verification, listings, moderation, ads, subscriptions, complaints, payments and reports.

## BUSINESS LOGIC
- Nearby listings should include small shops and large retail chains.
- Search by product, brand, category, store, service and exact name.
- Compare only valid product variants and up-to-date merchant prices.
- Delivery appears only if enabled by shopkeeper and customer is inside delivery radius.
- Shopkeeper controls delivery charges, minimum order, free delivery conditions and pickup.
- Sponsored listings must be labelled and distinguishable from organic results.
- Deals expire automatically.
- Every order has a complete status history.
- Customer personal data is private.
- Business employee data is visible only to authorized business users.
- All roles have appropriate permissions and access restrictions.

## TECHNOLOGY
- **Mobile**: React Native, Expo, TypeScript, Expo Router, NativeWind/Tailwind.
- **Backend**: Node.js with NestJS, REST APIs.
- **Database**: Neon PostgreSQL, Prisma ORM, PostGIS for geographical search.
- **Authentication**: OTP provider, JWT and secure persistent sessions.
- **Images**: Cloudinary or compatible object storage.
- **Maps**: Google Maps or Mapbox.
- **Notifications**: Firebase Cloud Messaging / Expo Notifications.
- **Realtime**: WebSocket.
- **Payments**: Razorpay integration when required.
- **Version control**: Git and GitHub.

## PROJECT ARCHITECTURE
Monorepo / modular structure containing `frontend/` (React Native Expo app), `backend/` (NestJS REST API), future `admin/`, shared types, and shared constants.

## UI/UX DESIGN DIRECTION
Premium, clean, modern iOS-inspired interface. Minimal white/light-grey surfaces, subtle blue primary accent, Inter/SF Pro typography, rounded cards, clean icons, generous spacing, large product imagery, smooth subtle animations and thumb-friendly navigation. Avoid clutter, excessive icons and unnecessary fields. Support different screen sizes, keyboard-aware forms, loading, skeleton, empty, error and success states. Responsive mobile-first design for Android and iOS.

## DESIGN TOKENS
- **Background**: `#F5F6F8`
- **Cards**: `#FFFFFF`
- **Primary**: `#2563EB`
- **Success**: `#16A34A`
- **Warning**: `#F59E0B`
- **Text**: `#111827`
- **Secondary**: `#6B7280`
- **Border**: `#E5E7EB`
- **Card radius**: 16–20px
- **Button radius**: 12–14px

## DEVELOPMENT PHASES
- **Phase 1**: Foundation, design system, navigation, onboarding, location, city selection, guest home and search UI.
- **Phase 2**: Backend, database, OTP, sessions, roles and business registration.
- **Phase 3**: Marketplace, stores, products, inventory, nearby search and price comparison.
- **Phase 4**: Deals, booking, pickup, delivery and notifications.
- **Phase 5**: Business analytics, subscriptions, advertising and monetization.
- **Phase 6**: Jobs and Dealer/Wholesale network.
- **Phase 7**: City Phonebook and Employee Management.
- **Phase 8**: Admin panel, security, optimization, testing and Android/iOS launch.

## DEVELOPMENT WORKFLOW – STRICT RULES
1. **One Screen at a Time**: We will build one screen at a time. Do not generate the entire application or multiple unrequested screens at once.
2. **Complete Vertical Slice**: For every requested screen, first understand its purpose, user flow, data requirements, API dependencies, database tables and validation rules. Then design and implement its complete frontend and corresponding backend/database functionality together wherever applicable.
3. **No Dead Buttons**: Every button must work.
4. **Exact Paths & Working Code**: Provide exact folder paths, complete code files, dependencies, setup commands and integration instructions.
5. **Preserve Decisions**: Maintain existing design decisions, business logic and architecture. Never unnecessarily redesign previously approved screens.
6. **Wait for NEXT**: Test each screen and its API before moving forward. Wait for the user to say "NEXT" before developing another screen.
7. **Focused Clarifications**: If an important requirement is missing, ask one focused question instead of making major assumptions.

## FINAL PRODUCT GOAL
CITYMART is a complete multi-city hyperlocal ecosystem combining local shopping, store discovery, product price comparison, deals, bookings, delivery, business promotion, employment, wholesale networking, free city directories and employee management. Launch initially in one city while keeping the architecture ready for expansion to multiple cities.
