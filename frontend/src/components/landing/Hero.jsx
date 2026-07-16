import "../../styles/hero.css";

import sky from "../../assets/images/background/sky.jpg";
import cover from "../../assets/images/character/album-cover.png";
import vinyl from "../../assets/images/character/vinyl.png";
import HeartButton from "./HeartButton";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${sky})`,
      }}
    >
      <div className="hero-text">

    <h1>
        You Seem Pretty Sad
    </h1>
    <h2>
        for a girl so in love
    </h2>

    </div>

      <div className="record-container">

        <img
          src={vinyl}
          alt="Vinyl"
          className="vinyl"
        />

        <img
          src={cover}
          alt="Album Cover"
          className="album-cover"
        />

      </div>
      
    <HeartButton />

    </section>
  );
}

export default Hero;