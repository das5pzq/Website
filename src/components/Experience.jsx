import React from 'react';

export default class Experience extends React.Component {
    render() {
        return (
        <div className="experience" id="resume/experience">
            <div className="experience-container">
                <h1><code style={{ fontSize: '32px', fontWeight: 'bold' }}>Experience</code></h1>

                    <h2><code style={{ fontSize: '20px' }}>Graduate Research Assistant, University of Virginia, 2023 - Present</code></h2>
                        <ul className="mb-4">
                            <li>
                                <code style={{ fontSize: '18px' }}> Developed and maintained a suite of machine learning models for analyzing nuclear physics data. </code>
                            </li>
                            <li>
                                <code style={{ fontSize: '18px' }}> Led a team of both graduate and undergraduate students in various projects. </code>
                            </li>
                            <li>
                                <code style={{ fontSize: '18px' }}> Acted at co-senior lab director for the University of Virginia Spin Physics group.</code>
                            </li>
                            <li>
                                <code style={{ fontSize: '18px' }}> Developed and maintained closed-loop helium liquification and recovery system for experiments. </code>
                            </li>
                            <li>
                                <code style={{ fontSize: '18px' }}> Developed online monitoring and control system for lab experiments using IoT, MariaDB, React, and Python. </code>
                            </li>
                        </ul>

                    <h2><code style={{ fontSize: '20px' }}>Undergraduate Research Assistant, University of Virginia, 2021 - 2023</code></h2>
                        <ul className="mb-4">
                            <li>
                                <code style={{ fontSize: '18px' }}> Initiated several ML projects. </code>
                            </li>
                            <li>
                                <code style={{ fontSize: '18px' }}> Assisted in setup of Spinquest experiment at FNAL. </code>
                            </li>
                            <li>
                                <code style={{ fontSize: '18px' }}> Worked on analysis of nuclear physics data. </code>
                            </li>
                        </ul>
            </div>
        </div>
        )
    }
}