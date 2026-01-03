// src/components/RatingStars.jsx
import { IconStar, IconStarHalfFilled, IconStarFilled } from '@tabler/icons-react'

function RatingStars({ value, size = 14 }) {
  const stars = []

  for (let i = 1; i <= 5; i++) {
    const diff = value - i
    let Icon = IconStar

    if (diff >= 0) Icon = IconStarFilled
    else if (diff > -1) Icon = IconStarHalfFilled

    stars.push(
      <Icon
        key={i}
        className="text-amber-400"
        size={size}
      />
    )
  }

  return <div className="flex items-center gap-0.5">{stars}</div>
}

export default RatingStars
