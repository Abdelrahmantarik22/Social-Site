
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Login from './Login'
import Home from './Home'
import Register from './Register'
import Protect from './protect/Protect'
import ErrorPage from './error/ErrorPage'
import ProtectHome from './protect/ProtectHome'
import SinglePost from './component/SinglePost'
import UserPosts from './UserPosts'
import UserLogData from './UserLogData'
function App() {
const routes=createBrowserRouter([
  {
    path:'/',element:<Layout></Layout>,children:[
{index:true , element: <ProtectHome> <Login></Login> </ProtectHome> },
{path:'home', element:<Protect><Home></Home></Protect>},
{path:'register',element:<ProtectHome> <Register></Register> </ProtectHome> },
{path:'/posts/:id',element:<Protect> <SinglePost></SinglePost> </Protect> },
{path:'/userposts/:id',element:<Protect> <UserPosts></UserPosts> </Protect> },
{path:'/userlogged/:id',element:<Protect> <UserLogData></UserLogData> </Protect> },
{path:'*',element:<ErrorPage></ErrorPage>}


    ]
  }
])

  return (

     <RouterProvider router={routes}>
      
    </RouterProvider>
   
  )
}

export default App
