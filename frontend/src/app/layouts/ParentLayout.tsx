import {Outlet} from 'react-router-dom';
import Footer from '../../components/layouts/Footer';

function ParentLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <header>
                <h1>Parent Area</h1>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default ParentLayout;