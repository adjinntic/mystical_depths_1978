// 1970s Mystical Herald Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add groovy hover effects to article sections
    const articleSections = document.querySelectorAll('.article-section');
    articleSections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.2)';
            this.style.transition = 'all 0.3s ease';
        });

        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add interactive effects to planetary positions
    const planets = document.querySelectorAll('.planet');
    planets.forEach(planet => {
        planet.addEventListener('mouseenter', function() {
            const symbol = this.querySelector('.planet-symbol');
            const meaning = this.querySelector('.planet-meaning');
            
            symbol.style.transform = 'scale(1.3) rotate(15deg)';
            symbol.style.transition = 'all 0.4s ease';
            
            meaning.style.color = '#ffeaa7';
            meaning.style.fontStyle = 'normal';
            meaning.style.fontWeight = 'bold';
            meaning.style.transition = 'all 0.3s ease';
            
            this.style.background = 'rgba(255, 234, 167, 0.1)';
            this.style.borderLeftColor = '#ffeaa7';
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'all 0.3s ease';
        });

        planet.addEventListener('mouseleave', function() {
            const symbol = this.querySelector('.planet-symbol');
            const meaning = this.querySelector('.planet-meaning');
            
            symbol.style.transform = 'scale(1) rotate(0deg)';
            meaning.style.color = '#ccc';
            meaning.style.fontStyle = 'italic';
            meaning.style.fontWeight = 'normal';
            
            this.style.background = 'rgba(255, 255, 255, 0.05)';
            this.style.borderLeftColor = '#fdcb6e';
            this.style.transform = 'translateX(0)';
        });
    });

    // Add pulsing effect to Hebrew quote
    const hebrewQuote = document.querySelector('.hebrew-quote');
    if (hebrewQuote) {
        setInterval(() => {
            hebrewQuote.style.textShadow = '0 0 25px rgba(255, 234, 167, 0.8)';
            setTimeout(() => {
                hebrewQuote.style.textShadow = '0 0 15px rgba(255, 234, 167, 0.5)';
            }, 1000);
        }, 3000);
    }

    // Add groovy text effect to section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 20px #fd79a8, 0 0 30px #fd79a8';
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'all 0.3s ease';
        });

        title.addEventListener('mouseleave', function() {
            this.style.textShadow = 'none';
            this.style.transform = 'scale(1)';
        });
    });

    // Add sparkle effect to main headline
    const mainHeadline = document.querySelector('.main-headline');
    if (mainHeadline) {
        setInterval(() => {
            const sparkle = document.createElement('span');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            
            const rect = mainHeadline.getBoundingClientRect();
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            
            document.body.appendChild(sparkle);
            
            // Animate sparkle
            sparkle.animate([
                { opacity: 0, transform: 'scale(0) rotate(0deg)' },
                { opacity: 1, transform: 'scale(1) rotate(180deg)' },
                { opacity: 0, transform: 'scale(0) rotate(360deg)' }
            ], {
                duration: 2000,
                easing: 'ease-out'
            }).onfinish = () => sparkle.remove();
            
        }, 5000);
    }

    // Add typing effect to the Lazaroff intro
    const lazaroffIntro = document.querySelector('.lazaroff-intro p');
    if (lazaroffIntro) {
        const originalText = lazaroffIntro.textContent;
        lazaroffIntro.textContent = '';
        
        let index = 0;
        const typeInterval = setInterval(() => {
            lazaroffIntro.textContent += originalText[index];
            index++;
            
            if (index >= originalText.length) {
                clearInterval(typeInterval);
            }
        }, 50);
    }

    // Add rainbow effect to newspaper title on scroll
    let rainbowActive = false;
    const newspaperTitle = document.querySelector('.newspaper-title');
    
    window.addEventListener('scroll', () => {
        const scrollPercentage = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        
        if (scrollPercentage > 0.5 && !rainbowActive) {
            rainbowActive = true;
            newspaperTitle.style.background = 'linear-gradient(45deg, #ff6b35, #fd79a8, #fdcb6e, #00cec9, #a29bfe, #ff6b35)';
            newspaperTitle.style.backgroundSize = '600% 600%';
            newspaperTitle.style.animation = 'groovyText 2s ease-in-out infinite';
        } else if (scrollPercentage <= 0.5 && rainbowActive) {
            rainbowActive = false;
            newspaperTitle.style.background = 'linear-gradient(45deg, #fff, #ff6b35, #f7931e, #fff)';
            newspaperTitle.style.backgroundSize = '400% 400%';
            newspaperTitle.style.animation = 'groovyText 4s ease-in-out infinite';
        }
    });

    // Add click effect to historical events
    const events = document.querySelectorAll('.event');
    events.forEach(event => {
        event.addEventListener('click', function() {
            this.style.background = 'rgba(253, 203, 110, 0.2)';
            this.style.borderLeftColor = '#00cec9';
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'all 0.2s ease';
            
            setTimeout(() => {
                this.style.background = 'rgba(255, 255, 255, 0.05)';
                this.style.borderLeftColor = '#fdcb6e';
                this.style.transform = 'scale(1)';
            }, 1000);
        });
    });

    // Add dynamic glow effect to accent lines
    const accents = document.querySelectorAll('.header-accent, .headline-accent, .section-accent');
    accents.forEach(accent => {
        setInterval(() => {
            const randomIntensity = 0.3 + Math.random() * 0.4;
            accent.style.boxShadow = `0 0 ${20 + Math.random() * 20}px rgba(255, 107, 53, ${randomIntensity})`;
        }, 2000 + Math.random() * 3000);
    });

    // Add keyboard navigation for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowDown') {
            window.scrollBy(0, 100);
        } else if (e.key === 'ArrowUp') {
            window.scrollBy(0, -100);
        } else if (e.key === 'Home') {
            window.scrollTo(0, 0);
        } else if (e.key === 'End') {
            window.scrollTo(0, document.body.scrollHeight);
        }
    });

    // Add focus indicators for keyboard navigation
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '3px solid #fd79a8';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });

    // Console message for David's birthday
    console.log(`
    🎉 Happy Birthday David Lazaroff! 🎉
    
    Born: September 10, 1978 at 9:00 PM CDT in St. Louis, Missouri
    Hebrew Date: 9 Elul 5738
    Torah Portion: Ki Teitzei
    
    May your brilliant reign in the kingdoms of music and mensch continue to inspire! 
    
    The King in the field celebrates with you! 🎵✨
    `);

    // Add print functionality
    const printStyles = `
        @media print {
            .newspaper-container { 
                background: black !important; 
                color: white !important; 
            }
            * { 
                color: white !important; 
                background: transparent !important; 
            }
            .header-accent, .headline-accent, .section-accent { 
                background: #333 !important; 
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = printStyles;
    document.head.appendChild(styleSheet);

    // Final touch: Add a subtle particle effect
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = '#fdcb6e';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = '-10px';
        
        document.body.appendChild(particle);
        
        particle.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 20}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: 8000 + Math.random() * 4000,
            easing: 'linear'
        }).onfinish = () => particle.remove();
    }

    // Create particles occasionally
    setInterval(() => {
        if (Math.random() < 0.3) {
            createParticle();
        }
    }, 2000);

    console.log('🌟 The Mystical Herald is ready! Groovy vibes activated! 🌟');
});