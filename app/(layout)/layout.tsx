import CartDrawer from "@/components/CartDrawer";
import EmailCaptureModal from "@/components/EmailCaptureModal";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SearchModal from "@/components/SearchModal";
import { ToastHost } from "@/components/Toasthost";
import { ReactNode } from "react";

const layout = ({children}:{children:ReactNode}) => {
    return (
        <div>
            <Navbar/>
            {children}
            <CartDrawer />
            <Footer />
            <EmailCaptureModal />
            <ToastHost />
            <SearchModal />
        </div>
    );
};

export default layout;