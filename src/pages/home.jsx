import Banner from "../components/home/Banner";
import BannerBottom from "../components/home/BannerBottom";
import BestSellers from "../components/home/BestSellers";
import Category from "../components/home/Category";
import ModelViewer from "../components/home/ModelViewer";
import NewArrivals from "../components/home/NewArrivals";
import SpecialOffer from "../components/home/SpecialOffer";

export default function Component() {
  return (
    <>
      {" "}
      <Banner />
      <BannerBottom />
      <NewArrivals />
      <Category />
      <BestSellers />
      <SpecialOffer />
    </>
  );
}
