import StyleQuiz from './StyleQuiz';

const AIStylistPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-headline mb-4">Your Personal AI Stylist</h1>
        <p className="text-xl text-foreground/80">
          Answer a few questions and let our AI curate a collection of sustainable outfits that perfectly match your style, occasion, and budget.
        </p>
      </header>
      <StyleQuiz />
    </div>
  );
};

export default AIStylistPage;
