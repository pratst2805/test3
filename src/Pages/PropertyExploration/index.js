import React from 'react';
import Header from '../../Components/Header/index';
import { Card, Chip, FormControlLabel,  Typography } from '@mui/material';
import Grid from "@mui/material/Grid2"
import { IoLocationOutline } from 'react-icons/io5';
import { IoSearchCircle } from 'react-icons/io5';
import { IoCalendarClearOutline } from "react-icons/io5";
import { MdPeopleOutline } from "react-icons/md";
import { Slide } from '@mui/material';
import cityscape from "../../Assets/categoryIcons/cityscape.png"
import Beachfront from "../../Assets/categoryIcons/vacations (1).png"
import CountrySide from "../../Assets/categoryIcons/land (1).png"
import Luxe from "../../Assets/categoryIcons/food.png"
import Cabin from "../../Assets/categoryIcons/cabin.png"
import BreadBreakfast from "../../Assets/categoryIcons/coffee-break.png"
import Camping from "../../Assets/categoryIcons/tent.png"

import Activities from "../../Assets/categoryIcons/hot-air-balloon.png"

import Trending from "../../Assets/categoryIcons/landscape.png"
import NewAdded from "../../Assets/categoryIcons/destination.png"

import Book from "../../Assets/categoryIcons/book.png"

import CategoryScreen from '../../Components/CategorySection/index';
import { IoIosArrowForward } from "react-icons/io";
import PropertyCard from '../../Components/PropertyCard/index';
import { BiFontSize } from 'react-icons/bi';
import Footer from '../../Components/Footer';
import Deals from '../../Components/Deals';
import {propertiesDetails} from "../../Utility/properties"
const images=[cityscape, Beachfront, CountrySide, Luxe,Cabin,BreadBreakfast,Camping,Activities,Trending,NewAdded,Book]



const PropertyExplorationPage = () => {
  return (
    <Grid width="100%">
      <Header />
      <div style={{display:"contents", }}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      
        <Card
          style={{
            width: 850,
            height: 62,
            borderRadius: 50,
            padding: 7,
            alignItems: 'center',
            boxShadow: '0px 8px 16px #7E000026',
            display: 'flex',
            justifyContent: 'space-between',
             
            marginBottom:15
          }}
        >
          <div
            style={{ width: '100%', display: 'flex', justifyContent: 'cenetr' }}
          >
            <div
              style={{ marginRight: 15, display: 'flex', alignItems: 'center' }}
            >
              <IoLocationOutline style={{width:24, height:24}}/>
            </div>
            <div>
              <Typography style={{ fontSize: 12, color: '#242424',opacity:0.8 }}>
                Where
              </Typography>
              <Typography>Rome</Typography>
            </div>
          </div>
          <div
            style={{ width: '100%', display: 'flex', justifyContent: 'cenetr' }}
          >
            <div
              style={{ marginRight: 15, display: 'flex', alignItems: 'center' }}
            >
              <IoCalendarClearOutline style={{width:24,height:24}} />
            </div>
            <div>
              <Typography style={{ fontSize: 12, color: '#242424',opacity:0.8 }}>
                Dates
              </Typography>
              <Typography>Sept 12 - Sept 22</Typography>
            </div>
          </div>
          <div
            style={{ width: '100%', display: 'flex', justifyContent: 'cenetr' }}
          >
            <div
              style={{ marginRight: 15, display: 'flex', alignItems: 'center' }}
            >
              <MdPeopleOutline style={{width:24,height:24}} />
            </div>
            <div>
              <Typography style={{ fontSize: 12, color: '#242424', opacity:0.8 }}>
                Travellers
              </Typography>
              <Typography style={{fontSize:14, color:"#000000"}}>3 travellers, 1 room</Typography>
            </div>
          </div>
         
          <IoSearchCircle style={{ width: 200,height:200, color:"#2D3DDF"}} />
        </Card>
      </div>
     </div>

     <div style={{borderTop: "1px solid #DEDEDE", alignItems:"center", padding:"25px 45px", display:'flex', justifyContent:"center",  }}>
 
   
   <CategoryScreen images={images}/>
   <IoIosArrowForward style={{width:24, height:24}}/>
     </div>
     <div style={{margin:"10px 40px", display:"flex", justifyContent:"space-between"}} >
      <Typography style={{fontSize:20, color:" #221F3C"}}>153 Properties Curated For You</Typography>
 
    </div>
    <Grid container spacing={3}style={{margin:"auto", maxWidth:1298, display:"flex", justifyContent:"center" }} >
    {propertiesDetails.map((property)=>{
          return(
            <Grid item  size={4}>
            <PropertyCard property={property}/>
            </Grid>
          )
        })}
   </Grid>

   
    <Grid container spacing ={2}style={{margin:"auto", maxWidth:1242, display:"flex", justifyContent:"space-between", marginTop:25 }} >
    <Grid item  size={6} style={{width:"48%"}}>
           <Deals/>
            </Grid>
            <Grid item  size={6} style={{width:"48%"}}>
           <Deals/>
            </Grid>
          </Grid>
    <Footer/>

  </Grid>

  );
};

export default PropertyExplorationPage;
