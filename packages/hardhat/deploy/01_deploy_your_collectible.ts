import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";
import { Contract } from "ethers";

const deployYourCollectible: DeployFunction = async function (
  hre: HardhatRuntimeEnvironment
) {
  const { deployments, getNamedAccounts, ethers, network } = hre;
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();

  console.log(`\n🚀 Deploying YourCollectible to ${network.name}...`);
  console.log(`👤 Deployer: ${deployer}`);

  // Deploy
  const deployment = await deploy("YourCollectible", {
    from: deployer,
    args: [], // no constructor args
    log: true,
    autoMine: true,
  });

  console.log(`✅ YourCollectible deployed at: ${deployment.address}`);

  // Attach contract instance
  const yourCollectible: Contract = await ethers.getContract("YourCollectible", deployer);

  // Optional: do some setup after deploy (e.g. mint a test NFT)
  // const tx = await yourCollectible.safeMint(deployer, "ipfs://...");
  // await tx.wait();
  // console.log(`🎨 Minted test NFT to ${deployer}`);

  // Print explorer link if available
  if (network.name === "sepolia") {
    console.log(`🔗 Explorer: https://sepolia.etherscan.io/address/${deployment.address}`);
  } else if (network.name === "ShakaLaka_chain") {
    console.log(`🔗 Explorer: https://0x4e4542a7.explorer.aurora-cloud.dev/address/${deployment.address}`);
  }
};

export default deployYourCollectible;
deployYourCollectible.tags = ["YourCollectible"];
