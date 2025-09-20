import React, { useState, useEffect } from 'react';

function App() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('');
    const [ui5Message, setUi5Message] = useState('No messages from UI5 yet...');
    const [ui5Status, setUi5Status] = useState('Checking...');

    useEffect(() => {
        // Check UI5 status
        const checkUI5 = () => {
            if (window.sap && window.sap.ui) {
                setUi5Status('✅ UI5 Loaded');
            } else {
                setUi5Status('⏳ UI5 Loading...');
            }
        };

        checkUI5();
        const statusInterval = setInterval(checkUI5, 1000);

        // Listen for messages from UI5
        const handleUI5Message = (event) => {
            setUi5Message(event.detail.message);
        };

        window.addEventListener('ui5Message', handleUI5Message);

        return () => {
            clearInterval(statusInterval);
            window.removeEventListener('ui5Message', handleUI5Message);
        };
    }, []);

    const handleClick = () => {
        const newCount = count + 1;
        setCount(newCount);
        setMessage(`React button clicked ${newCount} times!`);
    };

    const sendToUI5 = () => {
        const msg = `Hello from React! Count: ${count}, Time: ${new Date().toLocaleTimeString()}`;
        
        // Try to send to SSC component
        if (window.sscComponent && window.sscComponent.updateFromReact) {
            window.sscComponent.updateFromReact(msg);
            setMessage('Message sent to SSC Component!');
        } else {
            setMessage('SSC Component not ready yet');
            console.warn('SSC Component not available for communication');
        }
    };

    const containerStyle = {
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        color: 'white',
        fontFamily: 'system-ui, -apple-system, sans-serif'
    };

    const cardStyle = {
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        padding: '20px',
        margin: '15px 0',
        border: '1px solid rgba(255, 255, 255, 0.2)'
    };

    const buttonStyle = {
        background: 'rgba(255, 255, 255, 0.9)',
        color: '#333',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '25px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        margin: '5px',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
    };

    const secondaryButtonStyle = {
        ...buttonStyle,
        background: 'rgba(255, 255, 255, 0.7)'
    };

    return (
        <div style={containerStyle}>
            <h1 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '2.5rem' }}>
                React Application
            </h1>
            
            <div style={cardStyle}>
                <h3>Application Status</h3>
                <p>React: ✅ Running</p>
                <p>UI5: {ui5Status}</p>
                <p>SSC Component: {window.sscComponent ? '✅ Connected' : '⏳ Loading...'}</p>
            </div>

            <div style={cardStyle}>
                <h3>React Controls</h3>
                <button 
                    style={buttonStyle}
                    onClick={handleClick}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    Click Me ({count})
                </button>
                
                <button 
                    style={secondaryButtonStyle}
                    onClick={sendToUI5}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    Send to SSC Component
                </button>
                
                {message && (
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        padding: '10px',
                        borderRadius: '8px',
                        marginTop: '10px',
                        borderLeft: '4px solid white'
                    }}>
                        {message}
                    </div>
                )}
            </div>

            <div style={cardStyle}>
                <h3>Messages from UI5</h3>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '15px',
                    borderRadius: '8px',
                    fontFamily: 'monospace',
                    wordBreak: 'break-word'
                }}>
                    {ui5Message}
                </div>
            </div>

            <div style={cardStyle}>
                <h3>React Features</h3>
                <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
                    <li>Modern React with Hooks</li>
                    <li>State management</li>
                    <li>Event handling</li>
                    <li>Cross-framework communication</li>
                    <li>Real-time UI updates</li>
                </ul>
            </div>
        </div>
    );
}

export default App;