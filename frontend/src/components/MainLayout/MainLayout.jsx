import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import './MainLayout.css';

function MainLayout({ titulo, children }) {

    return (
        <div className="main-layout">
            <Sidebar />
            <div className="main-area">
                <Header titulo={titulo} />
                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default MainLayout;