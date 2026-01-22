import { useState, useEffect } from "react";
import { HDNodeWallet } from "ethers";
import * as bip39 from "bip39";
import CryptoJS from "crypto-js";
import type { PublicBook, PrivateBook } from "./types";
import "./App.css";

// Polyfill check
import { Buffer } from "buffer";
if (typeof window !== "undefined") {
  window.Buffer = Buffer;
}

// @ts-ignore
import TronWeb from "tronweb";

// Utils & Components
import { generateRandomRef } from "./utils/helpers";
import GeneratorForm from "./components/GeneratorForm";
import TemplatePreview from "./components/TemplatePreview";
import TutorialModal from "./components/TutorialModal";

// Constants
const ETH_PATH = "m/44'/60'/0'/0/0";

function App() {
  const [config, setConfig] = useState({
    count: 5000,
    refLength: 10,
    encrypt: false,
    password: "",
  });

  const [status, setStatus] = useState<"idle" | "generating" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [showTutorial, setShowTutorial] = useState(false);
  const [generatedFiles, setGeneratedFiles] = useState<{
    publicJson: string | null;
    privateJson: string | null;
    encryptionEnabled: boolean;
  }>({ publicJson: null, privateJson: null, encryptionEnabled: false });

  const [tronWeb, setTronWeb] = useState<any>(null);

  useEffect(() => {
    try {
      // @ts-ignore
      let Constructor = TronWeb;
      // @ts-ignore
      if (typeof Constructor !== "function" && Constructor.TronWeb) {
        // @ts-ignore
        Constructor = Constructor.TronWeb;
      }
      // @ts-ignore
      if (typeof Constructor !== "function" && Constructor.default) {
        // @ts-ignore
        Constructor = Constructor.default;
      }

      if (typeof Constructor === "function") {
        const C = Constructor as any;
        const tw = new C({
          fullNode: "https://api.trongrid.io",
          solidityNode: "https://api.trongrid.io",
          eventServer: "https://api.trongrid.io",
        });
        setTronWeb(tw);
      }
    } catch (e) {
      console.error("TronWeb init failed", e);
      setLogs((prev) => [...prev, "Error initializing TronWeb: " + e]);
    }
  }, []);

  const handleStart = async () => {
    if (!tronWeb) {
      alert("TronWeb not initialized. Please reload or check console.");
      return;
    }

    if (config.encrypt && !config.password) {
      alert("Please enter a password for encryption.");
      return;
    }

    setStatus("generating");
    setProgress(0);
    setLogs(["Starting generation..."]);
    setGeneratedFiles({ publicJson: null, privateJson: null, encryptionEnabled: false });

    setTimeout(() => generateWallets(), 100);
  };

  const generateWallets = async () => {
    const { count, refLength, encrypt, password } = config;
    const publicBook: PublicBook = [];
    const privateBook: PrivateBook = [];

    const batchSize = 10;
    let processed = 0;

    const processBatch = async () => {
      try {
        const limit = Math.min(processed + batchSize, count);
        for (let i = processed; i < limit; i++) {
          const mnemonic = bip39.generateMnemonic();
          const currentRef = generateRandomRef(refLength);

          const ethNode = HDNodeWallet.fromPhrase(mnemonic, "", ETH_PATH);
          const ethWallet = ethNode;

          const tronNode = HDNodeWallet.fromPhrase(mnemonic, "", "m/44'/195'/0'/0/0");
          const tronPrivateKey = tronNode.privateKey;
          const tronKeyForAddress = tronPrivateKey.startsWith("0x") ? tronPrivateKey.slice(2) : tronPrivateKey;
          const tronAddress = tronWeb.address.fromPrivateKey(tronKeyForAddress);

          if (!tronAddress) throw new Error("Failed to generate Tron address");

          publicBook.push({
            ref: currentRef,
            wallets: [
              { address: ethWallet.address, type: "ethereum" },
              { address: tronAddress, type: "tron" },
            ],
          });

          privateBook.push({
            ref: currentRef,
            wallets: [
              {
                type: "ethereum",
                mnemonic: mnemonic,
                privateKey: ethWallet.privateKey,
                address: ethWallet.address,
              },
              {
                type: "tron",
                mnemonic: mnemonic,
                privateKey: tronPrivateKey,
                address: tronAddress,
              },
            ],
          });
        }

        processed = limit;
        setProgress(Math.floor((processed / count) * 100));

        if (processed < count) {
          setTimeout(processBatch, 0);
        } else {
          finishGeneration(publicBook, privateBook, encrypt, password);
        }
      } catch (e: any) {
        console.error(e);
        setLogs((prev) => [...prev, "Error: " + e.message]);
        setStatus("idle");
      }
    };

    processBatch();
  };

  const finishGeneration = (publicBook: PublicBook, privateBook: PrivateBook, encrypt: boolean, password: string) => {
    const publicJson = JSON.stringify(publicBook, null, 2);
    let privateJson = JSON.stringify(privateBook, null, 2);

    if (encrypt) {
      const key = CryptoJS.SHA256(password);
      const iv = CryptoJS.lib.WordArray.random(16);
      const encrypted = CryptoJS.AES.encrypt(privateJson, key, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      });

      const combined = iv.clone().concat(encrypted.ciphertext);
      privateJson = CryptoJS.enc.Base64.stringify(combined);
    }

    setGeneratedFiles({
      publicJson,
      privateJson,
      encryptionEnabled: encrypt,
    });
    setStatus("done");
    setLogs((prev) => [...prev, "Generation complete!"]);
  };

  return (
    <div className="container">
      <header>
        <div>
          <h1>💰 Multi-Chain Wallet Generator</h1>
          <p className="subtitle">Securely generate thousands of cross-chain wallets in seconds.</p>
        </div>
        <button className="help-btn" onClick={() => setShowTutorial(true)}>
          ❓ How to use
        </button>
      </header>

      <div className="main-layout">
        <GeneratorForm
          config={config}
          setConfig={setConfig}
          status={status}
          progress={progress}
          logs={logs}
          handleStart={handleStart}
          generatedFiles={generatedFiles}
        />

        <TemplatePreview />
      </div>

      {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}
    </div>
  );
}

export default App;
