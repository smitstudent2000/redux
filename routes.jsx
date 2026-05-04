import React from 'react'
import { Routes, Route, useLocation } from "react-router-dom";
import HomeScreen from '../screens/home/home';
import AboutScreen from "../screens/about/about";
import ContactScreen from "../screens/contact/contact";
import Navbar from '../components/navbar/navbar';
import TodoAppReact from "../screens/todo/todo";
import UsersList from "../screens/users/users";
import ViewUserScreen from "../screens/view-user/view-user"

const AppRoutes = () => {
    const currentPath = useLocation();
    console.log("Path: ", currentPath?.pathname);

    return (
        <div>
            {/* <Navbar /> */}
            <Routes>
                <Route path='/' element={<HomeScreen />} />
                <Route path='/about' element={<AboutScreen />} />
                <Route path='/contact' element={<ContactScreen />} />
                <Route path='/todo' element={<TodoAppReact />} />
                <Route path='/users' element={<UsersList />} />
                <Route path='/user/:id' element={<ViewUserScreen />} />
            </Routes>
        </div>
    );
};

export default AppRoutes;