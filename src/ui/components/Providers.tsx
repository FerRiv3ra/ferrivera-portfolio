'use client';
import { AppProvider } from '@/context/AppContext';
import i18n from '@/i18n/i18nConfig';
import Footer from '@/ui/components/Footer';
import { NavBar } from '@/ui/components/NavBar';
import { I18nextProvider } from 'react-i18next';
import { Bounce, ToastContainer } from 'react-toastify';

/** Client side of the root layout, so the layout itself can export metadata. */
export const Providers = ({ children }: { children: React.ReactNode }) => (
  <I18nextProvider i18n={i18n}>
    <AppProvider>
      <NavBar />
      {children}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <Footer />
    </AppProvider>
  </I18nextProvider>
);
