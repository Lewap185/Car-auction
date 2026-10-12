# Requirements

## Functional requirements

### Accounts

- **FR-01** The system shall allow users to create an account with their full name, username, profession, password and email.

### Cars and auctions (seller)

- **FR-02** The system shall let a seller add their car's name, description, history, photos, colour, model, year and condition, so that it appears in the user's account.
  - **Note:** Auction details must be clearly visible. Details matter a lot.
- **FR-03** The system shall let a seller create an auction from one of the cars in their account, with a minimum bid, a reserve and an end date.
  - **Constraint:** The end date must be at least 3 days after the start date.
- **FR-04** The system shall allow sellers to view all their cars and auctions.
- **FR-05** Once an auction has been created, it shall only be removed with the administrator's approval.

### Browsing and bidding

- **FR-06** The system shall let viewers see all auctions currently in the system, showing each car's make, name, colour, model, year, photo and condition.
- **FR-07** The system shall let users filter cars on make, name, colour, model, year and condition.
- **FR-08** The system shall let users click on a car to view its name, description, history, photos, colour, model, year, condition, bid history, current bid amount, start date, end date and time remaining.
  - **Note:** The system shall clearly explain what the different conditions mean.
- **FR-09** The system shall allow a user to place a bid on a car if and only if the end date has not been reached.
  - **Constraint:** The bid must be higher than the current highest bid.
- **FR-10** When an auction reaches its end date without the reserve price being met, the car shall not be sold and the auction shall immediately move from active to closed.
- **FR-11** The system shall allow users to view all users with their name, role, number of bids and number of auctions.

### Administrator

- **FR-12** The system shall allow the administrator to delete auctions and to delete fraudulent accounts.
  - **Constraint:** When a user or administrator wants to delete a car, the system must check whether the car has open auctions.
- **FR-13** The system shall show a confirmation asking whether the administrator is sure they want to delete an account, car or auction.
- **FR-14** The system shall let the administrator change the end date of an auction.
- **FR-15** The system shall allow the administrator to view all current users.
- **FR-16** The system shall allow the administrator to view all current cars.
- **FR-17** The system shall allow the administrator to view all current auctions and all closed auctions.
- **FR-18** The system shall allow the administrator to search for specific users by name or email.
- **FR-19** The system shall allow the administrator to search for cars by make, name or brand.
- **FR-20** The system shall allow the administrator to move an auction from pending back to active by changing the end date.
  - **Constraint:** The administrator must not be able to move an auction from closed to active or pending.

---

## Non-functional requirements

### Technology

- **NFR-01** The frontend shall be built with Svelte.
- **NFR-02** The backend shall be built with Prisma, Express.js, TypeScript and _[TODO: complete]_.
- **NFR-03** The system shall use JWT tokens for authentication.

### Performance

- **NFR-04** When a bid is placed, the system shall update the status immediately without a page refresh.
- **NFR-05** Updating the system status shall take no more than 5 seconds. _[TODO: complete]_
- **NFR-06** The system shall check within 4 seconds whether a car can be deleted.
- **NFR-07** The system shall delete the car anyway if it has to wait more than 5 seconds for a response.

### Usability and design

- **NFR-08** The website must look professional, polished, calm, not attention-grabbing and trustworthy.
- **NFR-09** The website must work on phones, tablets and PCs.
- **NFR-10** The system must be very easy to use.
- **NFR-11** When creating or viewing an auction, the definition of the reserve must be clearly visible and explained.
- **NFR-12** The description of a car shall be clearly visible.
- **NFR-13** Error messages must be clear and straight to the point.
- **NFR-14** The administrator page must have a layout closely resembling Excel.

### Reliability and security

- **NFR-15** The system shall be highly reliable. Data integrity must be exceptional.
- **NFR-16** When a description is added to a car, the system should immediately store it in the database.
- **NFR-17** The system shall not allow users to view other people's pages.