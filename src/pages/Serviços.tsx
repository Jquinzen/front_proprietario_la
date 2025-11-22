import Header from "../components/Header";
import Footer from "../components/Footer";
import ServicoCliente from "../components/ServicoCliente";
import ServicoProprietario from "../components/ServicoProrprietario";

const ServicoPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-inter">
    
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>

      <Header />

      <main className="pt-20"> 
          <ServicoCliente />
      
          
          <ServicoProprietario />
      </main>

      <Footer />
    </div>
  );
};

export default ServicoPage;
