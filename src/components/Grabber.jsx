import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { useState } from 'react';

export default function Grabber() {

    const [showNext, setShowNext] = useState([false, false]);
    
    const handleNext = (index) => {
        setShowNext(prev => [...prev.slice(0, index), true]);
    };
    
    return (
        <div className="grabber" id="resume/home">
            <ul>
                <li>
                    <code className="!text-5xl !tracking-[0.15em]">
                        <TypeAnimation
                            sequence={[
                                1000,
                                'models that generalize.',
                                () => handleNext(0)
                            ]}
                        />
                    </code>
                </li>
                <li className={showNext[0] ? 'grabber-line-visible' : 'grabber-line-placeholder'}>
                    {showNext[0] ? (
                        <code className="!text-5xl !tracking-[0.15em]">
                            <TypeAnimation
                                sequence={[
                                    250,
                                    'systems that scale.',
                                    () => handleNext(1)
                                ]}
                            />
                        </code>
                    ) : (
                        <code className="!text-5xl !tracking-[0.15em]" aria-hidden="true">&nbsp;</code>
                    )}
                </li>
                <li className={showNext[1] ? 'grabber-line-visible' : 'grabber-line-placeholder'}>
                    {showNext[1] ? (
                        <code className="!text-5xl !tracking-[0.15em]">
                            <TypeAnimation
                                sequence={[
                                    250,
                                    'ml that ships.'
                                ]}
                            />
                        </code>
                    ) : (
                        <code className="!text-5xl !tracking-[0.15em]" aria-hidden="true">&nbsp;</code>
                    )}
                </li>
            </ul>
        </div>
    )
}