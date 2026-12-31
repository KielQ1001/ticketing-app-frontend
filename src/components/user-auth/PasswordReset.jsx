import { useState, useEffect, useContext } from "react";
import { usePasswordReset } from "../../hooks/user-fetch-hooks/useUsers";
import { useLogin } from "../../hooks/auth/useLogin";
import { ToastContext } from "../../context/toast-notification/ToastContext";

export function PasswordReset ({resetJSX}) {

    const [resetForm, setResetForm] = useState({
        email: '',
        oldPassword: '',
        newPassword: '',
    });

    const { addToast } = useContext(ToastContext);

    const [newPassComparator, setNewPassComparator] = useState('');

    const [showError, setShowError] = useState(null);

    const [inputType, setInputType] = useState('password');
    const [currPassInput, setCurrPassInput] = useState('oldPassword');

    const handlePassToggle = () => {
        if (inputType === 'password') {
            setInputType('text');
        } else {
            setInputType('password');
        };
    };

    const { resetPassFunc, isResetting, errorResetting } = usePasswordReset();

    const { loginFunc, successData, loggingIn, loggedIn, errorData, isError } = useLogin();

    const handleSubmit = async () => {

        if (resetForm.newPassword !== newPassComparator) {
            return setShowError({
                source: "comparator",
                message: "New passwords don't match"
            });

        } else if (resetForm.newPassword == resetForm.oldPassword) {
            return setShowError({
                source: "comparator",
                message: "Your new password can't be your old password"
            });
            
        };

        try {
            await loginFunc({
                email: resetForm.email,
                password: resetForm.oldPassword,
                voluntaryReset: true
            });

            if (sessionStorage.getItem('auth-token')){
                setShowError(null)
                await resetPassFunc(resetForm);
                addToast({msg: "Password update! Redirecting to login page.", type: "success"});
                setTimeout(() => resetJSX(false), 2000)
                
            };
        } catch (e) {
            setShowError(e.message);
        }
    }

    return (
        <>
            <h1
                data-testid='reset-heading'
                className="
                    font-extrabold font-lato text-wiseGrey1
                    text-4xl
                "
            >
                Reset Your Password
            </h1>
            <div className="flex flex-col gap-2">
                <label
                    className="
                        flex flex-row justify-between
                    "
                >
                    <span
                        className="
                            font-lato text-wiseGrey1 font-semibold
                        "
                    >
                        Email
                    </span>
                </label>
                <input
                    data-testid='reset-email-input' 
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={resetForm.email}
                    onChange={(e) => setResetForm({...resetForm, email: e.target.value})}
                    className="
                    bg-wiseRose4/15 p-4 rounded-md outline-none transition-all duration-150 font-lato
                    hover:bg-wiseRose4/35 focus:bg-wiseRose4/35 
                    "
                />
            </div>
            <div className="flex flex-col gap-2">
                <label
                    className="
                        flex flex-row justify-between
                    "
                >
                    <span
                        className="
                            font-lato text-wiseGrey1 font-semibold
                        "
                    >
                        Password
                    </span>
                </label>
                <input
                    data-testid='old-password-input'
                    id="password"
                    type={inputType}
                    className="
                        bg-wiseRose4/15 p-4 rounded-md outline-none transition-all duration-150 font-lato
                        hover:bg-wiseRose4/35 focus:bg-wiseRose4/35 w-full
                    "
                    placeholder="Enter your old password"
                    value={resetForm.oldPassword}
                    onClick={() => setCurrPassInput('oldPassword')}
                    onChange={(e) => setResetForm({...resetForm, oldPassword: e.target.value})}
                />
                {currPassInput === 'oldPassword' ? (
                    <p
                        data-testid='show-password'
                        className="
                            cursor-pointer font-lato text-wiseRose3 font-bold transition-all duration-150
                            hover:underline hover:text-wiseRose2
                        "
                        onClick={handlePassToggle}>
                        Show password?
                    </p>
                ) : (
                    <></>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label
                    className="
                        flex flex-row justify-between
                    "
                >
                    <span
                        className="
                            font-lato text-wiseGrey1 font-semibold
                        "
                    >
                        Enter your new password
                    </span>
                </label>
                <input
                    data-testid='new-password-input'
                    id="password"
                    type={inputType}
                    className={`
                        ${showError
                            ? `
                                border border-red-400 bg-red-100
                            `
                            : `bg-wiseRose4/15`
                        }
                        p-4 rounded-md outline-none transition-all duration-150 font-lato
                        hover:bg-wiseRose4/35 focus:bg-wiseRose4/35 w-full
                    `}
                    placeholder="Enter your new password"
                    value={resetForm.newPassword}
                    onClick={() => setCurrPassInput('newPassword')}
                    onChange={(e) => setResetForm({...resetForm, newPassword: e.target.value})}
                />
                {currPassInput === 'newPassword' ? (
                    <p
                        data-testid='show-password'
                        className="
                            cursor-pointer font-lato text-wiseRose3 font-bold transition-all duration-150
                            hover:underline hover:text-wiseRose2
                        "
                        onClick={handlePassToggle}>
                        Show password?
                    </p>
                ) : (
                    <></>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label
                    className="
                        flex flex-row justify-between
                    "
                >
                    <span
                        className="
                            font-lato text-wiseGrey1 font-semibold
                        "
                    >
                        Re-enter your new password
                    </span>
                </label>
                <input
                    data-testid='reenter-new-password-input'
                    id="password"
                    type={inputType}
                    className={`
                        ${showError
                            ? `
                                border border-red-400 bg-red-100
                            `
                            : `bg-wiseRose4/15`
                        }
                        p-4 rounded-md outline-none transition-all duration-150 font-lato
                        hover:bg-wiseRose4/35 focus:bg-wiseRose4/35 w-full
                    `}
                    placeholder="Re-enter your new password"
                    value={newPassComparator}
                    onClick={() => setCurrPassInput('reenterPassword')}
                    onChange={(e) => setNewPassComparator(e.target.value)}
                />
                {currPassInput === 'reenterPassword' ? (
                    <p
                        data-testid='show-password'
                        className="
                            cursor-pointer font-lato text-wiseRose3 font-bold transition-all duration-150
                            hover:underline hover:text-wiseRose2
                        "
                        onClick={handlePassToggle}>
                        Show password?
                    </p>
                ) : (
                    <></>
                )}
            </div>

            <div className="subtext-section">
                {showError ? (
                    <>
                        <p data-testid='error-pop-up' className="text-red-500 font-semibold text-center">
                            {showError.message}
                        </p>
                    </>
                ) : (
                    <>
                        {/* nothing to see here */}
                    </>
                )}

            </div>
            <div className="">    
                <button type="button"
                    data-testid="reset-button"
                    onClick={() => handleSubmit()} 
                    className="cursor-pointer
                                py-2 bg-wiseSkin rounded-lg
                                text-wiseGrey1 text-xl font-normal
                                transition w-full
                                duration-200
                                hover:bg-wiseRose3 
                            ">
                    Reset Password
                </button>
            </div>
        </>
    )
}