import React from "react";

interface TutorialModalProps {
  onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>🚀 Quick Tutorial</h2>

        <div className="tutorial-step">
          <h4>1. Configure</h4>
          <p>
            Choose how many wallets you want to generate. Set the length of the <code>ref</code> key, which is a unique
            identifier shared by the Ethereum and Tron wallets in a pair.
          </p>
        </div>

        <div className="tutorial-step">
          <h4>2. Security (Optional)</h4>
          <p>
            Enable AES encryption to protect your mnemonic and private keys. If enabled, the <code>private.json</code> will be
            encrypted using your password. You will need this exact password to decrypt it later.
          </p>
        </div>

        <div className="tutorial-step">
          <h4>3. Generate & Download</h4>
          <p>
            Click "Start Generation". Once finished, you'll get two files:
            <br />- <b>public.json</b>: Contains addresses and refs (safe to share).
            <br />- <b>private.json</b>: Contains mnemonics and private keys (KEEP SECURE!).
          </p>
        </div>

        <div className="tutorial-step">
          <h4>4. Supported Networks</h4>
          <p>
            Each <code>ref</code> generates a paired <b>Ethereum</b> and <b>Tron</b> wallet derived from the same mnemonic.
          </p>
        </div>

        <button className="primary-btn" onClick={onClose}>
          Got it!
        </button>
      </div>
    </div>
  );
};

export default TutorialModal;
