import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home/Home";
import Posts from "../pages/Posts/Posts";
import Create from "../pages/Posts/Create";
import Playout from "../Layout/Playout";

const Router = createBrowserRouter([
    {
        path:"/",
        Component: App,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:"/posts",
                Component:Playout,
                children:[
                    {
                        index:true,
                        Component:Posts
                    },
                    {
                        path:"create",
                        Component:Create
                    }
                ]
            }
        ]
    }
])

export default Router;