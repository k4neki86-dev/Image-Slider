import { useState } from "react"
import { imagesData } from "./imageData"
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs'

export default function ImageSlider() {
    const [slideNum, setSlideNum] = useState(0);
    function handleNextSlide() {
        setSlideNum(prevSlide => (prevSlide < imagesData.length - 1
            ? prevSlide + 1
            : 0))
    }
    function handlePrevSlide() {
        setSlideNum(prevSlide => (prevSlide === 0
            ? imagesData.length - 1
            : prevSlide - 1)
        )
    }
    const picture = imagesData.map((image, index) => {
        if (slideNum === index) {
            return (
                <div className="frame">
                    <BsArrowLeftCircleFill
                        className="arrow"
                        onClick={() => handlePrevSlide()}
                    />
                    <div
                        key={image.id}
                        className="image-container">
                        <img src={image.src} alt={image.alt} />
                    </div>
                    <BsArrowRightCircleFill
                        className="arrow"
                        onClick={() => handleNextSlide()}
                    />
                </div>
            )
        }
        return null;
    })
    return (
        <div className="flex-container">
            <div className="slider">
                <h1>IMAGE SLIDER</h1>
            </div>
            {picture}
        </div>
    )
}