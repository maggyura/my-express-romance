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

>Cookie: sets an httpOnly cookie "token" (login pass, is valid for 7days)
>Frontend: use credentials: include in fetch, so the cookie is sent back to me

### Errors:
  - 400 {"error": "Fill in both username and password"}
  - 401 {"error": "The username and password don't match"}

## Log Out
Address: POST /api/auth/logout

Send: nothing

Response(200): {"message":"Logged out"}

## Get all diary notes
Address: GET /api/diary

Send: nothing

Response(200): [{"_id":"6321789323..", "date": "2026-12-20",
            "mood": "joy", "text": "I love Michael Jackson" },
            . . . ]

### Errors:
  - 401 {error: "Not logged in"}
Newest notes first. Empty list [] if there are no notes yet.

## Save a note in diary
Address: POST /api/diary

Send: {"mood":"joy","text":"I love Michael Jackson"}

>Moods: 
    enum: ['joy','sadness','indifference','anxiety','anger','calm']

Response(201): {"userId":"6321789323..", "date":"2026-12-20",
                "mood":"joy","text":"I love Michael Jackson"}

### Errors:
  - 400:{ "error": "Fill in mood and text" }
  - 400: {"error": "Wrong mood"}

## Edit a note in diary
Address: PUT /api/diary/:id
>:id is the _id of the note (from GET /api/diary)

Send: {"mood": "sadness", "text":"I'm burnt out from Ufaz"}
>Both are optional, send only what was really changed, the date stays the same

Response(200): {"_id":"253617389123..", "userId":"6327323...",
                "date":"2026-12-21", "mood":"sadness", "text":"I'm burnt out from Ufaz"}

### Errors:
  - 400 {"error": "Wrong mood or id"}
  - 401 {"error": "Not logged in"}
  - 404 {"error": "Note not found"}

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

