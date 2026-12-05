# AutoZone - Auto Parts & Accessories

A frontend-only e-commerce website for auto parts, built with HTML, CSS and JavaScript.

| | |
|---|---|
| **Task ID** | WD-EC-006 |
| **Student Code** | DAS-EC-006 |
| **Industry** | Automotive |
| **Company** | Data Alcott Systems |
| **Internship** | Free Web Development Internship Online |
| **Task link** | https://www.freeinternships.in/blog/ |

## Links

- **Live website:** https://YOUR-USERNAME.github.io/autozone-auto-parts/
- **GitHub repository:** https://github.com/YOUR-USERNAME/autozone-auto-parts
- **YouTube demo:** https://www.youtube.com/watch?v=YOUR-VIDEO-ID

> Replace the `YOUR-...` parts with your real links before submitting.

## Project overview

AutoZone is an online store for engine parts, brakes and tires, lighting and electrical parts, and accessories. It simulates a real e-commerce site: browse parts, filter by vehicle, add to cart, check out, and track orders. There is no backend or database. All data is stored in JavaScript arrays and saved in the browser with `localStorage`.

## Pages

| Page | What it does |
|---|---|
| Home | Hero banner, vehicle finder, categories, top-rated parts, deals |
| Product listing | Grid of parts with search, filters and sorting |
| Product detail | Specifications, fit checker, quantity, add to cart, wishlist, related parts |
| Shopping cart | Quantity changes, remove items, subtotal, shipping, tax and total |
| Checkout | Shipping address, payment method, order summary, simulated payment |
| User account | Profile, order history with tracking, wishlist, saved vehicles |
| Login / Register | Simulated user authentication |
| About us | Company story, mission, team |
| Contact us | Address, phone, email, contact form |

## Features

**Core**
- Category-wise product display
- Product search
- Add to cart and quantity adjustment
- Price calculation (subtotal, shipping, 8% tax, total)
- Order summary and checkout process
- Simulated login and registration

**Bonus**
- Filters by category, brand, vehicle type and max price, plus sorting
- Wishlist
- Compatibility checker and vehicle selection
- Saved vehicles ("My vehicles")
- Related products
- Order tracking (simulated, advances every minute)
- Payment gateway simulation with card validation
- Cart, wishlist, accounts and orders saved with `localStorage`
- Responsive design with a hamburger menu
- Keyboard focus styles and reduced-motion support

## Technologies used

- **HTML5** for structure and semantic tags
- **CSS3** for styling (variables, Grid, Flexbox, media queries)
- **JavaScript (ES6)** for the cart, filters, hash-based page routing, forms and `localStorage`
- **Google Fonts** (Barlow and Barlow Condensed)

## Design

- Navy Blue `#1A3C5E`
- White `#FFFFFF`
- Red accent `#E63946`
- Look and feel: professional, rugged and trustworthy

## Folder structure

```
autozone-auto-parts/
├── index.html      # All pages (sections shown and hidden by the router)
├── style.css       # All styling and responsive rules
├── script.js       # Product data, cart, filters, checkout, account, routing
├── README.md       # Project documentation
├── images/         # Product photos and banners (optional)
└── screenshots/    # Screenshots for submission
```

## How it works

- **Products** are stored in the `products` array in `script.js`.
- **Pages:** each page is a `<section class="view">` in `index.html`. The router in `script.js` reads the URL hash (for example `#cart` or `#product/6`) and shows the matching section.
- **Cart, wishlist, users, orders and saved vehicles** are arrays saved with `localStorage`, so they survive a page refresh.
- **Login and payment are simulated.** Nothing is sent to a server, and no real charge is made.

## How to run locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/autozone-auto-parts.git
   ```
2. Open the folder and double-click `index.html`, or open it in VS Code and use the **Live Server** extension (right-click `index.html` → Open with Live Server).
3. No installation or build step is needed.

## Try it out

1. Add a few parts to the cart from the Shop page.
2. Open the cart and change quantities.
3. Click **Proceed to checkout** and create an account when asked.
4. Fill in the address and use a test card: `4242 4242 4242 4242`, expiry `12/30`, CVV `123`.
5. After placing the order, open **Account → Orders** to see the tracker.

## Screenshots

Add your screenshots to the `screenshots/` folder and update the file names below.

| Page | Screenshot |
|---|---|
| Home (desktop) | ![Home desktop](screenshots/home-desktop.png) |
| Home (mobile) | ![Home mobile](screenshots/home-mobile.png) |
| Product listing | ![Product listing](screenshots/product-listing.png) |
| Product detail | ![Product detail](screenshots/product-detail.png) |
| Cart | ![Cart](screenshots/cart.png) |
| Checkout | ![Checkout](screenshots/checkout.png) |
| Account | ![Account](screenshots/account.png) |

## Learning outcomes

- Structuring a multi-page site with semantic HTML
- Responsive layouts with CSS Grid, Flexbox and media queries
- Managing data with JavaScript arrays and objects
- Building a cart: add, remove, quantity and totals
- Filtering, searching and sorting data
- Saving data with `localStorage`
- Form validation and simulated authentication
- Using Git and GitHub with regular commits, and deploying with GitHub Pages

## Challenges faced

- Keeping the cart in sync across the product, cart and checkout pages
- Making the layout work on small screens, especially the navbar and cart rows
- Combining several filters at the same time
- Keeping data after a refresh without a database

## Future improvements

- Real product photos
- A real backend and a real payment gateway
- Customer reviews and ratings
- Discount coupons

## Author

- **Name:** YOUR NAME
- **Student Code:** DAS-EC-006
- **GitHub:** https://github.com/YOUR-USERNAME

## Submission

Submitted as part of the Free Web Development Internship Online by Data Alcott Systems.
Task link: https://www.freeinternships.in/blog/