import CartDrawer from "@/components/CartDrawer";
import EmailCaptureModal from "@/components/EmailCaptureModal";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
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
        </div>
    );
};

export default layout;