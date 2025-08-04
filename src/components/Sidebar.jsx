import React from 'react'
import { FaHome } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { FaShoppingBag  } from "react-icons/fa";
import { IoIosWallet } from "react-icons/io";
import { FaYoutube } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { RiLogoutBoxRFill } from "react-icons/ri";
import { BiSolidConversation } from "react-icons/bi";

const Sidebar = ({bgColor,color}) => {
  return (
    <>
    <div className="side_bar_content" style={{
      backgroundColor:`${bgColor}`,
      color:`${color}`
    }}>
      <div className="top_content">
        <div className="items"><FaHome className="icons"/>Home</div>
        <div className="items"><IoMdNotifications className="icons"/>Notification</div>
        <div className="items"><FaShoppingBag className="icons" />Shop</div>
        <div className="items"><BiSolidConversation className="icons"/>Conversation</div>
        <div className="items">< IoIosWallet className="icons"/>Wallet</div>
        <div className="items">< FaYoutube className="icons"/>Subscription</div>
        <div className="items"><CgProfile className="icons"/>My Profile</div>
        </div>
        <div className="bottom_content items"><RiLogoutBoxRFill className="icons"/>Log Out</div>
        </div>
        </>
  )
}

export default Sidebar