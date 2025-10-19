import React from 'react';
import { useLocation } from 'react-router-dom';
import '../../styles/components/CheckoutSteps.css';

const CheckoutSteps = () => {
  const location = useLocation();
  const currentStep = location.pathname;

  const steps = [
    { path: '/cart', label: 'Cart', number: 1 },
    { path: '/checkout', label: 'Checkout', number: 2 },
    { path: '/confirmation', label: 'Confirmation', number: 3 }
  ];

  const getStepStatus = (stepPath) => {
    if (stepPath === currentStep) return 'current';
    
    const stepIndex = steps.findIndex(step => step.path === stepPath);
    const currentIndex = steps.findIndex(step => step.path === currentStep);
    
    return stepIndex < currentIndex ? 'completed' : 'pending';
  };

  return (
    <div className="checkout-steps">
      {steps.map((step, index) => (
        <div key={step.path} className={`step ${getStepStatus(step.path)}`}>
          <div className="step-number">
            {getStepStatus(step.path) === 'completed' ? (
              <i className="fas fa-check"></i>
            ) : (
              step.number
            )}
          </div>
          <span className="step-label">{step.label}</span>
          {index < steps.length - 1 && <div className="step-connector"></div>}
        </div>
      ))}
    </div>
  );
};

export default CheckoutSteps;