# Campus Connect - Frontend

| | |
|---|---|
| **Names** | Iradukunda Arsene |
| **Student ID** | 27206 |
| **Project name** | Campus Connect |
| **Course** | Web Technology and Internet, AUCA (final exam, individual work) |
| **Backend repository** | https://github.com/Arsene-ira/campus-connect |
| **Frontend repository** | https://github.com/Arsene-ira/campus-connect-frontend |

Campus Connect is a campus marketplace where students order services (food delivery, printing, laundry, bike repair, ...) from vendors who operate on campus kiosks. This repository is the **React frontend**. It talks to the Spring Boot REST API in the backend repository above.

## Tech stack

- React (JavaScript) with Vite
- React Router (`react-router`) for pages and navigation
- Axios for all HTTP calls
- Plain CSS (`src/index.css`)

The backend uses Java 21, Spring Boot, Spring Data JPA and PostgreSQL.

## What the application does

| Req. | Feature |
|---|---|
| R1 | One Axios instance (`src/api/api.js`) and one service file per resource in `src/services/`. No page contains a URL. |
| R2 | Menu with Home, Students, Vendors, Service types, Kiosks and Service orders; active link highlighted; 404 page for unknown addresses. |
| R3 | Service types: list, add, edit, delete. |
| R4 | Kiosks: list, add, edit, delete, and a "Free kiosks" button. |
| R5 | Students: list, add, edit, delete. |
| R6 | Students: search by last name (case-insensitive). |
| R7 | Vendors: list with kiosk and service types, add, edit, delete. |
| R8 | One vendor page with its details and its students. |
| R9 | On the vendor page: add a service type and change the kiosk. |
| R10 | Service orders list with a status filter and coloured statuses. |
| R11 | Create a service order (student and vendor chosen from lists). |
| R12 | Status buttons (ACCEPTED, DECLINED, DELIVERED) and delete. |
| R13 | One service order page with a review form for DELIVERED orders. |
| R14 | Service review history of one student, with delete. |
| B1 | Home page shows the number of students, vendors, free kiosks and orders per status. |
| B2 | Service orders between two dates (From / To / Show). |

Every action shows the message sent by the server: **green** when it worked, **red** when the server refused it. If the backend is not running, the page shows "Cannot reach the server. Is Spring Boot running?".

## Pages and addresses

| Address | Page |
|---|---|
| `/` | Home (counts) |
| `/students` | Students, search, History link |
| `/students/:studentNumber/service-reviews` | Service review history of a student |
| `/vendors` | Vendors |
| `/vendors/:id` | One vendor |
| `/service-types` | Service types |
| `/kiosks` | Kiosks |
| `/service-orders` | Service orders, status filter, date period |
| `/service-orders/new` | New service order |
| `/service-orders/:id` | One service order and its review form |
| any other address | 404 page |

## Requirements before you start

- **Node.js 20.19 or newer** and npm
- **Java 21** and Maven (or the Maven wrapper included in the backend)
- **PostgreSQL** (the backend expects a database called `campus_connect` on port 5432)
- **Git**

## How to run the two applications

The backend must be running **before** you open the frontend.

### 1. Start PostgreSQL and create the database

Start the PostgreSQL service, then create an empty database:

```sql
CREATE DATABASE campus_connect;
```

### 2. Run the backend

```bash
git clone https://github.com/Arsene-ira/campus-connect.git
cd campus-connect
```

Open `src/main/resources/application.properties` and put your own PostgreSQL password:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/campus_connect
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```

Start the API:

```bash
./mvnw spring-boot:run
```

(On Windows use `mvnw.cmd spring-boot:run`, or `mvn spring-boot:run`.)

The API listens on **http://localhost:8080**. Hibernate creates the tables automatically on the first start.

The backend contains a `CorsConfig` class that allows requests from `http://localhost:5173`. Without it the browser blocks the frontend.

**Seed data.** The tables start empty. Enter the data through the save endpoints, in this order: service types, kiosks, vendors, students, service orders. The backend repository contains a Postman collection (`campus-connect-midterm.postman_collection.json`) with ready-made requests. Quick check in a browser: http://localhost:8080/api/service-types/all should return a list.

### 3. Run the frontend

In a second terminal:

```bash
git clone https://github.com/Arsene-ira/campus-connect-frontend.git
cd campus-connect-frontend
npm install
npm run dev
```

Open **http://localhost:5173** in the browser.

## Project structure

```
src/
  api/
    api.js                    Axios instance (base URL) and readError()
  services/
    serviceTypeService.js     /api/service-types
    kioskService.js           /api/kiosks
    studentService.js         /api/students
    vendorService.js          /api/vendors
    serviceOrderService.js    /api/service-orders
    serviceReviewService.js   /api/service-reviews
  components/
    Layout.jsx                Menu and page area shared by all pages
  pages/
    HomePage.jsx
    ServiceTypePage.jsx
    KioskPage.jsx
    StudentPage.jsx
    StudentHistoryPage.jsx
    VendorPage.jsx
    VendorDetailPage.jsx
    ServiceOrderPage.jsx
    ServiceOrderFormPage.jsx
    ServiceOrderDetailPage.jsx
    NotFoundPage.jsx
  App.jsx                     Routes
  main.jsx                    Entry point with BrowserRouter
  index.css                   Styles
```

The backend address is written once, in `src/api/api.js` (`http://localhost:8080/api`). To use another address, change only that file.

## Business rules enforced by the backend

The frontend shows these messages in red when the server refuses an action:

- A service order date cannot be in the past.
- A vendor cannot have two service orders on the same date.
- A vendor cannot get the same service type twice.
- Status moves only as REQUESTED to ACCEPTED or DECLINED, and ACCEPTED to DELIVERED or DECLINED.
- A service review can only be written for a DELIVERED service order.
- A service order that has service reviews cannot be deleted until the reviews are deleted.

## Troubleshooting

| Problem | What to check |
|---|---|
| "Cannot reach the server. Is Spring Boot running?" | The backend is not running, or it is not on port 8080. |
| Pages are empty or the browser console shows a CORS error | `CorsConfig` is missing in the backend, or the frontend is not opened on `http://localhost:5173`. |
| Backend fails to start | PostgreSQL is not running, the database `campus_connect` does not exist, or the password in `application.properties` is wrong. |
| `npm run dev` fails | Run `npm install` first and use Node.js 20.19 or newer. |
| Lists are empty | The database has no data yet. Add it with the Postman collection or from the pages themselves. |

## Author

Iradukunda Arsene, student ID 27206, Adventist University of Central Africa (AUCA).
