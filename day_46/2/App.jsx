// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
import "./App.css";
import Card from "./Card";
import Navbar from "./Navbar";
import ButtonGroup from "./ButtonGroup";
import CustomButton from "./CustomButton";
import { Button, Typography, Container } from "@mui/material";
import LoginForm from "./LoginForm";
import ProductCard from "./ProductCard";
import ProductFormCard from "./ProductFormCard";

import CustomBtn from "./CustomBtn";
import Weather from "./Weather";
import Calculator from "./Calculator";
import GenderRadio from "./GenderRadio";
import ThemeSwitch from "./ThemeSwitch";

function App() {
  return (
    <>
      {/* <div className="h-screen flex justify-center items-center bg-gray-100">
        <Card />
      </div> */}

      {/* <Navbar /> */}

      {/* <div className="h-screen flex justify-center items-center bg-gray-100">
        <ButtonGroup />
      </div> */}

      {/* <div className="h-screen flex justify-center items-center gap-4 bg-gray-100">
        <CustomButton text="Save" color="bg-blue-500" />

        <CustomButton text="Update" color="bg-green-500" />

        <CustomButton text="Delete" color="bg-red-500" />
      </div> */}

      {/* <Container sx={{ textAlign: "center", marginTop: 5 }}>
        <Typography variant="h4" color="primary" gutterBottom>
          Welcome to MUI Theme
        </Typography>

        <Button variant="contained" color="primary">
          Primary Button
        </Button>

        <Button variant="contained" color="secondary" sx={{ marginLeft: 2 }}>
          Secondary Button
        </Button>
      </Container> */}

      {/* <LoginForm /> */}
      {/* <ProductCard /> */}

      {/* <ProductFormCard /> */}

      {/* <div
        style={{
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        <CustomBtn />
      </div> */}

      {/* <Weather /> */}
      {/* <Calculator /> */}
      {/* <GenderRadio /> */}
      <ThemeSwitch />
    </>
  );
}

export default App;
