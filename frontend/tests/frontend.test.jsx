import {describe, it, expect, beforeEach, afterEach, vi} from 'vitest';
await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/profile'));
import {MemoryRouter, useLocation} from 'react-router-dom';

import {LoginForm} from '../src/auth/Login.jsx';
import {Register} from '../src/auth/Register.jsx';
import {MBTItest} from '../src/MBTItest.jsx';
import {EnneagramTest} from '../src/EnneagramTest.jsx';

import {mbtitest, enneagramTest} from '../src/mocks/tests.js';

//shows the current page address in tests
function LocationDisplay(){
    const location = useLocation();
    return <p data-testid="location">{location.pathname}</p>;
}

//renders a component inside React Router
function renderWithRouter(component, path = '/'){
    return render(
        <MemoryRouter initialEntries={[path]}>
            {component}
            <LocationDisplay />
        </MemoryRouter>
    );
}

beforeEach(() =>{
    vi.stubGlobal('fetch', vi.fn());
});

afterEach(() =>{
    cleanup();
    vi.unstubAllGlobals();
});
describe('Login tests',() =>{
    it('logs in successfully',async () =>{
        fetch.mockResolvedValue({
            ok: true
        });

        renderWithRouter(<LoginForm />, '/auth/login');

        fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'testuser' }});
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' }});
        fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

        expect(await screen.findByTestId('location')).toHaveTextContent('/');
        expect(fetch).toHaveBeenCalledWith(
            '/api/auth/login',
            expect.objectContaining({
                method: 'POST',
                credentials: 'include',
                body: JSON.stringify({username: 'testuser',password: 'password123'})
            })
        );
    });

    it('shows an error when login fails', async () => {
        fetch.mockResolvedValue({ ok: false,
            json: async () => ({ error: 'Invalid credentials' })});

        renderWithRouter(<LoginForm />, '/auth/login');

        fireEvent.change(screen.getByLabelText(/username/i), {
            target: { value: 'wronguser' }
        });
        fireEvent.change(screen.getByLabelText(/password/i), {
            target: { value: 'wrongpassword' }
        });
        fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
        expect(await screen.findByText('Invalid credentials')).toBeInTheDocument();
    });
});

describe('Register tests',() =>{
    it('registers a user successfully',async () =>{
        fetch.mockResolvedValue({
            ok: true
        });

        renderWithRouter(<Register />, '/auth/register');

        fireEvent.change(screen.getByLabelText(/^username:/i), {
            target: { value: 'newuser' }
        });
        fireEvent.change(screen.getByLabelText(/^password:/i), {
            target: { value: 'password123' }
        });
        fireEvent.change(screen.getByLabelText(/please repeat password/i), {
            target: { value: 'password123' }
        });
        fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

        await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/profile'));
        expect(fetch).toHaveBeenCalledWith(
            '/api/auth/register',
            expect.objectContaining({
                method: 'POST',
                body: JSON.stringify({ username: 'newuser',password: 'password123'})
            })
        );
    });

    it('shows an error when passwords do not match',async () =>{
        renderWithRouter(<Register />, '/auth/register');

        fireEvent.change(screen.getByLabelText(/^username:/i),{
            target: { value: 'newuser' }
        });
        fireEvent.change(screen.getByLabelText(/^password:/i),{
            target: { value: 'password123' }
        });
        fireEvent.change(screen.getByLabelText(/please repeat password/i),{
            target: { value: 'different123' }
        });
        fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

        expect(await screen.findByText('passwords must coincide! Try again')
        ).toBeInTheDocument();

        expect(fetch).not.toHaveBeenCalled();
    });

    it('shows a server error when registration fails',async () =>{
        fetch.mockResolvedValue({
            ok: false,
            json: async () => ({ error: 'Username already exists' })
        });

        renderWithRouter(<Register />, '/auth/register');

        fireEvent.change(screen.getByLabelText(/^username:/i),{
            target: { value: 'existinguser' }
        });
        fireEvent.change(screen.getByLabelText(/^password:/i),{
            target: { value: 'password123' }
        });
        fireEvent.change(screen.getByLabelText(/please repeat password/i),{
            target: { value: 'password123' }
        });
        fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

        expect(await screen.findByText('Username already exists')).toBeInTheDocument();
    });
});

describe('MBTI test', () => {
    it('allows the user to answer all questions and see a result', () => {
        const { container } = renderWithRouter(<MBTItest />);
        for (let i = 0; i < mbtitest.questions.length; i++){
            const firstOption = container.querySelector('.TestOptions button');
            expect(firstOption).not.toBeNull();
            fireEvent.click(firstOption);
        }

        expect(screen.getByRole('heading', {
            level: 1,
            name: /^[EI][SN][TF][JP]$/
        })).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Main' }));
        expect(screen.getByTestId('location')).toHaveTextContent('/');
    });
});

describe('Enneagram test', () => {
    it('allows the user to answer all questions and see a result', () => {
        const { container } = renderWithRouter(<EnneagramTest />);
        for (let i = 0; i < enneagramTest.questions.length; i++) {
            const firstOption = container.querySelector('.TestOptions button');
            expect(firstOption).not.toBeNull();
            fireEvent.click(firstOption);
        }
        expect(screen.getByRole('heading',{
            level: 1,
            name: /^[1-9]$/
        })).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Main' }));
        expect(screen.getByTestId('location')).toHaveTextContent('/');
    });
});