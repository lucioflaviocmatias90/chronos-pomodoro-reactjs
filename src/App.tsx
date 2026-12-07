import "./styles/global.css";
import "./styles/theme.css";

import { Bounce, ToastContainer } from "react-toastify";
import { TaskContextProvider } from "./contexts/TaskContext/TaskContextProvider";
import { Home } from "./pages/Home";

function App() {
  return (
    <TaskContextProvider>
      <Home />

      <ToastContainer
        position="top-center"
        autoClose={10000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </TaskContextProvider>
  );
}

export default App;
