import VirtualTryOn from './VirtualTryOn';

const VirtualTryOnPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-headline mb-4">Virtual Try-On</h1>
        <p className="text-xl text-foreground/80">
          See how our clothes look on you before you buy. Select an item, upload your photo, and let our AI show you the fit.
        </p>
      </header>
      <VirtualTryOn />
    </div>
  );
};

export default VirtualTryOnPage;
