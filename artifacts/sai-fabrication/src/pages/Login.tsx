import { useState } from "react";
import { useLocation } from "wouter";
import { Wrench, Eye, EyeOff, LogIn } from "lucide-react";

export default function Login() {
  const [, navigate] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (isAdmin) {
        if (email === "admin1@sai.com" && password === "admin123") {
          navigate("/admin/admin1");
        } else if (email === "admin2@sai.com" && password === "admin123") {
          navigate("/admin/admin2");
        } else {
          setError("Invalid admin credentials. Try admin1@sai.com / admin123");
        }
      } else {
        if (email && password) {
          navigate("/");
        } else {
          setError("Please enter your email and password.");
        }
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gray-900 px-8 py-8 text-center">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Sai Fabrication</h1>
            <p className="text-gray-400 text-sm mt-1">{isAdmin ? "Admin Portal" : "Customer Portal"}</p>
          </div>

          <div className="p-8">
            {/* Toggle Customer / Admin */}
            <div className="flex rounded-lg border border-gray-200 overflow-hidden mb-6">
              <button
                type="button"
                onClick={() => { setIsAdmin(false); setError(""); }}
                className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                  !isAdmin ? "bg-orange-500 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Customer Login
              </button>
              <button
                type="button"
                onClick={() => { setIsAdmin(true); setError(""); }}
                className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                  isAdmin ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Admin Login
              </button>
            </div>

            {isAdmin && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="text-xs text-blue-700 font-medium">Demo Credentials:</p>
                <p className="text-xs text-blue-600 mt-1">Admin1: admin1@sai.com / admin123</p>
                <p className="text-xs text-blue-600">Admin2: admin2@sai.com / admin123</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={isAdmin ? "admin@sai.com" : "you@example.com"}
                  required
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent placeholder:text-gray-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <a href="#" className="text-xs text-orange-600 hover:text-orange-700">Forgot password?</a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-2.5 pr-10 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent placeholder:text-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold rounded-lg transition-colors"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{" "}
              <a href="#" className="text-orange-600 hover:text-orange-700 font-medium">Register here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
