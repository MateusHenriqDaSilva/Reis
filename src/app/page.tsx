// app/page.tsx
'use client';

import { useState } from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import Image from 'next/image';
import styles from './page.module.css';

interface MenuItem {
  id: number;
  name: string;
  price: number;
}

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showPixModal, setShowPixModal] = useState(false);

  const menuItems: MenuItem[] = [
    { id: 1, name: 'X-Bacon', price: 20.00 },
    { id: 2, name: 'X-Frango', price: 20.00 },
    { id: 3, name: 'X-Bacon Calabresa', price: 22.00 },
    { id: 4, name: 'Moda da Casa', price: 22.00 },
    { id: 5, name: 'Churrasquinho', price: 25.00 },
    { id: 6, name: 'X-Tudo', price: 25.00 },
    { id: 7, name: 'Misto Quente', price: 13.00 },
    { id: 8, name: 'Cachorro Quente', price: 14.00 },
    { id: 9, name: 'Cachorro Quente Especial', price: 20.00 },
    { id: 10, name: 'Pit Bull', price: 22.00 },
    { id: 11, name: 'X-Egg', price: 18.00 },
    { id: 12, name: 'X-Burguer', price: 15.00 },
    { id: 13, name: 'X-Salada', price: 16.00 },
    { id: 14, name: 'X-Tudo Especial', price: 32.00 },
    { id: 15, name: 'X-Calabresa', price: 20.00 },
    { id: 16, name: 'X-Frango Bacon', price: 22.00 },
    { id: 17, name: 'X-Salado Duplo', price: 18.00 },
    { id: 18, name: 'Misto c/Hamburguer', price: 15.00 },
  ];

  const handleItemClick = (item: MenuItem) => {
    setSelectedItem(item);
    setShowPixModal(true);
  };

  const closeModal = () => {
    setShowPixModal(false);
    setSelectedItem(null);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logoContainer}>
            {/* Substitua pela sua imagem reis.png */}
            <div className={styles.logoPlaceholder}>
              <span className={styles.logoText}>REIS</span>
            </div>
          </div>
          <h1 className={styles.title}>Reis Lanches</h1>
          <div className={styles.socialIcons}>
            <a href="#" className={styles.socialLink}>
              <FaFacebook size={24} />
            </a>
            <a href="#" className={styles.socialLink}>
              <FaInstagram size={24} />
            </a>
            <a href="#" className={styles.socialLink}>
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <h2 className={styles.menuTitle}>Cardápio Digital</h2>
        
        <div className={styles.menuGrid}>
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              className={styles.menuItem}
              onClick={() => handleItemClick(item)}
            >
              <h3 className={styles.itemName}>{item.name}</h3>
              <p className={styles.itemPrice}>R$ {item.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>© {new Date().getFullYear()} Reis Lanches - Todos os direitos reservados</p>
        </div>
      </footer>

      {/* Modal de Pagamento PIX */}
      {showPixModal && selectedItem && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalTitle}>Pagamento com PIX</h2>
            <p className={styles.modalText}>
              Você selecionou: <span className={styles.modalHighlight}>{selectedItem.name}</span>
            </p>
            <p className={styles.modalPrice}>
              Valor: <span className={styles.priceHighlight}>R$ {selectedItem.price.toFixed(2)}</span>
            </p>
            
            <div className={styles.pixContainer}>
              <p className={styles.pixLabel}>Chave PIX:</p>
              <p className={styles.pixKey}>14998141027</p>
            </div>
            
            <p className={styles.modalNote}>
              Após realizar o pagamento, envie o comprovante para nosso WhatsApp.
            </p>
            
            <button 
              onClick={closeModal}
              className={styles.closeButton}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}