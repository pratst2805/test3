import React from 'react'
import Logo from "../../Assets/Logos/logo512.svg"

import { BiSolidDollarCircle } from "react-icons/bi";

import { IoIosArrowDown } from "react-icons/io";
import { FaCircleUser } from "react-icons/fa6";
const Header =()=>{

    return(

        <div style={{background:"white", padding:"20px 40px", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
            <img src={Logo} alt="logo" style={{width: 218, height:38}}/>
            <div style={{alignItems:"center", display:"flex", justifyContent:"center"}} >
            <BiSolidDollarCircle style={{width:37, height:37, border:"#2D3DDF", color:"#2D3DDF"}} />
            <IoIosArrowDown style={{width:20, height:20, marginRight:24, marginLeft:-5, marginTop:"auto"}}/>
            <FaCircleUser style={{width:28, height:28, color:"#2D3DDF"}}/>
            <IoIosArrowDown style={{width:20, height:20, marginRight:24,  marginTop:"auto"}}/>
            </div>
          

            
        </div>
    )

}

export default Header