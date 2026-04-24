import { Link, Route, Routes } from "react-router"
import SignIn from "./Pages/UserParts/SignIn"
import SignUp from "./Pages/UserParts/SignUp"

function App() {

  return (
    <>
      <section className="w-full min-h-screen ">
      {/* <Link to={<SignIn/>}>Login</Link> */}
      {/* <Link to={<SignIn/>}></Link> */}
      {/* <h1>HI</h1> */}
        <Routes>
          <Route path="/signin" element={<SignIn/>} ></Route>
          <Route path="/signup" element={<SignUp/>} ></Route>
        </Routes>

      </section>
    </>
  )
}

export default App
