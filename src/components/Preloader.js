import React from 'react';
import './Preloader.css';

function Preloader() {
    return (
        <div className="preloader">
            <h1 className="brand-name1">Resume Builder</h1>

            <div className="spinner"></div>

            <div className="welcome-text">
                <h1>Welcome to Resume Builder</h1>
                <h3>Let's create your professional resume efficiently!</h3>
            </div>
        </div>
    );
}

export default Preloader;
