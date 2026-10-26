---
title: AutoHub – Car Marketplace
order: 3
summary: A full-stack marketplace with accounts, listings and moderated approval.
tech: [Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Multer, JavaScript]
repo: https://github.com/asmitsaha5/cardealer
---

## Overview
AutoHub is a full-stack car marketplace. A browser frontend talks to a Node.js and Express REST API backed by MongoDB. Visitors can browse approved vehicles, and signed-in users can submit their own listings with a photo.

## What it does
- **Browse and search** approved listings by brand, model or location, and open a detail page with price, year, description and seller contact.
- **Accounts:** registration and login with passwords hashed using bcryptjs, and JWT tokens valid for seven days.
- **Sell a car:** authenticated users submit a listing through a multipart form with an image upload handled by Multer.
- **Moderation:** every new listing starts as `pending` and only `approved` listings appear in the public inventory.
- **Responsive UI** with a dark theme, mobile navigation and shared navbar and footer components.

## API
A REST API covers auth (`/auth/register`, `/auth/login`) and cars (list, get one, create, update, delete, approve). Protected routes expect a bearer token.

## What I'd improve next
- Restrict the approval route to admin roles.
- Add server-side validation and file-type and size limits for uploads.
- Move image storage to a cloud provider and make the API URL configurable.
- Persist contact messages through the backend instead of the browser.

## Note on running it
The backend needs a MongoDB connection and local environment variables, so there is no hosted demo. Setup steps are in the repository README.