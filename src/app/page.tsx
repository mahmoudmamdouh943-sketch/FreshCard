import Image from "next/image";
import Minslider from "./_Component/Minslider/Minslider";
import CategorisSlider from "./_Component/CategorisSlider/CategorisSlider";
import Products from "./Products/page";

export default function Home() {
  return (
    <>
    <Minslider/>
    <CategorisSlider/>
    <Products/>
    </>
    
  );
}
