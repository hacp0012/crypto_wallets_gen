# 💰 Multi-Chain Wallet Generator

A high-performance, secure, and client-side cryptocurrency wallet generator. Generate thousands of paired **Ethereum** and **Tron** wallets in seconds, with optional AES-256 encryption for the private data.

## 🚀 Features

- **Cross-Chain Pairs**: Generates an Ethereum (ETH) and a Tron (TRX) address for every mnemonic.
- **Reference Keys**: Each pair is linked by a unique `ref` (reference key) for easy identification in your database.
- **Client-Side Only**: All generation and encryption happen in your browser. No data is ever sent to a server.
- **AES-256 Encryption**: Secure your `private.json` file with a password. If enabled, mnemonics and private keys are encrypted before download.
- **High Performance**: Uses chunked processing to keep the UI responsive even when generating 10,000+ wallets.

---

## 🛠️ Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Steps

1. **Clone the repository** (or download the source):

   ```bash
   git clone <repository-url>
   cd crypto_gen
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📖 How to Use (Step-by-Step)

### 1. Configuration

- **Number of Wallets**: Enter the total amount of wallet pairs you wish to generate.
- **Reference Key Length**: Set the length of the `ref` string (e.g., 10 characters). This key is common to both the ETH and TRX addresses in a pair.

### 2. Security Settings

- **Encrypt Private Keys**: Check this box if you want to protect your sensitive data.
- **Password**: If encryption is enabled, enter a strong password. This password is required to decrypt the `private.json.aes` file later. **Do not lose it!**

### 3. Generation

- Click **"Start Generation"**.
- Monitor the progress bar. The app processes wallets in batches to ensure your browser doesn't freeze.

### 4. Downloading Results

Once finished, you will be prompted to download two files:

#### 📄 `public.json`

Contains non-sensitive data. Safe to import into your public databases or display to users.

- **Format**: Array of objects.
- **Fields**: `ref`, `wallets` (array of `address` and `type`).

#### 🔐 `private.json` (or `private.json.aes`)

Contains highly sensitive data. **Store this file in a secure, offline location.**

- **Format**: Array of objects (or a base64 encrypted string if AES is enabled).
- **Fields (if decrypted)**: `ref`, `wallets` (array of `type`, `mnemonic`, `privateKey`, `address`).

---

## 🛡️ Security Note

Generating private keys in a browser environment carries risks. Ensure you are running this on a clean, trusted machine. For maximum security, disconnect from the internet after loading the page and before starting the generation.

## 📄 License

This project is licensed under the MIT License.
