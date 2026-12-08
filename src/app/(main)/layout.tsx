import Header from "@/components/header";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import TopAd from "@/components/editorial/top-ad";

const MainLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Toaster position="top-center" />
      <Header />
      <TopAd />
      {children}
      <Footer />
    </>
  );
};

export default MainLayout;
