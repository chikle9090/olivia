function HeartButton() {
  return (
    <button className="heart-button">

      <svg
        className="heart-svg"
        viewBox="0 0 512 512"
      >

        <path
          d="
          M256 464
          C100 330 40 220 40 140
          C40 70 95 30 155 30
          C205 30 240 65 256 95
          C272 65 307 30 357 30
          C417 30 472 70 472 140
          C472 220 412 330 256 464
          "
          fill="none"
          stroke="#D97C98"
          strokeWidth="10"
        />

        <text
          x="256"
          y="210"
          textAnchor="middle"
          className="heart-text"
        >
          Welcome
        </text>

        <text
          x="256"
          y="255"
          textAnchor="middle"
          className="heart-text"
        >
          Livies
        </text>

      </svg>

    </button>
  );
}

export default HeartButton;