import { useState } from "react";
import { Scan, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ImageUploader";
import { PredictionResults } from "@/components/PredictionResults";
import { useToast } from "@/hooks/use-toast";
import { predictSkinDisease, preprocessImage } from "@/utils/skinDiseasePredictor";

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<{
    disease: string;
    confidence: number;
    advice: string;
    severity: "low" | "medium" | "high";
  } | null>(null);
  const { toast } = useToast();

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setSelectedImage(URL.createObjectURL(file));
    setPrediction(null);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setSelectedImage(null);
    setPrediction(null);
  };

  const handlePredict = async () => {
    if (!selectedFile) {
      toast({
        title: "No image selected",
        description: "Please upload an image first",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const imageData = await preprocessImage(selectedFile);
      const result = await predictSkinDisease(imageData);
      setPrediction(result);
      toast({
        title: "Analysis Complete",
        description: `Detected: ${result.disease}`,
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "There was an error analyzing the image",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-primary">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-sm font-medium text-white">AI-Powered Dermatology</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              AI Skin Disease Detection
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Upload an image of your skin condition and get instant AI-powered analysis
              with personalized health suggestions.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Upload Section */}
          <section className="mb-12">
            <ImageUploader
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
              onClear={handleClear}
            />
          </section>

          {/* Action Button */}
          {selectedImage && !prediction && (
            <div className="flex justify-center mb-12">
              <Button
                onClick={handlePredict}
                disabled={isAnalyzing}
                size="lg"
                className="shadow-medical hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Scan className="mr-2 h-5 w-5" />
                    Analyze Image
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Results Section */}
          {prediction && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                Analysis Results
              </h2>
              <PredictionResults prediction={prediction} />
              
              <div className="flex justify-center mt-6">
                <Button
                  onClick={handleClear}
                  variant="outline"
                  className="shadow-card"
                >
                  Analyze Another Image
                </Button>
              </div>
            </section>
          )}

          {/* Info Cards */}
          <section className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-card rounded-xl p-6 shadow-card border border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Scan className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Fast Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Get results in seconds using advanced CNN models
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-card border border-border">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">AI-Powered</h3>
              <p className="text-sm text-muted-foreground">
                Machine learning trained on thousands of skin conditions
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-card border border-border">
              <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                <span className="text-2xl">⚕️</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Health Guidance</h3>
              <p className="text-sm text-muted-foreground">
                Receive personalized suggestions for each condition
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Index;
