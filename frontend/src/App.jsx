import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Paste from "./component/Paste";
import ViewPaste from "./component/ViewPaste";
import Generate from "./component/Generate"
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Navbar />
        <Home />
      </div>
    ),
  },
  {
    path: "/pastes",
    element: (
      <div>
        <Navbar />
        <Paste />
      </div>
    ),
  },
  {
    path: "/pastes/:id",
    element: (
      <div>
        <Navbar />
        <ViewPaste />
      </div>
    ),
  },{
    path : "/generate",
    element : (
      <div>
        <Navbar />
        <Generate />
      </div>
    )
  }
]);
function App() {
  return (
    <>
      <div
        className="  w-full min-h-screen flex justify-center p-0.5 m-0.5 bg-[linear-gradient(90deg,#4b6cb7_0%,#182848_100%)]"
      >
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
