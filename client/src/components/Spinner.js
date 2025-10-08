/*import React from 'react'

const Spinner = () => {
    return (
        <div class="d-flex justify-content-center spinner">
            <div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    )
}

export default Spinner*/


// src/components/Spinner.js
import React from 'react';
import "../styles/Spinner.css";



const Spinner = () => {
    return (
        <div className="spinner-container">
            <div className="dot dot1"></div>
            <div className="dot dot2"></div>
            <div className="dot dot3"></div>
        </div>
    );
}

export default Spinner;
