import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Features from "./sections/Features/Features";
import Hero from "./sections/Hero/Hero";
import Statistics from "./sections/Statistics/Statistics";
import Testimonials from "./sections/Testimonials/Testimonials";
import Product from "./sections/Product/Product";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Product />
      <Statistics />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
