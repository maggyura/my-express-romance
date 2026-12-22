// imports supertest module, index.js app
const supertest = require('supertest');
const app = require('../src/index');
//pw1 test
describe('GET /', ()=>{ //sending GET request to '/' route
    test('should respond with status code 200 and render an html file `main.html`',async ()=> {

            const response = await supertest(app).get('/');
            console.log(`status code is ${response.statusCode}`);
            expect(response.statusCode).toBe(200); //Basically assert status code is 200
            expect(response.headers['content-type']).toMatch("html"); //expects html as a type of a file sent in a header of the packet


        }
    )
});

//test for /api/health
describe('GET /api/health', ()=>{
    test('should respond with status ok',async ()=>{
        const response = await supertest(app).get('/api/health');

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({
            status: 'ok'
        });
    });
});


//1) testing diary without login(cookie)
describe('Diary without login', ()=>{

    //GET request
    test('GET /api/diary should return error 401', async()=>{
        const response = await supertest(app).get('/api/diary');
        // Opening /api/diary without cookie and browser

         expect(response.statusCode).toBe(401);
         expect(response.body).toEqual({
            error: "Not logged in"
        });
    });


    //POST request
    test('POST /api/diary should return 401', async()=>{
        const response = await supertest(app).post('/api/diary').send({
            mood: 'joy',
            text: 'hello world'
        });

        expect(response.statusCode).toBe(401);
    });


    //PUT request
    test('PUT /api/diary/:id should return 401', async()=>{
       const response = await supertest(app).put('/api/diary/123').send({
           text: 'smth'
       });
        expect(response.statusCode).toBe(401);

    });

    //DELETE request
    test('DELETE /api/diary/:id should return 401', async()=>{
        const response = await supertest(app).delete('/api/diary/123');

        expect(response.statusCode).toBe(401);
    });
});


//2) testing Diary with fake cookie
describe('Diary with fake cookie', ()=>{
    // GET
    test('GET /api/diary should return 401', async()=>{
        const response = await supertest(app).get('/api/diary').set('Cookie', 'token=DefinitelyNotFakeToken');
        expect(response.statusCode).toBe(401);
    });
    // One request is enough because the above tests confirm the presence of requireAuth for every request
});

//3) Profile with no cookie/login
describe('Profile without cookie', ()=>{
   test('GET /api/profile should return 401', async()=>{
       const response = await supertest(app).get('/api/profile');
       expect(response.statusCode).toBe(401);
   })
});

//4) Registration/Login with empty fields & Logging out without issues
describe('Auth', ()=>{
    //register
    test('POST /api/auth/register should give 400', async ()=>{
        const response = await supertest(app).post('/api/auth/register').send({
            username: '',
            password: ''
        });
        expect(response.statusCode).toBe(400);
    });
    //login
    test('POST /api/auth/login should give 400', async()=>{
        const response = await supertest(app).post('/api/auth/login').send({
            username: '',
            password: ''
        });
        expect(response.statusCode).toBe(400);
    });

    //successful logout
    test('POST /api/auth/logout should give 200', async ()=>{
        const response = await supertest(app).post('/api/auth/logout');
        expect(response.statusCode).toBe(200);
    })

});




