import Category from "./_components/Category";
import NewlyAdded from "./_components/NewlyAdded";
// import PromotionalViews from "./_components/PromotionalViews";
import ClientReview from "./_components/ClientReviews";
import MainHomeLayout from "./_components/MainHomeLayout";
// import EditOwn from "./_components/EditOwn";
import RecommendedViews from "./_components/RecommendedViews";

export default async function HomePage() {
// if(Math.random()>0.2) throw new Error("Random error for testing error boundary");
  return (
    <MainHomeLayout>
      <Category />
      <div className="mt-12" />
      <NewlyAdded />
      <div className="mt-12" />
      <RecommendedViews />
      <div className="container mx-auto bg-[var(--color-bg-subtle)]">
        <ClientReview />
      </div>
    </MainHomeLayout>
  );
}
