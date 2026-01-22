import React from "react";
import { downloadFile } from "../utils/helpers";

interface GeneratorFormProps {
  config: any;
  setConfig: (config: any) => void;
  status: string;
  progress: number;
  logs: string[];
  handleStart: () => void;
  generatedFiles: {
    publicJson: string | null;
    privateJson: string | null;
    encryptionEnabled: boolean;
  };
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({
  config,
  setConfig,
  status,
  progress,
  logs,
  handleStart,
  generatedFiles,
}) => {
  return (
    <div className="card">
      <h3>Settings</h3>
      <div className="form-group">
        <label>Number of Wallets</label>
        <input
          type="number"
          value={config.count}
          onChange={(e) => setConfig({ ...config, count: parseInt(e.target.value) || 0 })}
          disabled={status === "generating"}
        />
      </div>

      <div className="form-group">
        <label>Reference Key Length (Ref)</label>
        <input
          type="number"
          value={config.refLength}
          onChange={(e) => setConfig({ ...config, refLength: parseInt(e.target.value) || 0 })}
          disabled={status === "generating"}
        />
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={config.encrypt}
            onChange={(e) => setConfig({ ...config, encrypt: e.target.checked })}
            disabled={status === "generating"}
          />
          Encrypt Private Keys (AES-256)
        </label>
      </div>

      {config.encrypt && (
        <div className="form-group">
          <label>Encryption Password</label>
          <input
            type="password"
            value={config.password}
            onChange={(e) => setConfig({ ...config, password: e.target.value })}
            placeholder="Enter strong password"
            disabled={status === "generating"}
          />
        </div>
      )}

      <div className="supported-types">
        <span className="badge eth">Ethereum (ETH)</span>
        <span className="badge tron">Tron (TRX)</span>
      </div>

      <div className="actions" style={{ marginTop: "2rem" }}>
        {status !== "generating" && (
          <button onClick={handleStart} className="primary-btn">
            {status === "idle" ? "Start Generation" : "Regenerate"}
          </button>
        )}
      </div>

      {status === "generating" && (
        <div className="progress-section">
          <p>Generating... {progress}%</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      {status === "done" && (
        <div className="results-section">
          <h3>✅ Generation Complete</h3>
          <div className="download-buttons">
            <button onClick={() => downloadFile(generatedFiles.publicJson!, "public.json")} className="secondary-btn">
              Download public.json
            </button>
            <button
              onClick={() =>
                downloadFile(
                  generatedFiles.privateJson!,
                  generatedFiles.encryptionEnabled ? "private.json.aes" : "private.json",
                )
              }
              className="secondary-btn"
            >
              Download {generatedFiles.encryptionEnabled ? "private.json.aes" : "private.json"}
            </button>
          </div>
        </div>
      )}

      <div className="logs">
        {logs.slice(-3).map((log, i) => (
          <div key={i}>{log}</div>
        ))}
      </div>
    </div>
  );
};

export default GeneratorForm;
