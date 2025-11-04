
import React from 'react';

interface DisclaimerModalProps {
  onAccept: () => void;
}

const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ onAccept }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 max-w-lg w-full text-center transform transition-all animate-fade-in-up">
        <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ Medical Disclaimer</h2>
        <p className="text-text-secondary whitespace-pre-wrap text-left mb-6">
          This tool provides general information only. It is not medical advice. Consult healthcare providers before making dietary changes. Emergency symptoms (chest pain, difficulty swallowing, severe reflux) require immediate medical attention.
        </p>
        <button
          onClick={onAccept}
          className="w-full bg-primary hover:bg-primary-focus text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          I Understand and Accept
        </button>
      </div>
    </div>
  );
};

export default DisclaimerModal;
