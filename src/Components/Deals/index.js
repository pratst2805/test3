import { Card, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2';
import React from 'react'
import img from '../../Assets/PropertyDisplayImages/Image01.png'
import { FaStar } from "react-icons/fa";
const Deals =()=>{
    return (

   <Card style={{padding:13,}}>
    <div style={{display:"flex", justifyContent:"space-between"}}>
        <div style={{display:"flex", justifyContent:"center"}}>

        <div style={{display:"flex", justifyContent:"space-between",}}>
        <img src={img} style={{height:65, width:65, borderRadius:15}} alt="logo"/>
        <div style={{marginLeft:22}}>
            <Typography style={{color:"#2D3DDF", fontSize:12, letterSpacing:0.6}}>You might also like this deal</Typography>
       <Typography style={{fontSize:14, fontWeight:600, letterSpacing:0.7, color:"black", 
       }}> Royal Paradise</Typography>
       <Typography style={{fontSize:12, letterSpacing:0.6, color:"black"}}>Collseum . Termini Station</Typography>
       <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
       <FaStar style={{color:"#FFAA0A", height:20, width:20}}/><span style={{fontSize:14, fontWeight:600}}>  (5.1)</span><span style={{color:"#1AA700", fontSize:14}}>  Best</span><span style={{fontSize:12}}>  1154 Ratings</span>
        </div>
        </div>
        </div>
        </div>
        <div>
            <Typography style={{color:"#2D3DDF", fontSize:30, fontWeight:600

            }}>$ 7,534/night</Typography>
        </div>
        </div>
        
        </Card>
    )
}

export default Deals