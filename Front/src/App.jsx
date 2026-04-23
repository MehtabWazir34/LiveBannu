import { Route, Routes } from "react-router"
import SignIn from "./Pages/UserParts/SignIn"

function App() {

  return (
    <>
      <section className="w-full min-h-screen ">
      {/* <h1>hhh</h1> */}
      <SignIn/>
      </section>
      {/* <Routes>
        <Route path="/signin" element={<SignIn/>}></Route>
      </Routes> */}
    </>
  )
}

export default App
