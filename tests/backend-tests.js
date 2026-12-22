const { hashPassword } = require('../src/security/password');

process.env.DIARY_ENCRYPTION_KEY = 'a'.repeat(64);
process.env.JWT_SECRET = 'test-secret-key';

const mockUser = {
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn()
};

jest.mock('../src/models/User', () => mockUser);

jest.mock('../src/models/DiaryEntry', () => ({
    create: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    deleteOne: jest.fn()
}));

const DiaryEntry = require('../src/models/DiaryEntry');

const request = require('supertest');
const app = require('../src/index');

describe('Registration tests',() =>{

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('registers a new user successfully', async () => {

        mockUser.findOne.mockResolvedValue(null);

        mockUser.create.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser'
        });

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                password: 'Password123'
            });

        expect(response.status).toBe(201);
        expect(response.body.username).toBe('testuser');
        expect(mockUser.create).toHaveBeenCalled();
    });

    test('does not register a user with an existing username', async () => {

        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser'
        });

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                password: 'Password123'
            });

        expect(response.status).toBe(409);
        expect(mockUser.create).not.toHaveBeenCalled();
    });

    test('rejects registration with missing fields', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                username: '',
                password: ''
            });

        expect(response.status).toBe(400);
        expect(mockUser.create).not.toHaveBeenCalled();
    });

});

describe('Login tests',() =>{
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('logs in a user successfully',async () =>{
        const passwordHash = await hashPassword('Password123');

        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: passwordHash
        });

        const response = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });

        expect(response.status).toBe(200);
        expect(response.body.username).toBe('testuser');
        expect(response.body.id).toBe('507f1f77bcf86cd799439011');
        expect(response.headers['set-cookie']).toBeDefined();
    });

    test('rejects login with an incorrect password',async () =>{
        const passwordHash = await hashPassword('Password123');

        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: passwordHash
        });

        const response = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'WrongPassword123'
        });

        expect(response.status).toBe(401);
        expect(response.headers['set-cookie']).toBeUndefined();
    });

    test('rejects login when user does not exist', async () => {
        mockUser.findOne.mockResolvedValue(null);

        const response = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'unknownuser',
                password: 'Password123'
            });

        expect(response.status).toBe(401);
        expect(response.headers['set-cookie']).toBeUndefined();
    });

    test('logs out a user successfully',async () =>{
        const response = await request(app)
            .post('/api/auth/logout');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Logged out');
        expect(response.headers['set-cookie']).toBeDefined();
    });
});

