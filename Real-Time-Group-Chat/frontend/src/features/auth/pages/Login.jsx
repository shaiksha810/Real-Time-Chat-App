import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    MessageCircle,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";
import { loginUser } from "../../chat/services/auth.service.js";
import { useDispatch } from "react-redux";
import { setCredentials } from "../authSlice.js";

const Login = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    function handleChange(e) {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(e) {

        e.preventDefault();
        if (loading) return;

        try {
            setLoading(true);
            const response = await loginUser(formData);
            dispatch(setCredentials({
                user: response.data.user,
                accessToken: response.data.accessToken
            }));
            toast.success("Login successful");
            navigate("/", { replace: true });

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#0b141a] flex flex-col items-center justify-center px-4 py-10">

            {/* Login Card */}
            <div className="w-full max-w-md bg-[#111b21] border border-[#26363e] rounded-2xl p-6 sm:p-8 shadow-2xl">

                {/* Header */}
                <div className="flex flex-col items-center mb-8">

                    <div className="w-16 h-16 bg-[#005c4b] rounded-2xl flex items-center justify-center mb-5">

                        <MessageCircle
                            size={34}
                            className="text-[#25d366]"
                        />

                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-[#e9edef]">
                        Welcome back
                    </h1>

                    <p className="text-[#8696a0] text-sm mt-2 text-center">
                        Sign in to continue your conversations.
                    </p>

                </div>

                {/* Login Form */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {/* Email */}
                    <div>

                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#e9edef] mb-2"
                        >
                            Email address
                        </label>

                        <div className="relative">

                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8696a0]"
                            />

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                autoComplete="off"
                                required
                                className="w-full bg-[#202c33] border border-[#34454e] rounded-lg py-3 pl-10 pr-4 text-[#e9edef] placeholder:text-[#8696a0] outline-none focus:border-[#25d366] focus:ring-1 focus:ring-[#25d366] transition-all"
                            />

                        </div>

                    </div>

                    {/* Password */}
                    <div>

                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-[#e9edef] mb-2"
                        >
                            Password
                        </label>

                        <div className="relative">

                            <LockKeyhole
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8696a0]"
                            />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                autoComplete="off"
                                required
                                className="w-full bg-[#202c33] border border-[#34454e] rounded-lg py-3 pl-10 pr-12 text-[#e9edef] placeholder:text-[#8696a0] outline-none focus:border-[#25d366] focus:ring-1 focus:ring-[#25d366] transition-all"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(prev => !prev)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8696a0] hover:text-[#e9edef] cursor-pointer"
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>

                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#25d366] hover:bg-[#20bd5a] text-[#0b141a] font-semibold py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={20}
                                    className="animate-spin"
                                />
                                Signing in...
                            </>
                        ) : (
                            "Sign in"
                        )}
                    </button>

                </form>

                {/* Register Link */}
                <p className="text-center text-sm text-[#8696a0] mt-6">

                    Don't have an account?{" "}

                    <NavLink
                        to="/register"
                        className="text-[#25d366] font-semibold hover:underline"
                    >
                        Create account
                    </NavLink>

                </p>

            </div>

            {/* Footer */}
            <p className="text-xs text-[#8696a0] mt-6">
                Mini WhatsApp • Connect through email
            </p>

        </div>
    );
};

export default Login;
