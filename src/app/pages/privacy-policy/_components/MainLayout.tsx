import { memo, ReactNode } from "react";
import Header from "./Header";
import Footer from "@/components/Footer";

const MainLayout=({children}:{children:ReactNode})=>{
    return (<>
    <Header/>
    <main className="mx-[10px] sm:mx-[50px] md:mx-[80px]  lg:mx-[120px] ">
    {children}
    </main>
    <Footer/>
    </>)

}

export default memo(MainLayout)