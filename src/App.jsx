import React, { useState } from 'react';

const ChikaLanding = () => {
  const [lightOn, setLightOn] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleLightSwitch = () => {
    setLightOn(true);
    // Delay showing content to allow for the light reveal animation
    setTimeout(() => setShowContent(true), 800);
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      overflow: 'hidden',
      backgroundColor: 'black'
    }}>
      {/* Light Reveal Overlay */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'black',
          transition: 'all 1s ease-out',
          clipPath: lightOn ? 'circle(150% at 50% 50%)' : 'circle(0% at 50% 50%)',
          transformOrigin: 'center center',
          transform: lightOn ? 'scale(20)' : 'scale(0)',
          opacity: lightOn ? 0 : 1,
          pointerEvents: lightOn ? 'none' : 'auto'
        }}
      />
      
      {/* Turn On Light Button - Initial State */}
      {!lightOn && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10
        }}>
          <button
            onClick={handleLightSwitch}
            style={{
              padding: '16px 32px',
              backgroundColor: 'white',
              color: 'black',
              fontWeight: '600',
              fontSize: '18px',
              borderRadius: '50px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#f3f4f6';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'white';
              e.target.style.transform = 'scale(1)';
            }}
          >
            Turn On Light
          </button>
        </div>
      )}

      {/* Main Landing Page Content */}
      <div style={{
        width: '100%',
        height: '100%',
        transition: 'opacity 1s ease',
        opacity: showContent ? 1 : 0,
        backgroundColor: 'rgb(37, 34, 85)'
      }}>
        {/* Navigation Bar */}
        <nav style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          padding: '24px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1152px',
            margin: '0 auto'
          }}>
            {/* Logo */}
            <div style={{
              fontSize: '26px',
              fontWeight: 'bold',
              color: 'white'
            }}>
              Chika
            </div>
            
            {/* Navigation Links - Centered */}
            <div style={{
              display: 'flex',
              gap: '32px',
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '18px'
            }}>
              <a 
                href="#home" 
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  padding: '8px 0',
                  borderBottom: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#d1d5db';
                  e.target.style.fontSize = '26px';
                  e.target.style.borderBottomColor = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'white';
                  e.target.style.fontSize = '18px';
                  e.target.style.borderBottomColor = 'transparent';
                }}
              >
                Home
              </a>
              <a 
                href="#services" 
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  padding: '8px 0',
                  borderBottom: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#d1d5db';
                  e.target.style.fontSize = '26px';
                  e.target.style.borderBottomColor = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'white';
                  e.target.style.fontSize = '18px';
                  e.target.style.borderBottomColor = 'transparent';
                }}
              >
                Our Products
              </a>
              <a 
                href="#about" 
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  padding: '8px 0',
                  borderBottom: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#d1d5db';
                  e.target.style.fontSize = '26px';
                  e.target.style.borderBottomColor = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'white';
                  e.target.style.fontSize = '18px';
                  e.target.style.borderBottomColor = 'transparent';
                }}
              >
                About Us
              </a>
              <a 
                href="#contact" 
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  padding: '8px 0',
                  borderBottom: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#d1d5db';
                  e.target.style.fontSize = '26px';
                  e.target.style.borderBottomColor = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'white';
                  e.target.style.fontSize = '18px';
                  e.target.style.borderBottomColor = 'transparent';
                }}
              >
                Contact
              </a>
            </div>

            {/* Cart Icon - Right */}
            <button 
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                padding: '8px',
                transition: 'all 0.3s ease',
                borderRadius: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.transform = 'scale(1)';
              }}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L6 5H3m4 8v6a2 2 0 002 2h8a2 2 0 002-2v-6m-10 4h.01M19 17h.01" />
              </svg>
            </button>
          </div>
        </nav>

        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ flex: 1, position: 'relative', transform: 'scale(2.0)'}}>
            <iframe
              src="https://my.spline.design/untitled-n9S8YBHsD7jFxScQDwABV7I8/"
              frameBorder="0"
              width="100%"
              height="100%"
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
              title="Chika 3D Animation"
            />
          </div>

          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
            padding: '32px'
          }}>
            <div style={{
              maxWidth: '1024px',
              margin: '0 auto',
              textAlign: 'center'
            }}>
              <h1 style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '16px',
                lineHeight: '1.1'
              }}>
                Cultivating a new era of companionship
              </h1>
              
              <button style={{
                marginTop: '32px',
                padding: '16px 32px',
                backgroundColor: 'white',
                color: 'black',
                fontWeight: '600',
                fontSize: '18px',
                borderRadius: '50px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#f3f4f6';
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'white';
                e.target.style.transform = 'scale(1)';
              }}>
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Animation for Spline */}
      {showContent && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}>
          <div style={{
            color: 'white',
            fontSize: '18px',
            transition: 'opacity 1s ease',
            transitionDelay: '0.5s',
            opacity: showContent ? 0 : 1
          }}>
            Loading experience...
          </div>
        </div>
      )}
    </div>
  );
};

export default ChikaLanding;