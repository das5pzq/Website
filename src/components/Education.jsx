import React from 'react';

export default class Education extends React.Component {
    render() {
        return (
        <div className="education" id="resume/education">
                <div className="education-container">
                    <h1>
                    <code style={{ fontSize: '32px', fontWeight: 'bold' }}>Education</code>
                    </h1>
                    <ul>
                    <li>
                        <code style={{ fontSize: '20px' }}>University of Virginia, Charlottesville</code>
                    </li>
                    <li>
                        <code style={{ fontSize: '20px' }}>Ph.D. in Experimental Nuclear Physics, 2023 - Present</code>
                    </li>
                    <li>
                        <code style={{ fontSize: '20px' }}>B.S. in Physics (Specialization in Computational Physics), 2019 - 2023</code>
                    </li>
                    </ul>
                </div>
        </div>
        )
    }
}