# Campus 'Blackmarket'

**Live Website:** https://fahad-ha3san.github.io/Semester-Project/

## Project Description
Campus 'Blackmarket' is a dark-themed student exchange and thrift storefront built for the **EE-109203 (Applications of ICT)** semester project at the Institute of Space Technology (Fall 2026). Styled with a textured charcoal interface, the platform lets students list, browse, and request secondhand campus essentials—including scientific calculators, lab coats, past-paper bundles, electronics, and late-night snacks(and maybe some leaked papers ;) ).

The site is built using vanilla HTML5, CSS3, and JavaScript without external CSS frameworks, and is managed and hosted via GitHub Projects and GitHub Pages.

## Group Members & Responsibilities

| Name | Roll Number | Role | Responsibilities |
| :--- | :--- | :--- | :--- |
| **Fahad Hassan** | 260401039 | Group Leader | Repository and GitHub Pages setup, shared stylesheet and navigation, home page, catalog search/filter/sort JavaScript, project report |
| **Muhammad Bilal** | 260401097 | Member | Catalog table markup, Campus Drop-Zones page, "Deal of the Day" banner |
| **Sarah Maryam** | 260401015 | Member | Order/Listing form page, form validation, confirmation banner |

### Fahad Hassan (Group Leader)
- Created the repository, added collaborators and enabled GitHub Pages
- Built the shared stylesheet (`style.css`) and the navigation menu used on every page
- Built the home page (`index.html`): introduction, featured listings and group roster
- Implemented interactive JavaScript features in `app.js` (catalog search/filter/sort, drop-zone switching, order form validation and live preview)
- Maintains the GitHub Project Board and compiled the final project report

### Muhammad Bilal
- Built the inventory table in `catalog.html` (headers, rows, categories and prices)
- Built the Campus Drop-Zones page (`drops.html`): meetup locations, exchange rules and trading guidelines
- Built the animated "Deal of the Day" banner in `index.html` and `style.css`

### Sarah Maryam
- Built the Buy/Sell request form (`order.html`): item details, student name, email, roll number, category/condition/zone dropdowns, and post/order mode toggle
- Contributed to the form validation flow, live manifest preview, and confirmation banner in `app.js`

## Site Pages & Features
* **Home (`index.html`):** Store introduction, featured student listings, navigation menu and group roster.
* **Catalog (`assets/pages/catalog.html`):** Structured inventory table with live JavaScript keyword search, category filters and price sorting.
* **Place Order / Post Item (`assets/pages/order.html`):** Buy/sell request form with JavaScript validation and an instant confirmation receipt.
* **Campus Drop-Zones (`assets/pages/drops.html`):** Safe on-campus meetup locations, exchange rules and trading guidelines.

## Workflow
- Each member works on their own branch and merges into `main` through a pull request
- Every task is tracked as an issue on the public GitHub Project Board, assigned to the responsible member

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