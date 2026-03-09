import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import QuickLinksSection from "@/components/QuickLinksSection";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main>{children}</main>
            <QuickLinksSection />
            <Footer />
        </div>
    );
}
