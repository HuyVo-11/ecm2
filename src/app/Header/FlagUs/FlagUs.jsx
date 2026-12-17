import { useId } from 'react'

// Round flag of the United States, in its official colors; simplified for its small size
const FlagUs = () => {
    const clipId = useId()

    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            aria-hidden="true"
        >
            <clipPath id={clipId}>
                <circle
                    cx="10"
                    cy="10"
                    r="10"
                />
            </clipPath>
            <g clipPath={`url(#${clipId})`}>
                <path fill="#FFF" d="M0 0h20v20H0z" />
                <path
                    stroke="#B22234"
                    strokeWidth="1.54"
                    d="M0 .77h20M0 3.85h20M0 6.92h20M0 10h20M0 13.08h20M0 16.15h20M0 19.23h20"
                />
                <path fill="#3C3B6E" d="M0 0h10v10.77H0z" />
                <path
                    stroke="#FFF"
                    strokeDasharray="0 2"
                    strokeLinecap="round"
                    d="M3 3h6M2 5.4h7M1 7.8h8"
                />
            </g>
        </svg>
    )
}

export default FlagUs
