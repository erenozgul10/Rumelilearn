import Navbar from './Navbar';
import Footer from './Footer';
import Modal from './Modal';
import { useGlobal } from '../context/GlobalContext';

export default function Layout({ children }) {
  const { modal, closeModal } = useGlobal();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans text-gray-800">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      
      <Footer />

      {/* GLOBAL MODAL (POPUP) */}
      <Modal 
        isOpen={modal.isOpen} 
        onClose={closeModal} 
        title={modal.title}
      >
        {modal.message}
      </Modal>
    </div>
  );
}