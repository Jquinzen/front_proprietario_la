import Header from "../components/Header";
import Footer from "../components/Footer";
import ClienteSection from "../components/ClienteSection";
import DiferenciaisSection from "../components/DiferencialSection"; 
import ProprietarioSection from "../components/ProrprietarioSection";
import PreFooterSection from "../components/PreFooterSection";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <Header />

      <main>
        <ClienteSection />
        <DiferenciaisSection />
        <ProprietarioSection />


        <PreFooterSection />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
