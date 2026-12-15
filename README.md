# Campus 'Blackmarket'

**Live Website:** PLACEHOLDER

## Project Description
Campus 'Blackmarket' is a dark-themed student exchange and thrift storefront built for the **EE-109203 (Applications of ICT)** semester project at the Institute of Space Technology (Fall 2026). Styled with a textured charcoal interface, the platform lets students list, browse, and request secondhand campus essentials—including scientific calculators, lab coats, past-paper bundles, electronics, and late-night snacks(and maybe some leaked papers ;) ).

The site is built using vanilla HTML5, CSS3, and JavaScript without external CSS frameworks, and is managed and hosted via GitHub Projects and GitHub Pages.

## Group Members

| Name | Roll Number | Role & Responsibilities |
| :--- | :--- | :--- |
| **Fahad Hassan** | 260401039 | Group Leader — Repository setup, textured charcoal CSS, JS table filters & form validation, GitHub Pages deployment |
| **Muhammad Bilal** | 260401097 | Home page (`index.html`) and Order/Listing form (`order.html`) |
| **Sarah Maryam** | 260401015 | Campus Drop-Zones page (`dropzones.html`), visual assets, and project report |

## Site Pages & Features
* **Home (`index.html`):** Store introduction, featured student listings, navigation menu, and group roster.
* **Catalog (`assets/pages/catalog.html`):** Structured inventory table with live JavaScript keyword search, category filters, and price sorting.
* **Place Order / Post Item (`assets/pages/order.html`):** Interactive buy/sell request form with JavaScript input validation and an instant confirmation receipt.
* **Campus Drop-Zones (`assets/pages/drops.html`):** Safe on-campus meetup locations, exchange rules, and student trading guidelines.

## Folder Structure
```text
campus-blackmarket/
├── index.html
├── README.md
└── assets/
    ├── style/
    │   └── style.css
    ├── js/
    │   └── app.js
    ├── pages/
    │   ├── catalog.html
    │   ├── order.html
    │   └── drops.html
    └── images/