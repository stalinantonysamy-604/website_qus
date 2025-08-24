import React, { useState, useEffect } from "react";

export default function Carosal() {
    const [slides, setSlides] = useState([]);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const sampleData = [
            { id: 1, title: "Slide 1", img: "https://images.pexels.com/photos/1172064/pexels-photo-1172064.jpeg" },
            { id: 2, title: "Slide 2", img: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg" },
            { id: 3, title: "Slide 3", img: "https://images.pexels.com/photos/358457/pexels-photo-358457.jpeg" }
        ];
        setSlides(sampleData);
    }, []);

    useEffect(() => {
      if(slides.length > 0){
        const interval = setInterval(()=> {
            setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 2000);

        return () => clearInterval(interval);
      }
    }, [slides]);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    if (slides.length === 0) return <p>Loading...</p>;

    return (
        <div style={{ textAlign: "center" }}>
            <h3>{slides[current].title}</h3>
            <img src={slides[current].img} style={{ height: "200px", width: "200px" }}  />
            <div style={{ marginTop: "10px" }}>
                <button onClick={prevSlide}>Prev</button>
                <button onClick={nextSlide}>Next</button>
            </div>
        </div>
    );
}
