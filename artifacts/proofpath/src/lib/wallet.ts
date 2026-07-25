// Monad Testnet chain config for window.ethereum
export const MONAD_TESTNET = {
  chainId: '0x279F', // 10143 in hex
  chainName: 'Monad Testnet',
  nativeCurrency: { name: 'Monad', symbol: 'MON', decimals: 18 },
  rpcUrls: ['https://testnet-rpc.monad.xyz'],
  blockExplorerUrls: ['https://testnet.monadexplorer.com'],
};

export const EXPLORER_TX_URL = (hash: string) =>
  `https://testnet.monadexplorer.com/tx/${hash}`;

/** Ask MetaMask to switch to Monad Testnet, adding it if not present. */
export async function switchToMonad(): Promise<void> {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: MONAD_TESTNET.chainId }],
    });
  } catch (err: any) {
    // 4902 = chain not added yet
    if (err?.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [MONAD_TESTNET],
      });
    } else {
      throw err;
    }
  }
}

/** Request accounts and return the first address. */
export async function requestAccounts(): Promise<string> {
  if (!window.ethereum) throw new Error('MetaMask not installed');
  const accounts: string[] = await window.ethereum.request({
    method: 'eth_requestAccounts',
  });
  if (!accounts[0]) throw new Error('No accounts returned');
  return accounts[0];
}

/** Get current chain ID as a hex string. */
export async function getChainId(): Promise<string> {
  if (!window.ethereum) return '';
  return window.ethereum.request({ method: 'eth_chainId' });
}
