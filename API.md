# API MyChemicalDiary  (with examples)

## Registration
Address: POST /api/auth/register

Send: {"username": "May", "password": "123I love Rock"} // what Farhad sends me

Response(201): {"id": "2361783912abbbdd", "username": "May"} // what I send to the user

### Errors:
  - 400 {"error": "Fill in both username and password"}
  - 409 {"error": "Username already taken"}

## Log In
Address: POST /api/auth/login

Send: {"username":"May", "password":"123I love Rock"}

Response(200): {"id":"2361783912abbbdd","username":"May"}

Cookie: sets an httpOnly cookie "token" (login pass, is valid for 7days)
Frontend: use credentials: include in fetch, so the cookie is sent back to me

### Errors:
  - 400 {error: "Fill in both username and password"}
  - 401 {error: "The username and password don't match"}

## Log Out
Address: POST /api/auth/logout

Send: nothing

Response(200): {"message":"Logged out"}

## Get all diary notes
Address: 
Send: {}
Response: {}


## Save a note in diary
Address:
Send: {}
Response: {}


## Get present(имеющиеся) tests
Address:
Send: {}
Response: {}


## Save test result and add a badge
Address:
Send: {}
Response: {}


## Get my profile
Address:
Send: {}
Response: {}

