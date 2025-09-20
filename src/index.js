import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Make React available globally for UI5 integration
window.React = React;
window.ReactDOM = ReactDOM;
window.App = App;

// Function to initialize React application
function initializeReact() {
    const container = document.getElementById('react-root');
    
    if (container && !window.reactInitialized) {
        try {
            const root = ReactDOM.createRoot(container);
            root.render(
                React.createElement(React.StrictMode, null,
                    React.createElement(App)
                )
            );
            
            window.reactInitialized = true;
            console.log('React application mounted successfully');
            
            // Set up global communication function for UI5
            window.updateReactFromUI5 = function(message) {
                console.log('Message from UI5:', message);
                // Trigger custom event that React can listen to
                window.dispatchEvent(new CustomEvent('ui5Message', { 
                    detail: { message: message }
                }));
            };
            
        } catch (error) {
            console.error('Error mounting React application:', error);
        }
    } else if (!container) {
        console.error('React root container not found');
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeReact);
} else {
    initializeReact();
}

// Also try to initialize after a short delay for UI5 compatibility
setTimeout(initializeReact, 500);

// Handle hot module replacement
if (module.hot) {
    module.hot.accept('./App', () => {
        initializeReact();
    });
}