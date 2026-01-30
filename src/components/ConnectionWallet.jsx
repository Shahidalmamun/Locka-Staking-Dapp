import { useWeb3 } from "../context/Web3Context";

const ConnectionWallet = () => {

    const {connectWallet, isConnecting, error, isMetaMaskInstalled} = useWeb3();

  return (
    <div>
      <h2>Welcome to Yeldium</h2>
      <p>
        A decentralized staking protocol delivering transparent rewards, 
        automated yield, and full asset control.
      </p>

        {!isMetaMaskInstalled() ? (
        <>
        <p>Please install MetaMask to use this dApp.</p>
        <button onClick={() => window.open("https://metamask.io/download.html", "_blank")}>
            Install Metamask
        </button>
      </>
      ): (
        <button onclick ={connectWallet} disabled={isConnecting}>
            {isConnecting ? "Connecting" : "Connect Wallet"}
        </button>
      )}

      {error && {error}}

      <div>
        <h3>Features</h3>
        <ul>
            <li>Non-Custodial Staking</li>
            <li>Optimized On-Chain Yield</li>
            <li>Instant Rewards Tracking</li>
            <li>Flexible Lock Periods</li>
            <li>Gas-Efficient Contracts</li>
            <li>Secure by Design</li>
        </ul>
      </div>
    </div>
  );
};

export default ConnectionWallet;
