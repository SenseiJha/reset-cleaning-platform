# RESET Cleaning Platform

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full-stack on-demand home cleaning service marketplace
- Three user roles: Customer, Provider (cleaner), Admin
- Complete booking flow: service selection, home size, add-ons, scheduling, provider matching, confirmation
- Service categories: Standard, Deep, Move-In, Move-Out, Post-Party, Kitchen, Bathroom Cleaning
- Provider matching based on rating, availability, and specialization
- Service status lifecycle: Provider Assigned → On the Way → Arrived → Cleaning Started → Completed
- Payment integration via Stripe
- Rating and review system post-service
- Admin dashboard: user management, job management, pricing control, analytics
- Provider dashboard: job requests (accept/decline), earnings summary, schedule, online/offline toggle
- Customer dashboard: booking history, upcoming bookings, addresses, profile
- Role-based access control for Customer, Provider, Admin roles
- File/blob storage for provider documents and completion photos

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: Users, Providers, Services, Bookings, Payments, Reviews, Pricing entities with full CRUD
2. Provider matching logic: filter by availability, sort by rating
3. Booking state machine: status transitions
4. Role-based access: customers book, providers accept/manage jobs, admins manage everything
5. Frontend: Multi-view SPA with role-based routing
   - Landing/onboarding page
   - Customer: home, booking wizard, tracking, history, profile
   - Provider: dashboard, job requests, schedule, earnings
   - Admin: users, jobs, providers, pricing, analytics
6. Stripe integration for payments
7. Blob storage for provider verification docs and completion photos
