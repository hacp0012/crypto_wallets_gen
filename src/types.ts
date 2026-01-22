export interface PublicWalletItem {
  ref: string;
  wallets: {
    address: string;
    type: "ethereum" | "tron";
  }[];
}

export type PublicBook = PublicWalletItem[];

export interface PrivateWalletItem {
  ref: string;
  wallets: {
    type: "ethereum" | "tron";
    mnemonic: string;
    privateKey: string;
    address: string;
  }[];
}

export type PrivateBook = PrivateWalletItem[];
