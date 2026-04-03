#  Node.js Simple HTTP Server

This is a basic Node.js server that serves multiple HTML pages with proper routing, status codes, and error handling.

##  Features

* Serve multiple pages:

  * Home
* About
* Services
  * Contact
* Custom **404 Error Page**
* Proper **HTTP Status Codes** (200, 404, 500)
* Serves static CSS file
* Asynchronous file handling using `fs.readFile`
* Basic modular structure using a reusable function




##  Installation & Run

1. Install Node.js
2. Open terminal in project folder
3. Run server:

```
node app.js
```

4. Open browser:

```
http://localhost:3000
```

---

##  Routes

 Route     --  Description   
 ------------  ------------- 
  or /home -- Home Page    
 about    --  About Page    
services -- Services Page 
 contact --   Contact Page  

---

## Error Handling

* **404 Not Found** → For invalid routes
* **500 Internal Server Error** → If file fails to load
* **Port Error Handling** → Shows message if port is already in use

----------------------------------------------------

##  Notes

* Uses Node.js core modules (`http`, `fs`, `path`)
* No external libraries required
* Beginner-friendly project for learning backend basics


## Deploy Link 
https://originalmakedlaundrywave-vishal.netlify.app/

--------------------------------------------
-
##  Author

Vishal Kumar


---
-----------------------------------------------------
