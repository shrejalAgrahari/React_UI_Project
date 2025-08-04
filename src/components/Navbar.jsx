import React from 'react'
import { MdSearch } from "react-icons/md";
import { IoFilter } from "react-icons/io5";
import { BsToggle2Off } from "react-icons/bs";
import { BsToggle2On } from "react-icons/bs";

const Navbar = ({bgColor,color ,toggleButton,toggle}) => {
  const bgcolor=color=="black"?"#cbc5c5":"black"
  return (
    <>
      <div className="nav_bar" style={{backgroundColor:`${bgcolor}`}} >
        <div className="logo" style={{
      backgroundColor:`${bgColor}`,
      color:`${color}`
    }}>WDM
          <div onClick={toggleButton}>
            {toggle?(<BsToggle2On/>):(
              <BsToggle2Off/>
            )}
            {" "}
          </div>
        </div>
          <div className="search"style={{
      backgroundColor:`${bgColor}`,
      color:`${color}`
    }}>
            <div className="left"> < MdSearch /> Search here...</div>
            <div className="right"> <IoFilter/> Filters</div>
            </div>
            <div className="seller"style={{
      backgroundColor:`${bgColor}`,
      color:`${color}`
    }}>Become a Seller</div>
        </div>
   </>
  )
}

export default Navbar