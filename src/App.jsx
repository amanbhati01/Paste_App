import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import './App.css'
import Paste from './Components/Paste';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import View from './Components/View';
const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
          <Navbar></Navbar>
          <Home></Home>
      </div>
    },
    {
      path:"/pastes",
      element:
      <div>
        <Navbar></Navbar>
        <Paste></Paste>
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div>
        <Navbar>
        </Navbar>
        <View></View>
      </div>
    }
  ]
)

function App() {
  

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App
