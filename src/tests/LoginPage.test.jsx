import userEvent from "@testing-library/user-event";
import { expect, describe, it } from "vitest";
import LoginPage from "../components/user-auth/loginPage";
import { getByTestId, render, screen, testJWTs } from "./helpers/utils";
import { faker } from "@faker-js/faker";
import { Route, Routes } from "react-router";
import { jwtDecode } from "jwt-decode";

describe('Test LoginPage', () => {
    it('Successfully renders login HTML', () => {
        render(<LoginPage/>)

        const toExist = [
            'login-heading',
            'register-link',
            'email-input',
            'reset-password-link',
            'login-button',
            'show-password',
            'password-input'
        ].map((element) => screen.getByTestId(element));

        const notToExist = [
            'error-pop-up',
            'reset-heading'
        ];

        toExist.forEach((item) => {
            expect(item).toBeInTheDocument();

            if(item.getAttribute('data-testid') === 'password-input') {
                expect(item).toHaveAttribute('type', 'password');
            }

            if(item.getAttribute('data-testid') === 'login-button') {
                expect(item).toHaveAttribute('type', 'button')
                expect(item).not.toHaveClass('loading-style')
            }
        })

        notToExist.forEach((item) =>
            expect(screen.queryByTestId(item)).not.toBeInTheDocument()
        );

    })
    it('Returns a JWT and navigates to dashboard on successful login', async () => {
        const user = userEvent.setup();
        const domTree = () => (
            <Routes>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/dashboard" element={<div>Dashboard</div>}/>
            </Routes>
        )
        render(domTree(), {
            initialEntries: ['/login']
        })
        const emailInput = screen.getByTestId('email-input');
        const passwordInput = screen.getByTestId('password-input');
        const loginButton = screen.getByTestId('login-button');

        const fakeData = {
            email: faker.internet.email(),
            pass: faker.internet.password()
        }

        await user.type(emailInput, fakeData.email);

        expect(emailInput).toHaveValue(fakeData.email);

        await user.type(passwordInput, fakeData.pass);
        
        expect(passwordInput).toHaveValue(fakeData.pass);

        await user.click(loginButton);

        const dashStub = await screen.findByText('Dashboard');
        const token = sessionStorage.getItem('auth-token');
        const decoded = jwtDecode(token)
        
        expect(dashStub).toBeDefined();
        expect(token).toBeDefined();
        expect(decoded).toMatchObject({
            user: {
                id: '12345',
                role: 'Admin',
                companyId: '12345',
                department: '12345',
                scope: 'user_scope'
            }
        });
    });
    it('Updates JSX following click of "Forgot password', async () => {

        const user = userEvent.setup();
        render(
            <Routes>
                <Route path="/login" element={<LoginPage/>}/>
            </Routes>,
            {
                initialEntries: ['/login']
            }
        );

        const resetPass = screen.getByTestId('reset-password-link');

        await user.click(resetPass);

        const notToExist = [
            'login-heading',
            'register-link',
            'email-input',
            'reset-password-link',
            'login-button',
            'password-input',
            'error-pop-up',
        ];

        const toExist = [
            'reset-heading',
            'show-password',
            'new-password-input', 
            'old-password-input',
            'reset-email-input',
            'reenter-new-password-input',
            "reset-button"
        ].map((element) => screen.getByTestId(element));

        toExist.forEach((item) => {
            expect(item).toBeInTheDocument();
        })

        notToExist.forEach((item) =>
            expect(screen.queryByTestId(item)).not.toBeInTheDocument()
        );

    })
    it('Navigates to register page', async () => {
        const user = userEvent.setup();
        const domTree = () => (
            <Routes>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/register" element={<div>Register</div>}/>
            </Routes>
        )
        render(domTree(), {
            initialEntries: ['/login']
        });

        const registerLink = await screen.findByTestId('register-link');

        await user.click(registerLink);
        
        const registerStubb = await screen.findByText('Register');

        expect(registerStubb).toBeInTheDocument();
    })
})

