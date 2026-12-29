import React from 'react';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
    return (
        <div className = "navBar">
            <span><NavLink to = "/">Ramya Reddy</NavLink></span>
            <span><NavLink to = "/projects">All Work</NavLink></span>
            
        </div>
    )
}

export default NavBar;