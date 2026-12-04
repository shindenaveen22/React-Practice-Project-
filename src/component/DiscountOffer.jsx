import { useEffect, useState } from "react";

function getRandomOffer() {
    return (1000 + Math.random() * 500).toFixed(2);
}

function DiscountOffer() {
    const [offerPrice, setOfferPrice] = useState(getRandomOffer());
    const [isChecked, setIsChecked] = useState(false);

    const handleChange = (e) => {
        setIsChecked(e.target.checked);
    }


    useEffect(() => {
        if (!isChecked) {
            return;
        }

        const intervalId = setInterval(() => {
            setOfferPrice(getRandomOffer());
        }, 1000);

        return () => clearInterval(intervalId);
    }, [isChecked]);

    return (
        <section className="offer-card">
            <label className="offer-toggle">
                <input
                    className="form-check-input"
                    type="checkbox"
                    checked={isChecked}
                    onChange={handleChange}
                />
                <span>Enable live offer updates</span>
            </label>
            <h5>Today's offer price</h5>
            <div className="offer-price">
                <span>Price in INR</span>
                <strong id="price">{offerPrice}</strong>
            </div>
        </section>
    );
}

export default DiscountOffer;