import { prisma } from "@/lib/prisma";
import Ticker from "@/components/Ticker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/Featuredproducts";
import StreetWearShowcase from "@/components/Streetwearshowcase";
import ShopTheLook from "@/components/Shopthelook";
import CtaBanner from "@/components/Ctabanner";
import Reviews from "@/components/Reviews";
import PromoBar from "@/components/Promobar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/Cartdrawer";
import FloatingActions from "@/components/Floatingactions";
import SearchOverlay from "@/components/SearchOverlay";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  return (
    <>
      <Ticker />
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts products={products} />
        <StreetWearShowcase />
        <ShopTheLook />
        <CtaBanner />
        <Reviews />
        <PromoBar />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <FloatingActions />
    </>
  );
}
