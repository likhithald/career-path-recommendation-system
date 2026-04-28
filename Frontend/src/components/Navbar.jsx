import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  // ✅ safer user parsing
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    user = null;
  }

  const logout = () => {
    localStorage.removeItem("user");

    // ✅ force full reset
    window.location.href = "/login";
  };

  return (
    <div className="w-full bg-black text-white p-4 flex justify-between items-center">
      
      {/* LOGO */}
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        Career AI
      </h1>

      {/* NAV BUTTONS */}
      <div className="space-x-4 flex items-center">

        {/* BEFORE LOGIN */}
        {!user && (
          <>
            <button
              onClick={() => navigate("/login")}
              className="hover:text-gray-300"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="hover:text-gray-300"
            >
              Register
            </button>
          </>
        )}

        {/* AFTER LOGIN */}
        {user && (
          <>
            <button onClick={() => navigate("/quiz")}>Quiz</button>
            <button onClick={() => navigate("/predict")}>Predict</button>
            <button onClick={() => navigate("/chat")}>Chat</button>
            <button onClick={() => navigate("/voice")}>Voice</button>

            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;