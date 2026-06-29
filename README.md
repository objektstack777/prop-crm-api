# PROP CRM API

**Prop CRM v0.1 – Internal Property Listing Management API**

## Description

PROP CRM API is a RESTful backend application developed using **Node.js**, **Express.js**, and **MongoDB Atlas**. It provides CRUD (Create, Read, Update, Delete) functionality for managing property records through RESTful API endpoints.

## Features

* Create Property (POST)
* Read Property (GET)
* Update Property (PUT)
* Delete Property (DELETE)
* MongoDB Atlas Cloud Database Integration
* RESTful API Architecture

## Technology Stack

* Node.js
* Express.js
* MongoDB Atlas
* JavaScript (ES6)
* Nodemon
* dotenv
* ARC (API Testing)

## Project Structure

```text
prop-crm-api/
├── config/
├── controllers/
├── middleware/
├── routes/
├── docs/
├── server.js
├── package.json
├── README.md
└── .gitignore
```

## API Endpoints

| Method | Endpoint        | Description                 |
| ------ | --------------- | --------------------------- |
| GET    | /properties     | Retrieve all properties     |
| POST   | /properties     | Create a new property       |
| PUT    | /properties/:id | Update an existing property |
| DELETE | /properties/:id | Delete a property           |

## Author

Keli Erdene Siachen
