import AppRouter from "./routes/AppRouter";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { useEffect } from "react";

function App() {
  const theme = useSelector((state) => state.theme.theme);

  const getBackgroundColor = () => {
    if (theme === "dark") {
      return {
        background: `linear-gradient(135deg, #434343 0%, #000000 25%, #2d1b69 50%, #11998e 75%, #38ef7d 100%)`,
      };
    } else {
      return {
        background: `linear-gradient(135deg, #a8edea 0%, #fed6e3 25%, #d299c2 50%, #fef9d7 75%, #a8edea 100%)`,
      };
    }
  };

  // by this whenever theme is called it will use useeffect to set the theme
  useEffect(() => {
    document.body.setAttribute("data-bs-theme", theme);
  }, [theme]);
  return (
    <div
      className="d-flex flex-column min-vh-100 bg-body"
      style={getBackgroundColor()}
    >
      <Header />
      <main className="flex-grow-1">
        <AppRouter />
      </main>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
