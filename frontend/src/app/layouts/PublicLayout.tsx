import {Outlet} from 'react-router-dom';
import Header from '../../components/layouts/Header';
import Footer from '../../components/layouts/Footer';
import Button from '../../components/ui/Button';

function PublicLayout() {
    return (
        <div className=" flex min-h-screen flex-col">
            <Header />

            <main className="flex-1">
                <Button variant="primary" size="sm" >Get Started </Button>
                <Button variant="secondary" size="md" >Get Started </Button>
                <Button variant="outline" size="lg" >Get Started </Button>
                <Button className="bg-red-500 text-white hover:bg-red-600">
                    Register
                </Button>

                
                <Outlet />
            </main>
            
            <Footer />
        </div>
    );
}

export default PublicLayout;