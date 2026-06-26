import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Departments from './components/Departments';
import Courses from './components/Courses';
import Admissions from './components/Admissions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Newsletter from './components/Newsletter';
import Portal from './components/Portal';
import Chatbot from './components/Chatbot';

function App() {
  const [currentPage, setCurrentPage] = useState('Home');
  const [isInPortal, setIsInPortal] = useState(false);

  const handleNavigate = (page) => {
    if (isInPortal) {
      setIsInPortal(false);
    }
    
    // Normalize page name (e.g. Programs -> Courses)
    let targetPage = page;
    if (page === 'Programs') {
      targetPage = 'Courses';
    }
    
    setCurrentPage(targetPage);
    
    // Scroll to top instantly for a crisp page transition
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const togglePortal = (portalState) => {
    setIsInPortal(portalState);
    if (portalState) {
      setCurrentPage('Portal');
    } else {
      setCurrentPage('Home');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderContent = () => {
    const activePage = isInPortal || currentPage === 'Portal' ? 'Portal' : currentPage;

    if (activePage === 'Portal') {
      return <Portal username="Shahbaz Ahmed" />;
    }

    if (activePage === 'Home') {
      return (
        <>
          <Hero id="home" />
          <About id="about" />
          <Departments id="departments" />
          <Courses id="courses" onNavigate={handleNavigate} />
          <Admissions id="admissions" />
          <Newsletter />
          <Contact id="contact" />
        </>
      );
    }

    if (activePage === 'About') {
      return <About id="about" />;
    }

    if (activePage === 'Departments') {
      return <Departments id="departments" />;
    }

    if (activePage === 'Courses') {
      return <Courses id="courses" onNavigate={handleNavigate} />;
    }

    if (activePage === 'Admissions') {
      return <Admissions id="admissions" />;
    }

    if (activePage === 'Contact') {
      return (
        <>
          <Contact id="contact" />
          <Newsletter />
        </>
      );
    }

    return null;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
        <Navbar 
          currentPage={currentPage === 'Portal' ? 'Portal' : currentPage} 
          onNavigate={handleNavigate} 
          onEnterPortal={togglePortal} 
          isInPortal={isInPortal || currentPage === 'Portal'} 
        />
      </div>
      <main style={{ flex: 1 }}>
        {renderContent()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <Chatbot />
    </div>
  );
}

export default App;
