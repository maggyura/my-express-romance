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

## Delete a note in diary
Address: DELETE /api/diary/:id

Send: {"_id":"273...", "userId": "6327323..."}
>_id is a diary note id

Response(200): {"message":"Note deleted"}

### Errors:
  - 400 {"error": "Wrong id"}
  - 401 {"error": "Not logged in"}
  - 404 {"error": "Note not found"}

## Get my profile (needs login)
Address: GET /api/profile

Send: nothing

Response(200): {"username":"May","avatar": null, "badges":["MBTI":"ISFP","Enneagram":"4"]}
>Avatar is an object. It is null if the user have not created yet. If it's not created yet => Show the avatar creation screen after the registration

### Errors:
  - 401 {"error": "Not logged in"}
  - 404 {"error": "User not found"}

## Save my avatar / Create (Either way it just replaces the value of null in the db)
Address: PUT /api/profile/avatar

Send: {"avatar": 
        {"hairType": "short", "hairColor": "black", "eyeColor": "gre    en", "сloakColor": "red"}
      }
>Frontend will have to define the layers positions and how avatar behaves for each emotion
>Layers: back hair(if exists) -> body -> cloak -> eyes -> front hair

Response(200):{"avatar": 
        {"hairType": "short", "hairColor": "black", "eyeColor": "green", "cloakColor": "red"}
      }

### Errors:
  - 400 {"error": "No avatar"}
  - 401 {"error": "Not logged in"}


## Save test result and add a badge
Address: POST /api/badges

Send: {"badge":
            "MBTI": "ISFP"}

Response: {"badges": ["MBTI: ISFP", "Enneagram: 4"]}
>User's full list of badges

### Errors:
- 400 {"error": "No badge"}
- 401 {"error": "Not logged in"}


