import AdminLoginSection from "./_components/AdminLoginSection";

export default function AdminLoginPage() {
  // if(Math.random()>0.2) throw new Error("Random testing error");
  return (
    <div className="flex flex-col items-center justify-center w-full h-screen bg-gray-100">
      <AdminLoginSection />
    </div>
  );
}
