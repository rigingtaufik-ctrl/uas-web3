// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Donation {
    address public owner;
    uint256 public totalDonation;

    event Donated(address indexed donor, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    // fungsi donasi
    function donate() public payable {
        require(msg.value > 0, "Donation must be greater than 0");
        totalDonation += msg.value;
        emit Donated(msg.sender, msg.value);
    }

    // cek saldo kontrak
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }

    // tarik dana (hanya owner)
    function withdraw() public {
        require(msg.sender == owner, "Not owner");
        payable(owner).transfer(address(this).balance);
    }
}
