import React, { useRef } from 'react';
import styled, { keyframes } from 'styled-components';

// Keyframes for animations
const bounceAnimation = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const fadeIn = keyframes`
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const scaleUp = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const StyledHeroSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: 100px 20px 70px;
  background: transparent;  /* No background */
  color: white;
  position: relative;
  text-align: center;
  font-family: 'Fira Sans', sans-serif;
  z-index: 1;
  overflow: hidden;
  @media (prefers-reduced-motion: reduce) {
    & * { animation: none !important; opacity: 1 !important; transition: none !important; }
  }

  @media (max-width: 768px) {
    padding: 100px 10px 60px;
  }
`;

const HeroText = styled.p`
  font-size: clamp(18px, 2vw, 22px);
  color: rgba(255, 255, 255, 0.9); /* Slightly faded white */
  font-weight: 600;
  margin: 0;
  letter-spacing: 2px;
  opacity: 0;
  animation: ${fadeIn} 1s forwards;
  animation-delay: 0.1s;
  text-transform: uppercase;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3), 0 0 24px rgba(255, 255, 255, 0.12); /* Glowing effect */

  @media (max-width: 768px) {
    font-size: clamp(16px, 3vw, 20px);
  }
`;

const HeroHeading = styled.h1`
  font-size: clamp(40px, 6vw, 88px);
  font-family: 'Poppins', sans-serif;
  font-weight: 800;
  color: white;
  margin: 20px 0;
  letter-spacing: -0.045em;
  overflow-wrap: anywhere;
  max-width: 100%;
  text-transform: uppercase;
  opacity: 0;
  animation: ${scaleUp} 1s forwards;
  animation-delay: 0.25s;
  text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.7), 0 0 24px rgba(255, 255, 255, 0.12); /* Soft glowing effect */

  @media (max-width: 768px) {
    font-size: clamp(30px, 7.5vw, 60px);
  }
`;

const HeroDescription = styled.div`
  font-size: clamp(20px, 2.5vw, 24px);
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  margin: 15px 0;
  opacity: 0;
  animation: ${fadeIn} 1s forwards;
  animation-delay: 0.4s;

  .highlight {
    position: relative;
    display: inline-block;
    color: #3498db;  /* Blue color for the highlight */
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 1px;
    padding: 0.4rem 0.8rem;
    border-radius: 30px;
    border: 2px solid #3498db;  /* Blue border */
    margin: 0.5rem;
    font-size: clamp(0.85rem, 2.5vw, 1.2rem);
    transition: all 0.3s ease;
    box-shadow: 0px 0px 15px rgba(52, 152, 219, 0.6);  /* Blue glow effect */

    &:hover {
      background: #3498db;
      color: white;
      box-shadow: 0px 0px 20px rgba(52, 152, 219, 1);  /* Hover glow effect */
    }

    &::before {
      content: "";
      position: absolute;
      top: -6px;
      left: -6px;
      right: -6px;
      bottom: -6px;
      border-radius: 30px;
      border: 1px solid rgba(52, 152, 219, 0.35);
      z-index: -1;
      transition: all 0.3s ease;
    }

    &:hover::before {
      border: 2px solid white;
    }
  }
`;


// Add fade-in and scale-up animations to the button
const ScrollButton = styled.button`
  padding: 12px 30px;
  font-size: 16px;
  font-weight: bold;
  color: white;
  background: transparent;
  border: 2px solid #3498db;
  border-radius: 50px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s ease;
  margin-top: 30px;
  position: relative;
  z-index: 2;
  text-transform: uppercase;
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.3);

  opacity: 0;
  animation: ${fadeIn} 1s forwards, ${scaleUp} 1s forwards;
  animation-delay: 0.55s; /* Delay it slightly after the rest */

  &:hover {
    background: white;
    color: #3498db; /* Blue color on hover */
    transform: translateY(-3px);
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.7);
  }

  svg {
    margin-left: 10px;
    width: 24px;
    height: 24px;
    animation: ${bounceAnimation} 1.5s infinite;
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
  }
`;

const Hero = () => {
  const heroRef = useRef(null);
  const moveLight = e => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    heroRef.current.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
    heroRef.current.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
  };
  // Scroll to About Section
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('projects');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <StyledHeroSection id="home" ref={heroRef} onPointerMove={moveLight}>
      <div className="hero-orbit" aria-hidden="true" />
      <div className="hero-index">INDEPENDENT DESIGN &amp; DEVELOPMENT / STOCKHOLM</div>
      <HeroText>Hi, My Name is</HeroText>
      <HeroHeading>Lasha Alkhazishvili</HeroHeading>
      <HeroDescription>
        <span className="highlight">Digital Designer &amp; Developer</span><br />Based in Stockholm
      </HeroDescription>

      {/* About Me Button */}
      <ScrollButton onClick={scrollToAbout}>
        Explore my work
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 16.5l-6-6h12z" />
        </svg>
      </ScrollButton>
      <a className="hero-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
      <div className="hero-bottom" aria-hidden="true">DESIGN · CODE · EXPERIENCE</div>
    </StyledHeroSection>
  );
};

export default Hero;
