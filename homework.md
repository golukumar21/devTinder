- Create a repository
- Initialize the repository
- node_modules, package.json, package-lock.json
- Install express
- Create a server
- Listen to port 7777
- Write request handlers for /test, /hello
- Install nodemon and update the scripts inside package.json
- What are dependencies
- What is the use of "-g" while npm install
- Difference between caret and tilde (^ vs ~)

- initialize git
- .gitognore
- Create a remote repo on github
- Play with routes and route extensions ex: /hello, /, /hello/2, / xyz
- Order of the routes matter a lot
- Install Postman app and make a workspace/collection > test API call
- Write logic to handle GET, POST, PATCH, PUT, DELETE and test them on postman
- Explore routing and use of >, +, (), \* in the routes
- use of regex in routes /a/ , /.fly$/
- Reading the query params in the routes
- Reading the dynamic routes

- Multiple Route Handlers - Play with the code
- next()
- next function and error along with res.send()
- app.use("/route", rH, [rH2, rH3], rH4, rH5);
- What is a Middleware? Why do we need it
- How express JS basically handles request behind the scenes
- Difference between app.use and app.all
- Write a dummy auth middleware for admin
- Write a dummy auth middleware for all user routes expcept /user/login
- Error Handling using a app.use("/", (err, req, res, next) => {});

- Create a free cluster on MongoDB official website (Mongo Atlas)
- Install mongoose library
- Connect your application to the Database "Connection-url/devTinder"
- Call the connectDB function and connect to the Database before starting your application on port 7777
- Create a userSchema & userModel
- Create a POST /signup API to add data to database
- Push some documents using API call from postman
- Error Handling using try, catch

- JS Object vs JSON (difference)
- Add the express.json middleware to your app
- Make your signup API dynamic to receive data from the end user
- User.findOne with duplicate email ids, which object will be returned
- API - Get user by email
- API - Feed API - GET /feed -get all the users from the database
- API - Get user by ID
- Create a delete user API
- Difference between PATCH & PUT
- API - Update a user
- Explore the mongoose Documentation for Model methods
- What are the options in Model.findOneAndUpdate, explore more about it
- API - Update the user with email Id

- Explore schema type options from the documentation
- add required, unique, lowercase, min, minLength, trim
- Add default
- Create a custom validate function for gender
- Improve the DB Schema - PUT all appropriate validations on each field in schema
- Add timestamps to the userSchema
- API level validation on Patch request & signup post api
- Data Sanitizaing: Add API validation for each field
- Install validator
- Explore validator library functions and use validator functions for password, email, photoUrl
- NEVER TRUST req.body

- Validate data in Signup API
- Install bcrypt library npm
- Create a PasswordHas using bcrypt.has & save the user with encrypted password
- Create login API
- Compare passwords and throw errors if email or password is invalid

- install cookie-parser
- just send a dummy cookie to user
- create GET /profile API and check if you get the cookie back
- install jsonwebtokem
- In login API, after email and password validation, create a JWT token and send it to the user inside cookies
- read the cookies inside your profile API and find the logged in user
- userAuth Middleware
- Add the userAuth Middleware in profile API and a new sendCOnnectionRequest API
- Set the expiry of JWT token and cookies to 7 days
- Create userSchema method to getJWT()
- Create userSchema method to comparepassword(passwordInputByUser)

- Explore tinder APIs
- Create a list of all APIs you can think of in Dev Tinder
- Group multiple routes under respective routers
- Read documentation for express.Router
- Create routes folder for managing auth, profile, request routers
- create authRouter, profileRouter, requestRouter
- Import these routers in app.js
- Create POST /logout API
- Create PATCH /profile/edit
- Create PATCH /profile/password API => Forgot password API
- Make sure you validate all data in every POST, PATCH APIs

- Create Connection Request Schema
- Send Connection Request API
- Proper validation of data
- Think about ALL corner cases
- $or query $and query in mongoose - Read more about mongoDB queries: https://www.mongodb.com/docs/manual/reference/mql/query-predicates/
- schema.pre("save") function

- Read more about indexes in MongoDB
- Why do we need index in DB?
- What re the advantages and disadvantages or creating indexes?
- Read this aeticle about compound index - https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/
- ALWAYS THINK ABOUT CORNER CASES

- Write code with proper validations for POST /request/review/:status/:requestId
- Thought process - POST vs GET
- Read about ref and populate https://mongoosejs.com/docs/populate.html
- Create a GET /user/requests/received with all the checks
- Create a GET /user/connections

- Logic for GET /feed API
- Explore the $nin, $and #ne and other query operators

NOES for pagination
/feed?page=1&limit=10 => first 10 users 1-10 => .skip(0) & .limit(10)

/feed?page=1&limit=10 => first 10 users 11-20 => .skip(10) & .limit(10)

/feed?page=1&limit=10 => first 10 users 21-30 => .skip(20) & .limit(10)
