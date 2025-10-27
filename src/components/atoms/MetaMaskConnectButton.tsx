"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import React from "react";

const MetaMaskConnectButton = () => {
  return (
    <ConnectButton
      label="Connect Rabby Wallet"
      accountStatus={"avatar"}
      showBalance={false} // Ẩn balance để gọn gàng
      chainStatus="icon" // Hiển thị tên chain
    />
  );
};

export default MetaMaskConnectButton;
