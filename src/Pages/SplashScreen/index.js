import React, { useState, useEffect } from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Logo  from "../../Assets/Logos/Sunnysyde_Logo_White.svg"
const SplashScreen = () => {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => prevProgress >= 100 ? 100 : prevProgress + 50);
    }, 1000); 
      
      if (progress === 100) {
        setTimeout(() => {
          navigate('/categories'); 
        }, 500);
      }
    
    return () => clearInterval(timer);
  }, [progress, navigate]);

  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      justifyContent="center" 
      alignItems="center" 
      height="100vh" 
      bgcolor="#22293C"
    >
      <img src={Logo} alt="Logo" width="25%" />
      <Typography variant="h6" color="white" mt={2} style={{letterSpacing:8}}>
      EXPLORE THE GREAT OUTDOORS
      </Typography>
      <Box width="80%" mt={2}>
        <LinearProgress variant="determinate" value={progress} sx={{
          backgroundColor: 'grey',
          '& .MuiLinearProgress-bar': {
            backgroundColor: 'white',
          },}}style={{width:"25%", margin:"auto", marginTop:"1.5rem", }} />
      </Box>
    </Box>
  );
};

export default SplashScreen;
