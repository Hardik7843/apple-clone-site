import { useEffect } from "react";
import { useRef } from "react";

const Hero = () => {
  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playBack = 2;
    }
  }, []);

  return (
    <section id="hero">
      <div>
        <h1>MacBook pro</h1>

        <img src="/title.png" alt="MacBook Title" />
      </div>

      <div>
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          autoPlay
          muted
          playsInline
        />
      </div>

      <button>Buy</button>

      <p>From $1599 or $133/mo for 12 Months</p>
    </section>
  );
};

export default Hero;
