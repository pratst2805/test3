import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { FaRegHeart } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import propertyImage from "../../Assets/PropertyDisplayImages/Image01.png"
import { HiDotsVertical } from "react-icons/hi";
import { BiDumbbell } from "react-icons/bi";
import Car from "../../Assets/amenities/sports-car.png"
import Bathtub from "../../Assets/amenities/bath.png"
import Drinks from "../../Assets/amenities/glass-and-bottle-of-wine.png"
import Wifi from "../../Assets/amenities/wifi.png"
import { Rating } from '@mui/material';





const PropertyCard=(props)=> {

  return (
    <Card sx={{   boxShadow:"0px 10px 20px #7E00001A", opacity:1, borderRadius:"10px"}}>
      <div style={{ height:139,  backgroundImage: `url(${props.property.image})`, backgroundSize: "cover",
  backgroundPosition: "center",padding:18, position:"relative"}}>
     <div style={{display:"flex", justifyContent:"end", }}>
      <FaRegHeart/>
</div>
     <div style={{position:"absolute", bottom:18  }}>
     <Avatar sx={{ bgcolor: "#FFFFFF", color:"blue", fontSize:12, width:30, height:30, fontWeight:600 }} aria-label="recipe">
            AR
          </Avatar>
     </div>
    
      </div>
      
      <CardContent style={{marginTop:10}}>
       <div style={{display:"flex",justifyContent:"space-between", alignItems:"center"}}>
        <Typography style={{color:"#2D3DDF", fontSize:18, fontWeight:600}}>$7990<span style={{color:"#888888", fontSize:14, fontWeight:400}}>/night</span></Typography>
       
        <div style={{display:"flex", justifyContent:"center"}}>
        <IoShareSocialOutline style={{color:"#2D3DDF"}}/>
        <HiDotsVertical style={{color:"#2D3DDF"}}/>
        </div>
</div>
<div>
            <Typography style={{color:"#221F3C", fontSize:18, fontWeight:800}}>Hassler Villa</Typography>
        <Typography style={{fontSize:12,color:"#585858"}}>Roma RM, Italy</Typography>
        </div>
        <div style={{marginTop:15, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
         <img src ={Car} alt="car" style={{width:16, height:12}}/>
         <img src={Bathtub} alt="bathTub" style={{width:16, height:12}}/>
         <img src={Drinks} alt="drinks" style={{width:16, height:12}}/>
         <img src={Wifi} alt="wifi"  style={{width:16, height:12}}/>
         <BiDumbbell  style={{width:16, height:12, color:"#2D3DDF"}}/>
<Typography  style={{width:26, height:23, color:"#2D3DDF", fontSize:16, fontWeight:600
}}>+12</Typography>
        </div>
        <div style={{marginTop:15, display:"flex", justifyContent:"start"}}>
        <Rating name="read-only" value={5} readOnly style={{marginRight:6}}/>
        <Typography style={{fontSize:14, fontWeight:600, marginRight:6}}>(5.1)</Typography>
        <Typography style={{color:"#1AA700", fontSize:14,}}>BEST</Typography>
        </div>
      </CardContent>
     
    </Card>
  );
}


export default PropertyCard