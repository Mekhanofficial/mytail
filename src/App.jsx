import ArticleHeader from "./components/home/ArticleHeader";
import CTAButton from "./components/home/CTAbutton";
import FeatureList from "./components/home/FeatureList";
import QuoteBlock from "./components/home/QuoteBlock";


export default function App() {
  return (
   <div className="flex flex-col items-center justify-center space-y-10 p-10 min-h-screen">
      <ArticleHeader />
      <QuoteBlock />
      <CTAButton />
      <FeatureList />
    </div>
  );
}
