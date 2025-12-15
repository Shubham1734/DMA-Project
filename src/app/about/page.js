import Dashboard from "../components/dashboard";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex flex-grow items-center justify-center">
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
}