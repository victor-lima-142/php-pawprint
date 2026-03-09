const RatingStars = ({rating}: { rating: number }) => {
    const maxStars = 5
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0)

    return (
        <div className="text-warning text-start">
            {Array.from({length: fullStars}, (_, i) => (
                <span key={`full-${i}`}>★</span>
            ))}

            {hasHalfStar && <span key="half">⯪</span>}

            {Array.from({length: emptyStars}, (_, i) => (
                <span key={`empty-${i}`} className="text-secondary">☆</span>
            ))}
        </div>
    )
}

export default RatingStars;
