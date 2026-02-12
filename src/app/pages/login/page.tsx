import Image from "next/image";
import MainLayout from "./_components/MainLayout";
import Login from "./_components/Login";
export default function LoginPage() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] lg:flex-row lg:justify-between lg:min-h-0">
        <div className="hidden bg-[var(--color-primary)] px-8 py-12 w-full xl:w-[40%] xl:flex items-center justify-center">
          <Image width={420} height={420} src="/images/login2.svg" alt="" className="max-w-full h-auto" />
        </div>
        <Login />
      </div>
    </MainLayout>
  );
}
