import { Loader2 } from "lucide-react";

const LoadingSpinner = () => (
  <div className="flex h-screen w-full items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
      <p className="text-gray-500 font-medium">Loading delicious pizzas...</p>
    </div>
  </div>
);

export default LoadingSpinner;
