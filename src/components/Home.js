import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Resume1Image from './Resume1.jpg';
import Resume2Image from './Resume2.jpg';
import './Home.css';

const Home = () => {
    const [zoomedPicture, setZoomedPicture] = useState(null);
    const [showTooltip, setShowTooltip] = useState(false);
    const tooltipRef = useRef(null);

    const handlePictureClick = (picture) => {
        setZoomedPicture(picture);
    };

    const closeZoomedPicture = () => {
        setZoomedPicture(null);
    };

    const toggleTooltip = (event, show) => {
        setShowTooltip(show);

        if (tooltipRef.current) {
            tooltipRef.current.style.left = `${event.currentTarget.offsetLeft + event.currentTarget.offsetWidth / 2}px`;
            tooltipRef.current.style.top = `${event.currentTarget.offsetTop + event.currentTarget.offsetHeight}px`;
        }
    };

    return (
        <div className="home-page">
            <h1 className="brand-name"><i className="fas fa-fire"></i> Resume-Builder</h1>
                
            <div className="pictures">
                <img
                    src={Resume1Image}
                    alt="Classic Resume Style"
                    onClick={() => handlePictureClick(Resume1Image)}
                    onMouseEnter={(e) => toggleTooltip(e, true)}
                    onMouseLeave={(e) => toggleTooltip(e, false)}
                    className="trendy-img"
                />
                <img
                    src={Resume2Image}
                    alt="Modern Resume Style"
                    onClick={() => handlePictureClick(Resume2Image)}
                    onMouseEnter={(e) => toggleTooltip(e, true)}
                    onMouseLeave={(e) => toggleTooltip(e, false)}
                    className="trendy-img"
                />
                {showTooltip && (
                    <div className="tooltip" ref={tooltipRef}>
                        Click to zoom in
                    </div>
                )}
            </div>

            <div className="buttons">
                <Link to="/resume/1">
                    <button className="primary-btn">First Resume</button>
                </Link>
                <Link to="/resume/2">
                    <button className="primary-btn">Second Resume</button>
                </Link>
                <Link to="/ats-checker">
                    <button className="primary-btn">Go to ATS Checker</button>
                </Link>
            </div>

            {zoomedPicture && (
                <div className="zoomed-picture" onClick={closeZoomedPicture}>
                    <span className="close-btn" onClick={closeZoomedPicture}>
                        &times;
                    </span>
                    <img src={zoomedPicture} alt="Zoomed Resume" />
                </div>
            )}
        </div>
    );
};

export default Home;