describe('Profile tests',() =>{
    beforeEach(() => {
        jest.clearAllMocks();
    });
    test('gets user profile successfully',async () =>{
        const passwordHash = await hashPassword('Password123');
        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: passwordHash
        });
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });

        const cookie = loginResponse.headers['set-cookie'];
        mockUser.findById.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            badges: [],
            avatar: null
        });

        const response = await request(app)
            .get('/api/profile')
            .set('Cookie', cookie);

        expect(response.status).toBe(200);
        expect(response.body.username).toBe('testuser');
        expect(response.body.badges).toEqual([]);
        expect(response.body.avatar).toBeNull();
    });

    test('updates user avatar successfully',async () =>{
        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')
        });

        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });

        const cookie = loginResponse.headers['set-cookie'];

        const updatedUser = {
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            avatar: null,
            save: jest.fn().mockResolvedValue(true)
        };

        mockUser.findById.mockResolvedValue(updatedUser);

        const avatar = {
            url: 'test-avatar.png'
        };

        const response = await request(app)
            .put('/api/profile/avatar')
            .set('Cookie', cookie)
            .send({ avatar });

        expect(response.status).toBe(200);
        expect(response.body.avatar).toEqual(avatar);
        expect(updatedUser.save).toHaveBeenCalled();
    });

});
describe('Diary tests',() =>{
    beforeEach(() => {
        jest.clearAllMocks();
    });
    test('creates a diary entry successfully',async () =>{
        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')
        });

        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });
        const cookie = loginResponse.headers['set-cookie'];
        DiaryEntry.create.mockImplementation(async (data) => ({
            _id: '607f1f77bcf86cd799439011',
            ...data
        }));
        const response = await request(app)
            .post('/api/diary')
            .set('Cookie', cookie)
            .send({
                mood: 'joy',
                text: 'Today was a good day!'
            });

        expect(response.status).toBe(201);
        expect(response.body.mood).toBe('joy');
        expect(response.body.text).toBe('Today was a good day!');
        expect(DiaryEntry.create).toHaveBeenCalled();
    });

    test('gets diary entries successfully',async () =>{
        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')
        });

        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });

        const cookie = loginResponse.headers['set-cookie'];
        const entries = [
            {
                _id: '607f1f77bcf86cd799439011',
                userId: '507f1f77bcf86cd799439011',
                date: '2026-12-22',
                mood: 'joy',
                text: require('../src/crypto/crypto').encrypt('Today was a good day!')
            }
        ];

        DiaryEntry.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue(entries)
        });

        const response = await request(app)
            .get('/api/diary')
            .set('Cookie', cookie);

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].mood).toBe('joy');
        expect(response.body[0].text).toBe('Today was a good day!');
        expect(DiaryEntry.find).toHaveBeenCalledWith({userId: '507f1f77bcf86cd799439011'});
    });


    test('updates a diary entry successfully',async () =>{
        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')
        });
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });
        const cookie = loginResponse.headers['set-cookie'];
        const entry = {
            _id: '607f1f77bcf86cd799439011',
            userId: '507f1f77bcf86cd799439011',
            date: '2026-12-22',
            mood: 'joy',
            text: require('../src/crypto/crypto').encrypt('Old text'),
            save: jest.fn().mockResolvedValue(true)
        };
        DiaryEntry.findOne.mockResolvedValue(entry);
        const response = await request(app)
            .put('/api/diary/607f1f77bcf86cd799439011')
            .set('Cookie', cookie)
            .send({
                mood: 'calm',
                text: 'Updated diary text'
            });
        expect(response.status).toBe(200);
        expect(response.body.mood).toBe('calm');
        expect(response.body.text).toBe('Updated diary text');
        expect(entry.save).toHaveBeenCalled();
    });

    test('deletes a diary entry successfully',async () =>{
        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')
        });
        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'testuser',
                password: 'Password123'
            });
        const cookie = loginResponse.headers['set-cookie'];
        DiaryEntry.deleteOne.mockResolvedValue({deletedCount: 1});
        const response = await request(app)
            .delete('/api/diary/607f1f77bcf86cd799439011')
            .set('Cookie', cookie);
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Note deleted');

        expect(DiaryEntry.deleteOne).toHaveBeenCalledWith({
            _id: '607f1f77bcf86cd799439011',
            userId: '507f1f77bcf86cd799439011'
        });
    });

    test('does not update another user\'s diary entry',async () =>{
        mockUser.findOne.mockResolvedValue({_id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')});

        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({username: 'testuser',password: 'Password123'});

        const cookie = loginResponse.headers['set-cookie'];
        DiaryEntry.findOne.mockResolvedValue(null);
        const response = await request(app)
            .put('/api/diary/607f1f77bcf86cd799439011')
            .set('Cookie', cookie)
            .send({mood: 'calm',text: 'Trying to edit another user entry'});

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Note not found');

        expect(DiaryEntry.findOne).toHaveBeenCalledWith({
            _id: '607f1f77bcf86cd799439011',
            userId: '507f1f77bcf86cd799439011'});
    });
});
describe('Badges tests',() =>{
    beforeEach(() =>{
        jest.clearAllMocks();
    });
    test('adds a new badge successfully', async () => {

        mockUser.findOne.mockResolvedValue({
            _id: '507f1f77bcf86cd799439011',
            username: 'testuser',
            passwordHash: await hashPassword('Password123')
        });

        const loginResponse = await request(app)
            .post('/api/auth/login')
            .send({username: 'testuser',password: 'Password123'});

        const cookie = loginResponse.headers['set-cookie'];
        const user = {
            _id: '507f1f77bcf86cd799439011',
            badges: [],
            save: jest.fn().mockResolvedValue(true)
        };
        mockUser.findById.mockResolvedValue(user);
        const response = await request(app)
            .post('/api/badges')
            .set('Cookie', cookie)
            .send({badge: 'first_entry'});
        expect(response.status).toBe(200);
        expect(response.body.badges).toContain('first_entry');
        expect(user.save).toHaveBeenCalled();
    });
});