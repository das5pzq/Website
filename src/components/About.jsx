import React from 'react';

export default class About extends React.Component {
    render() {
        return (
            <div className="about" id="resume/about">
                <p>
                    <code style={{ fontSize: '18px' }}>Hi! I'm Devin Seay.  
                    I'm a PhD candidate in Experimental Nuclear Physics at the University of Virginia. <br />
                    My research focuses on an area of physics called 'solid polarized-target physics' to study hadronic structure.
                    My work involves a broad overlap of experimental, computational, and theoretical nuclear physics, solid-state and condensed-matter physics,
                    and quantum information. <br /> 
                    <br /> 
                    I focus on the application of machine learning techniques where these fields intersect, with a particular emphasis
                    on the fundementals of ML theory and practice.
                    <br  style={{ margin: '10px' }} />
                    <br  style={{ margin: '10px' }} />
                    </code>
                </p>
            </div>
            )
        }
    }