# EcoShopper
VI group project for EcoShopper website

## Documentation Below
## 1. Description of Project (Website)
- Functional Shopping website for clothes which includes products (clothing), Basket for purchase, order history of purchased products in fashion of being eco friendly for materials as a fundraiser for charity and supports with animal care.



## 2. Purpose of Project (Website)
- The main purpose of the project being a website is a shopping website that with orders, where it is a donation to charity where the products are eco friendly - based on environmental animal care. Meaning the clothing  materials are environmentally friendly.



## 3. Main Features
- Shopping basket - includes order total, item list, order type (Delivery or pickup), and payment method with items being removable
- Payment Methods - (fake) card
- Database - product grid - Shopping catalogue
- Order History - contains date of order placed, status of order, order number, item list, collection method and order total with the option to cancel the order
  



## 4. Technical Requirements
- Programming Language - Python
- npm & node.js
- Version control: GitHub
- Development environment: Google Colab/Code editors e.g visual code studio / or WSL with Ubantu etc
- Web Browser - vercel - for deployment of website



## 5. Installation Instructions
- Install python programming language
- download or duplicate GitHub repository
- Open folder for project

- Visual Studio, or WSL with Ubantu
- Install npm & node.js & python
- cd into frontend
- run npm install
- run npm run dev or for WSL use code .
- Follow link (It is a local host on your machine not actual web) e.g: (http://localhost:5173)
- Run web application


## 6. Running the Application
- Using Vercel as deployment for website after getting link either actual link or test link


## 7. How to Use the Application
- Application is similar to shopping websites so user is immediately at the catalogue of the store where they are shown the items available for purchase
- User directed to the add to basket button where items selected by the user are then added to basket
- Click on basket and you are brought to the basket webpage where you with see the items selected previously and the order total
- after order is purchased, user can look on purchase history for more details about the delivery and status of the products



## 8. Project Files
- frontend - folder that contains all code for F-end development files for website
- README.md - The project documentation
- package-lock.json
  
- Frontend - folder:
- .gitignore
- .oxlintrc
- index.html
- package-lock.json
- package.json
- vercel.json
- vite.config.js

- Public folder: - contains images
- favicon.svg
- icons.svg
- stock.csv

- src - folder
- assets
- components
- pages
- app.jsx
- index.css
- main.jsx

- pages - folder:
- Basket.jsx - shopping basket webpage
- OrderHistory.jsx - Item order history for purchased items
- Products.jsx - catalog of items for sale

- components - folder
- Footer.jsx - Footer for webpage
- Header.jsx - Header for webpage

- assets - folder - contains image assets for products

## 9. Deployment
- Website to be hosted Hosted on Vercel due to csv files not being on streamlit
- Link to deployed site: "[https://ecoshopper-gilt.vercel.app/](https://ecoshopper-gilt.vercel.app/)"



## 10. Limitations
- Time - smooth things out and possibly add more and detailed features (e.g: Account Logins) and more products



## 11. Future Improvements
- Possibility to add user accounts for the website witch stores their data and purchase history to them



## 12. Maintenance
- Update any python libraries if needed but should keep them up to date
- Fix any reported errors found by testers
- Always commit application updates via GitHub
- Fix/Test New features before full deployment


