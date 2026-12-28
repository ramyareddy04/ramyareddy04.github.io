import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
    return (
        <div className = "navBar">
            <span><Link to = "/">Ramya Reddy</Link></span>
            <span><Link to = "/projects">All Work</Link></span>
            
        </div>
    )
}

export default NavBar;