import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [entered, setEntered] = useState(false);
  const [currentPage, setCurrentPage] = useState("home"); // home, video, shayari
  const [slide, setSlide] = useState(0);

  const audioRef = useRef(null);
  const shayariAudioRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const photos = [1, 2, 3, 4]; // replace with your images
  const photosLength = photos.length; // For ESLint-safe dependency

  /* Auto Slide */
  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % photosLength);
    }, 3000);
    return () => clearInterval(interval);
  }, [photosLength]);

  /* Canvas resize */
  useEffect(() => {
    const canvas = canvasRef.current;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  /* Fireworks */
  const startFireworkBurst = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        radius: Math.random() * 3 + 2,
        color: `hsl(${Math.random() * 360},100%,60%)`,
        speedX: (Math.random() - 0.5) * 7,
        speedY: (Math.random() - 0.5) * 7,
      });
    }

    let frame = 0;
    function animate() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.radius *= 0.96;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.radius < 0.5) particles.splice(i, 1);
      });

      if (frame < 90) requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    animate();
  };

  /* Handlers */
  const handleEnter = () => {
    setEntered(true);
    startFireworkBurst();
    audioRef.current?.play().catch(() => {});
  };

  const openVideo = () => {
    audioRef.current?.pause();
    setCurrentPage("video");
    setTimeout(() => videoRef.current?.play().catch(() => {}), 300);
    startFireworkBurst();
  };

  const openShayari = () => {
    audioRef.current?.pause();
    setCurrentPage("shayari");
    shayariAudioRef.current?.play().catch(() => {});
    startFireworkBurst();
  };

  const goHome = () => {
    setCurrentPage("home");
    videoRef.current?.pause();
    shayariAudioRef.current?.pause();
    audioRef.current?.play().catch(() => {});
    startFireworkBurst();
  };

  return (
    <div className="App">
      <canvas ref={canvasRef} className="fireworks"></canvas>

      <audio ref={audioRef} loop>
        <source src="/birthday.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={shayariAudioRef} loop>
        <source src="/deewane.mp3" type="audio/mpeg" />
      </audio>

      {!entered && currentPage === "home" && (
        <div className="entry-screen">
          <h1 className="glow-text">A Magical Surprise For Supreet Kaur 💖</h1>
          <button className="enter-btn" onClick={handleEnter}>
            Enter Celebration 🎉
          </button>
        </div>
      )}

      {entered && currentPage === "home" && (
        <div className="main-content">
          <div className="balloons">
            <span>🎈</span><span>🎈</span><span>🎈</span>
          </div>

          <h1 className="main-title">🎂 Happy Birthday Supreet Kaur 🎂</h1>

          <div className="wish-card">
            You are the sparkle of our family ✨ <br/>
            A beautiful soul with a heart full of kindness 💕 <br/>
            Your presence makes our home warmer and happier 🏡 <br/>
            Strong, graceful, and truly inspiring in every way 🌟 <br/>
            May this year bring you endless success and happiness 🌸
          </div>

          <div className="cake">🎂</div>

          {/* Photo Slideshow */}
          <div className="slideshow">
            <img
              src={`/akash${photos[slide]}.jpg`}
              alt=""
              className="slide-image"
            />
            <div className="memory-cards">
              {photos.map((num, idx) => (
                <img
                  key={idx}
                  src={`/akash${num}.jpg`}
                  alt=""
                  className={`memory-card ${idx === slide ? "active-card" : ""}`}
                  onClick={() => {
                    setSlide(idx);
                    startFireworkBurst();
                  }}
                />
              ))}
            </div>
          </div>

          <button className="surprise-btn" onClick={openVideo}>
            🎁 Click For Surprise
          </button>

          <button className="shayari-btn" onClick={openShayari}>
            💌 Open Birthday Shayari
          </button>
        </div>
      )}

      {currentPage === "video" && (
        <div className="special-page">
          <button className="back-btn" onClick={goHome}>⬅ Back</button>
          <h1 className="page-title">🎉 Special Surprise 🎉</h1>
          <div className="video-card">
            <video ref={videoRef} controls>
              <source src="/cakevideo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      {currentPage === "shayari" && (
        <div className="special-page">
          <button className="back-btn" onClick={goHome}>⬅ Back</button>
          <h1 className="page-title">💖 Birthday Shayari 💖</h1>
          <div className="shayari-container">
            <div className="shayari-card">
              ਕਰਮਾਂ ਵਾਲੀ ਮੇਰੀ ਭਾਬੀ,<br/>
              ਕਿਸਮਤਾਂ ਵਰਗੀ ਉਹ… ✨<br/>
              ਉਹਨੂੰ ਕੀ ਮਿਸਾਲ ਦਵਾਂ,<br/>
              ਮਾਤਾ ਸੀਤਾ ਵਰਗੀ ਉਹ… 🌸🙏
            </div>
            <div className="shayari-card">
              ਕਰਮਾਂ ਨਾਲ ਰੌਸ਼ਨ ਮੇਰੀ ਭਾਬੀ,<br/>
              ਚਾਨਣਾਂ ਵਰਗੀ ਉਹ… ✨<br/>
              ਉਹਨੂੰ ਕੀ ਦਰਜਾ ਦਵਾਂ,<br/>
              ਮਾਤਾ ਸੀਤਾ ਦੀ ਪਵਿੱਤਰਤਾ ਵਰਗੀ ਉਹ… 🌸🙏
            </div>
            <div className="shayari-card">
              आपका साथ घर की सबसे खूबसूरत पहचान है,<br/>
              आपकी मुस्कान में ही हर खुशी का अरमान है,<br/>
              आप रहें हमेशा खुश और रोशन ऐसे ही,<br/>
              क्योंकि आप सिर्फ भाभी नहीं, इस घर की जान हैं…
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
