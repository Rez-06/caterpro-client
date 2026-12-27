# CaterPro
Catering booking platform where customers pay after the event.

Live URL: https://caterpro-client-vah1.vercel.app

Features: role dashboards, package search, booking tracking, Stripe payments, AI assistant.

Packages: next, react, better-auth, mongodb, motion, daisyui, tailwindcss, react-hot-toast, typescript.


## Demo accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@caterpro.example | admin@caterpro.example |
| Manager | manager@caterpro.example | Manager@CP2027 |
| Customer | customer@caterpro.example | Customer@CP2027 |

## Links
- Live site: https://caterpro-client-vah1.vercel.app
- API: https://caterpro-server-nine.vercel.app
- Server code: https://github.com/Rez-06/caterpro-server

## How to test
1. **Customer:** log in, open Catering Services, pick a package and send a booking request with a future date.
2. **Manager:** open Dashboard, then Requests, and click Accept.
3. **Manager:** open Events and click Mark Preparation, Mark In Progress, then Mark Completed.
4. **Customer:** open My bookings, click View and pay, then click Pay below the menu.
5. **Payment (Stripe test mode, no real money):** card 4242 4242 4242 4242, expiry 12/30, CVC 123, any name.
6. **Customer:** the booking shows Paid. You can now leave a review.
7. **Admin:** open Transactions to view or refund the payment, and Customers, Categories or Packages to manage the platform.
8. **AI assistant:** log in, click Ask CaterPro, and try "Birthday party for 80 guests, budget 80,000 BDT".
