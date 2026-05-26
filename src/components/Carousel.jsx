import React from 'react';
import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import "@splidejs/splide/dist/css/splide.min.css";

// Define the style for the images in the carousel
const imageStyle = {
    width: '347px',
    height: '164px',
    borderRadius: '20px',
    border: '1px solid #FFFFFF33',
    center: true,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '24px',
};

function CarouselGames() {
    return (
        <div className="skills-container" id="resume/skills">
        <div className="relative flex">
            <div className="container max-w-screen mx-auto relative z-20 overflow-x-hidden">
                <Splide
                    options={{
                        type: "loop", // Loop back to the beginning when reaching the end
                        autoScroll: {
                            pauseOnHover: false, // Do not pause scrolling when hovering over the carousel
                            pauseOnFocus: false, // Do not pause scrolling when the carousel is focused
                            rewind: true, // Rewind to start when the end is reached
                            speed: 1 // Scrolling speed
                        },
                        arrows: false, // Hide navigation arrows
                        pagination: false, // Hide pagination dots
                        fixedWidth: 'flex', // Fixed width for each slide
                        gap: '12px', // Gap between slides
                    }}
                    extensions={{ AutoScroll }} // Use the AutoScroll extension
                >
                    <SplideSlide>
                        <code style={imageStyle}>Python, C++, C, SQL, Bash, OCaml, AWS, JavaScript, React, Mathematica.</code>
                    </SplideSlide>
                    <SplideSlide>
                        <code style={imageStyle}>PyTorch/TensorFlow/JAX, LangChain, LLMs, RAG, Embeddings, Vector Databases.</code>
                    </SplideSlide>
                    <SplideSlide>
                        <code style={imageStyle}>Leadership, Collaboration, Communication, Project Management.</code>
                    </SplideSlide>
                    <SplideSlide>
                        <code style={imageStyle}>IoT, ML Engineering, AI, Reinforcement Learning.</code>
                    </SplideSlide>
                    <SplideSlide>
                        <code style={imageStyle}>Quantum Computing, Quantum Information, Quantum Algorithms.</code>
                    </SplideSlide>
                    <SplideSlide>
                        <code style={imageStyle}>Cryogenics, Helium Recovery, Liquid Helium Storage.</code>
                    </SplideSlide>
                </Splide>
            </div>
        </div>
    </div>
    );
}

export default CarouselGames;