import React from 'react';

const Modal = ({ onClose, title, children }) => (
  <div 
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1050
    }}
    onClick={onClose}
  >
    <div 
      className="bg-white rounded p-4" 
      style={{ maxWidth: '500px', width: '90%', maxHeight: '90vh', overflowY: 'auto' }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">{title}</h4>
        <button onClick={onClose} className="btn-close" aria-label="Close"></button>
      </div>
      {children}
    </div>
  </div>
);

export default Modal;