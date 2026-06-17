export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
            {/* Left Side */}
            <div className="hidden md:flex w-1/2 bg-[#1f3a75] items-center justify-center px-12">
                <div className="max-w-md text-white">
                    <h1 className="text-4xl md:text-5xl fw-semibold leading-tight">
                        Welcome to Boats <br />
                        for Sale Near{" "}
                        <span className="italic font-light">You!</span>
                    </h1>
                    <p className="mt-4 text-sm text-gray-200">
                        Sign up or create an account...
                    </p>
                </div>
            </div>

            {/* Right Side */}
            <div className="flex w-full md:w-1/2 bg-[#1f3a75] items-center justify-center px-6">
                <div className="w-full max-w-sm bg-[#ffffff] rounded-2xl shadow-lg p-6">
                    <h2 className="text-base fw-semibold text-gray-800 mb-4">
                        Sign up to your account...
                    </h2>

                    <form className="space-y-4">

                        <div>
                            <label className="text-xs text-gray-600">Full Name</label>
                            <input
                                type="name"
                                placeholder="Enter Your name"
                                className="mt-1 w-full rounded-md bg-gray-200 px-3 py-2 text-sm focus:outline-none"
                            />
                        </div>
                        {/* Email */}
                        <div>
                            <label className="text-xs text-gray-600">Email</label>
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="mt-1 w-full rounded-md bg-gray-200 px-3 py-2 text-sm focus:outline-none"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-xs text-gray-600">Password</label>
                            <input
                                type="password"
                                placeholder="Enter password"
                                className="mt-1 w-full rounded-md bg-gray-200 px-3 py-2 text-sm focus:outline-none"
                            />
                        </div>

                        {/* Remember + Forgot */}
                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input type="checkbox" className="accent-blue-700" />
                                Remember me
                            </label>
                            <a href="#" className="text-gray-600 hover:underline">
                                Forgot Password?
                            </a>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-primary text-white py-2 rounded-full text-sm font-medium hover:bg-blue-900 transition"
                        >
                            Sign in
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-[11px] text-gray-500 mt-4 text-center">
                        Already have an account?{" "}
                        <a href="/login" className="text-blue-700 font-medium hover:underline">
                            Sign In
                        </a>
                    </p>

                    <p className="text-[10px] text-gray-400 mt-3 text-center leading-tight">
                        By clicking here, you agree that clickon is its partners may contact you
                        to set up a boat. See Privacy Notice.
                    </p>
                </div>
            </div>

        </div>
  );
}
