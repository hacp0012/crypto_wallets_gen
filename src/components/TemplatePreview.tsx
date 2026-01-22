import React from "react";

const publicTemplate = [
  {
    ref: "abc123def4",
    wallets: [
      { address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e", type: "ethereum" },
      { address: "TCvz7N9dMvQW6h2p8L2d... ", type: "tron" },
    ],
  },
];

const privateTemplate = [
  {
    ref: "abc123def4",
    wallets: [
      {
        type: "ethereum",
        mnemonic: "word1 word2 ... word12",
        privateKey: "0x...",
        address: "0x...",
      },
      {
        type: "tron",
        mnemonic: "word1 word2 ... word12",
        privateKey: "...",
        address: "T...",
      },
    ],
  },
];

const TemplatePreview: React.FC = () => {
  return (
    <div className="template-section">
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h3>📄 public.json template</h3>
        <pre>{JSON.stringify(publicTemplate, null, 2)}</pre>
      </div>
      <div className="card">
        <h3>🔐 private.json template</h3>
        <pre>{JSON.stringify(privateTemplate, null, 2)}</pre>
      </div>
    </div>
  );
};

export default TemplatePreview;
