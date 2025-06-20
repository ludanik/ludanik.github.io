import React, { useState, useEffect } from 'react';

const HomePage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(true)

  //choose the screen size 
const handleResize = () => {
  if (window.innerWidth < 720) {
      setIsMobile(true)
  } else {
      setIsMobile(false)
  }
}
  useEffect(() => {
  window.addEventListener("load", handleResize)
})

  useEffect(() => {
  window.addEventListener("focus", handleResize)
})

  useEffect(() => {
  window.addEventListener("resize", handleResize)
})

  useEffect(() => {
    // Set initial theme
    document.documentElement.className = isDarkMode ? 'dark' : 'light';
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={isDarkMode ? 'dark' : 'light'}>
      {/* Theme Toggle Button */}
      <button 
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
      {isDarkMode ? (
  // Moon/dark mode SVG
          <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" class="svg-inline--fa fa-sun h-5 w-5" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg>

) : (
  // Sun/light mode SVG  
        <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="moon" class="svg-inline--fa fa-moon h-5 w-5" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"></path></svg>

)}
      </button>

      <div className="my-container center">
        {/* Main Profile Card */}
        <div className="my-card">
          {/* Introduction Text */}
          <div className="mb-8">
            <p className="text-xl mb-6">
              👋 Hey, I'm <span className="font-medium">Ian!</span> I'm a software engineer who enjoys exploring 
              different corners of tech, from web apps to robots to whatever 
              catches my curiosity next.
            </p>
            <p className="text-xl">
              Outside of coding, I enjoy flying (and occasionally crashing) FPV 
              drones, rock climbing, and weightlifting.
            </p>
          </div>

          {/* Social Icons Row */}
          <div className="flex justify-center items-center gap-6 mb-8">
            <a href="https://github.com/ludanik" className="neu-button w-14 h-14 rounded-xl text-github active:bg-github active:text-primary-background">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            
            <a href="https://www.linkedin.com/in/ianludanik/" className="neu-button w-14 h-14 rounded-xl text-linkedin active:bg-linkedin active:text-primary-background">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            <a href="mailto:ludanikian@gmail.com" className="neu-button w-14 h-14 rounded-xl text-gmail active:bg-gmail active:text-primary-background">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </a>
          </div>
          {isMobile ? (
          <div className="flex flex-column gap-4 mb-8">
            <a className="neu-button w-full text-2xl font-medium" href="https://drive.google.com/file/d/1HfoTa-C2M2GfTO01egB3A7RMKIgZ4d8S/view">
              Resume
            </a>
            <a href="https://github.com/ludanik" className="neu-button w-full text-2xl font-medium">
              Projects
            </a>
            <a className="neu-button w-full text-2xl font-medium" href="https://cal.com/ludanik/">
              Let's Chat
            </a>
          </div>
) : (
          <div className="flex gap-4 mb-8">
            <a className="neu-button w-full text-2xl font-medium" href="https://drive.google.com/file/d/1HfoTa-C2M2GfTO01egB3A7RMKIgZ4d8S/view">
              Resume
            </a>
            <a href="https://github.com/ludanik" className="neu-button w-full text-2xl font-medium">
              Projects
            </a>
            <a className="neu-button w-full text-2xl font-medium" href="https://cal.com/ludanik/">
              Let's Chat
            </a>
          </div>
)}
          
        </div>
      </div>
    </div>
  );
};

export default HomePage;