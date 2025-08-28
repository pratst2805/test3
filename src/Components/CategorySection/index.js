import React from 'react';
import { Typography } from '@mui/material';
import "./styles.css"
interface CarouselProps {
    images: string[]; // Define the type of the images prop
  }

const CategorySection: React.FC<CarouselProps> = ({ images }) => {
let categories=["CityScape","Beachfront","Countryside","Luxe","Cabins", "Bread & Breakfast", "Camping", "Activities","Trending", "New Added","Book"]
  return (
    <div className="image-scroll-container">
      <div className="image-scroll-bar">
        {images.map((image, index) => (
            <div style={{textAlign:"center",marginRight:25}}>
             <img key={index} src={image} alt={`img-${index}`} className="scroll-image" style={{height:40, width:40}} />
             <Typography>{categories[index]}</Typography>
            </div>
         
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
