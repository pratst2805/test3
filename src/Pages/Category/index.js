import React, { useEffect, useRef, useState } from "react";

import Video from "../../Assets/Categories/video.mp4";
import cat1 from "../../Assets/Categories/adventure.png";

import cat2 from "../../Assets/Categories/SunAndSand.png";
import cat3 from "../../Assets/Categories/vacation.png";
import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import logo from "../../Assets/Logos/Sunnysyde_Logo_White.svg";
import { useNavigate } from "react-router-dom";
const NextScreen = () => {
  const [hover1, setHover1] = useState(false);
  const [hover2, setHover2] = useState(false);

  const [hover3, setHover3] = useState(false);

  const navigate = useNavigate();
  const videoRef = useRef(null);

  const handleMouseEnter1 = () => {
    setHover1(true);
  };

  const handleMouseLeave1 = () => {
    setHover1(false);
  };
  const handleMouseEnter2 = () => {
    setHover2(true);
  };

  const handleMouseLeave2 = () => {
    setHover2(false);
  };
  const handleMouseEnter3 = () => {
    setHover3(true);
  };

  const handleMouseLeave3 = () => {
    setHover3(false);
  };

  const handleClick = () => {
    navigate("/explore-properties");
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <Grid container style={{ height: "100vh" }}>
        <Grid
          item
          size={{ sm: 4, md: 4 }}
          onMouseEnter={handleMouseEnter1}
          onMouseLeave={handleMouseLeave1}
          onClick={handleClick}
        >
          <div
            style={{
              position: "relative",
              height: "100vh",
              overflow: "hidden",
            }}
          >
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                zIndex: -1,
              }}
            >
              <source src={Video} type="video/mp4" />
            </video>
            <div
              style={{
                position: "relative",
                zIndex: 1,
                color: "white",
              }}
            >
              <img
                src={logo}
                style={{
                  position: "absolute",
                  width: 218,
                  height: 38,
                  margin: 50,
                }}
              />
            </div>
            {hover1 && (
              <div
                style={{
                  background: "#22293C 0% 0% no-repeat padding-box",
                  opacity: 0.7,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  margin: "auto",
                  position: "relative",
                }}
              >
                <div style={{ alignItems: "center", textAlign: "center" }}>
                  <Typography
                    style={{
                      letterSpacing: 10,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: 25,
                    }}
                  >
                    ADVENTURE
                  </Typography>
                  <Typography
                    style={{ color: "white", letterSpacing: 1.4, fontSize: 14 }}
                  >
                    129 OPTIONS
                  </Typography>
                </div>
                <div
                  style={{
                    width: "80%",
                    display: "flex",
                    justifyContent: "space-between",
                    position: "absolute",
                    bottom: 0,
                    marginBottom: 20,
                  }}
                >
                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      8k+
                    </Typography>
                    <Typography style={{ fontSize: 12, color: "white" }}>
                      Successful trips
                    </Typography>
                  </div>

                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      500 Trips
                    </Typography>
                    <Typography
                      style={{
                        fontSize: 12,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      Yearly
                    </Typography>
                  </div>

                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      250
                    </Typography>
                    <Typography
                      style={{
                        fontSize: 12,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      Regular clients
                    </Typography>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Grid>

        <Grid
          item
          size={{ sm: 4, md: 4 }}
          onMouseEnter={handleMouseEnter2}
          onMouseLeave={handleMouseLeave2}
          onClick={handleClick}
        >
          <div
            style={{
              height: "100%",
              backgroundImage: `url(${cat2})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative",
            }}
          >
            {hover2 && (
              <div
                style={{
                  background: "#22293C 0% 0% no-repeat padding-box",
                  opacity: 0.7,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  margin: "auto",
                  position: "relative",
                }}
              >
                <div style={{ alignItems: "center", textAlign: "center" }}>
                  <Typography
                    style={{
                      letterSpacing: 10,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: 25,
                    }}
                  >
                    SUN & SAND
                  </Typography>
                  <Typography
                    style={{ color: "white", letterSpacing: 1.4, fontSize: 14 }}
                  >
                    223 OPTIONS
                  </Typography>
                </div>
                <div
                  style={{
                    width: "80%",
                    display: "flex",
                    justifyContent: "space-between",
                    position: "absolute",
                    bottom: 0,
                    marginBottom: 20,
                  }}
                >
                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      8k+
                    </Typography>
                    <Typography style={{ fontSize: 12, color: "white" }}>
                      Successful trips
                    </Typography>
                  </div>

                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      500 Trips
                    </Typography>
                    <Typography
                      style={{
                        fontSize: 12,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      Yearly
                    </Typography>
                  </div>

                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      250
                    </Typography>
                    <Typography
                      style={{
                        fontSize: 12,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      Regular clients
                    </Typography>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Grid>

        <Grid
          item
          size={{ sm: 4, md: 4 }}
          onMouseEnter={handleMouseEnter3}
          onMouseLeave={handleMouseLeave3}
          onClick={handleClick}
        >
          <div
            style={{
              height: "100%",
              backgroundImage: `url(${cat3})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative",
            }}
          >
            {hover3 && (
              <div
                style={{
                  background: "#22293C 0% 0% no-repeat padding-box",
                  opacity: 0.7,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  margin: "auto",
                  position: "relative",
                }}
              >
                <div style={{ alignItems: "center", textAlign: "center" }}>
                  <Typography
                    style={{
                      letterSpacing: 10,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: 25,
                    }}
                  >
                    VACATION
                  </Typography>
                  <Typography
                    style={{ color: "white", letterSpacing: 1.4, fontSize: 14 }}
                  >
                    29 OPTIONS
                  </Typography>
                </div>
                <div
                  style={{
                    width: "80%",
                    display: "flex",
                    justifyContent: "space-between",
                    position: "absolute",
                    bottom: 0,
                    marginBottom: 20,
                  }}
                >
                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      8k+
                    </Typography>
                    <Typography style={{ fontSize: 12, color: "white" }}>
                      Successful trips
                    </Typography>
                  </div>

                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      500 Trips
                    </Typography>
                    <Typography
                      style={{
                        fontSize: 12,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      Yearly
                    </Typography>
                  </div>

                  <div style={{ alignItems: "center" }}>
                    <Typography
                      style={{
                        fontSize: 20,
                        fontweight: 700,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      250
                    </Typography>
                    <Typography
                      style={{
                        fontSize: 12,
                        color: "white",
                        textAlign: "center",
                      }}
                    >
                      Regular clients
                    </Typography>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Grid>
      </Grid>
    </>
  );
};

export default NextScreen;
