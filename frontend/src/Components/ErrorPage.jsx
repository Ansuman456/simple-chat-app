import React from 'react';
import { useRouteError } from 'react-router-dom';
import './ErrorPage.css';

const ErrorPage = () => {
  const error = useRouteError();
  
  return (
    <div className="error-page">
      <div className="error-content">
        <h1>Oops!</h1>
        <p>Sorry, an unexpected error has occurred.</p>
        <p className="error-message">
          <i>{error.statusText || error.message}</i>
        </p>
        <button 
          className="back-button"
          onClick={() => window.location.href = '/'}
        >
          Go back to Login
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;