# Requirements

## Functional requirements

### Accounts and login

- **FR-01** The system shall allow a visitor to register an account with their full name, username, email address, role and password.
- **FR-02** The system shall allow registered users to log in with their email address and password.
- **FR-03** The system shall allow a user who has forgotten their password to reset it through a link sent to their email address.

### Cars

- **FR-04** The system shall allow a seller to add a car with the following details: make, model, year, colour, mileage (km), condition, description, estimated value and photos.
  - **Constraint:** At least 50 photos are required.
- **FR-05** The system shall show a short explanation of each condition level (_Excellent_, _Good_, _Fair_, _Poor_).
<!-- - **FR-XX** The system shall accept a description of at least 10,000 characters and keep paragraphs and line breaks when the text is pasted from a word processor. -->
- **FR-06** The system shall allow a seller to edit the details of their own cars.
- **FR-07** The system shall show a seller an overview of all their own cars and auctions with their corresponding properties.
- **FR-08** The system shall allow a seller to delete their own car.
  - **Constraint:** A car with a pending or active auction cannot be deleted.
  - **Note:** If a car is deleted, all the ended auctions of that car will be deleted too.
- **FR-09** The system shall show the seller their cars with all there properties.
  - **Note:** Auction details must be clearly visible. Details matter a lot.

### Creating and ending auctions

- **FR-10** The system shall let a seller create an auction from one of the cars in their account, with a minimum bid, a reserve and an end date.
  - **Constraint:** The start date must not be in the past.
  - **Constraint:** The end date must be at least 3 days after the start date.
  - **Constraint:** The reserve price must not be lower than the starting price.
  - **Constraint:** A car can have at most one pending or active auction at a time.
- **FR-11** The system shall explain the difference between the starting price and the reserve price.
- **FR-12** When an auction ends, the system shall mark the car as sold to the highest bidder.

### Browsing auctions

- **FR-13** The system shall show an overview of auctions with, for each auction: the main photo, make, model, year, condition, current highest bid, status and end date and time. Visitors can view this without logging in.
- **FR-14** The system shall let users filter cars on make, name, colour, model, year and condition.
- **FR-15** The system shall keep the selected filters when the user opens an auction and goes back to the overview.
- **FR-16** The system shall show a detail page for each auction with: all car details, all photos, the full description, the status in words, the starting price, the current highest bid, the number of bids, and the start and end date and time.
- **FR-17** The system shall show the bid history of each auction: the amount and the date and time of every bid, without showing who placed it.
- **FR-18** The system shall keep ended auctions viewable, including their bid history and their outcome.

### Bidding

- **FR-19** The system shall allow a logged-in buyer to place a bid on an active auction.
  - **Constraint:** The bid must be higher than the current highest bid. If there are no bids yet, the bid must be at least the starting price.
- **FR-20** The system shall show a buyer an overview of the auctions they have bid on.

### Admin

- **FR-21** The system shall allow staff to view all users, all cars and all auctions (of every status).
- **FR-22** The system shall allow staff to search for users by name or email, for cars by make, model or seller, and for auctions by car or seller.
- **FR-23** The system shall allow staff to change the status of an auction.
  - **Constraint:** This must only be possible when changing from pending back to active.
- **FR-24** The system shall allow staff to change the start and end date of a pending auction.
- **FR-25** Before staff cancel an auction, change its status, or delete a car or account, the system shall ask for confirmation and show exactly what will be affected: the make, model and year of the car, the seller's name, the auction's start and end date, the current highest bid and the number of bids.
- **FR-26** The system shall allow the admin to remove a car listing.
  - **Constraint:** This should only happen if the auction is fraudulent.
- **FR-27** The system shall show the CEO an overview of all auctions.
- **FR-28** The website shall be available in Dutch and English.

---

## Non-functional requirements

### Architecture and technology

- **NFR-01** The frontend shall be built with SvelteKit and TypeScript.
- **NFR-02** The backend services shall be built with Node.js 24, TypeScript, Express.js and Prisma.
- **NFR-03** The backend shall consist of separate services.
- **NFR-04** The system shall use a server based database like PostgreSQL.

### Security

- **NFR-05** The system shall use signed JWT tokens for authentication that expire after 7 days.
- **NFR-07** The system shall safely handle user data.
- **NFR-08** The system shall validate the bid a user puts in.

### Performance and capacity

- **NFR-09** When a user deletes a car, the system shall show that it is working within 1 second and shall show the result (deleted, or not deleted with the reason) within 5 seconds.
- **NFR-10** The system shall support at least 3,000 registered users and 100 auctions per month.

### Availability and reliability

- **NFR-11** The database will have a flag to indicate if a car is deleted or not.
- **NFR-12** If the auction service does not answer the deletion check within 5 seconds, the catalog service shall delete the car anyway and log a warning with the car's ID and the time, so staff can follow it up manually.
- **NFR-13** The platform shall be available at least 99% of the time per calendar month.
- **NFR-14** When a description is added to a car, the system should immediately store it in the database.

### Usability and accessibility

- **NFR-15** The system must never show information with colour alone.
- **NFR-16** The system must be able to work from a phone.
- **NFR-17** Error messages must be in simple language and explain what went wrong.

### Look and feel
- **NFR-18** The website must look professional, polished, calm, not attention-grabbing and trustworthy.
- **NFR-19** The website must have a personal element.
- **NFR-19** The admin environment must closely resemble excel.
