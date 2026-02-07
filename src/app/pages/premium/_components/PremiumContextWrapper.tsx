import { memo } from "react";
import { LoggedInUserContextProvider } from "@/context/useLoggedInUser";
import { LoggedInAdminContextProvider } from "@/context/useLoggedInAdmin";
import ProductIntroduction from "./ProductIntroduction";
import { Check } from "lucide-react";
import { CheckoutProvider } from "@/context/checkoutContext";

const PremiumContextWrapper = () => {
  return (
    <LoggedInAdminContextProvider>
      <LoggedInUserContextProvider>
        <CheckoutProvider>
        <ProductIntroduction />
        </CheckoutProvider>
      </LoggedInUserContextProvider>
    </LoggedInAdminContextProvider>
  );
};

export default memo(PremiumContextWrapper);
