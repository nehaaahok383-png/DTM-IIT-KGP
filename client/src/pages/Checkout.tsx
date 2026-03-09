import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCart } from "@/store/use-cart";
import { useCreateOrder, useUploadFile } from "@/hooks/use-orders";
import { ArrowLeft, Plus, Minus, QrCode, Upload, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, updateQuantity, getTotalPrice, clearCart } = useCart();
  const { toast } = useToast();

  const createOrder = useCreateOrder();
  const uploadFile = useUploadFile();

  const [step, setStep] = useState<"details" | "payment">("details");

  const [fullName, setFullName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [hallName, setHallName] = useState("");
  const [shopName, setShopName] = useState("");

  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const savedHall = localStorage.getItem("selectedHall");
    const savedShop = localStorage.getItem("selectedShop");

    if (savedHall) setHallName(savedHall);
    if (savedShop) setShopName(savedShop);
  }, []);

  const totalPrice = getTotalPrice();

  const handleProceedToPayment = () => {
    if (!fullName || !roomNumber || !phoneNumber) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all details.",
        variant: "destructive"
      });
      return;
    }
    setStep("payment");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const res = await uploadFile.mutateAsync(file);
      setScreenshotUrl(res.url);
      toast({
        title: "Screenshot uploaded!",
        description: "Payment proof attached.",
      });
    } catch (err: any) {
      toast({
        title: "Upload failed",
        description: "Failed to upload screenshot",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleConfirmOrder = async () => {
    if (!screenshotUrl) {
      toast({
        title: "Missing Payment Proof",
        description: "Please upload the UPI screenshot.",
        variant: "destructive"
      });
      return;
    }

    try {
      const dbItems = items.map(i => ({
        productId: i.product.id,
        quantity: i.quantity,
        priceAtTime: i.product.price,
      }));

      const sheetSummary = items.map(i => `${i.quantity}x ${i.product.name}`).join(", ");

      await createOrder.mutateAsync({
        fullName,
        roomNumber,
        phoneNumber,
        totalPrice,
        screenshotUrl,
        hallName, 
        shopName, 
        items: dbItems,
        orderSummary: sheetSummary
      } as any);

      clearCart();
    } catch (err: any) {
      toast({
        title: "Order Failed",
        description: "Check console for details.",
        variant: "destructive"
      });
    }
  };

  if (createOrder.isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
        <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
        <p className="text-muted-foreground mb-8">Delivering to {hallName}, Room {roomNumber}</p>
        <button onClick={() => setLocation("/")} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Back to Menu</button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold mb-4 text-white">Your cart is empty</h2>
        <button onClick={() => setLocation("/")} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Browse Menu</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-background text-white">
      <header className="p-4 border-b border-white/10 flex items-center gap-4 sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <button onClick={() => step === "payment" ? setStep("details") : setLocation("/")} className="p-2 bg-white/5 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold">Checkout</h1>
      </header>

      <div className="p-4 max-w-md mx-auto">
        {step === "details" ? (
          <div className="space-y-6">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
              <h3 className="text-sm font-bold text-primary uppercase mb-3">Order from {shopName}</h3>
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                  <span>{item.product.name} x {item.quantity}</span>
                  <span className="font-bold">₹{item.product.price * item.quantity}</span>
                </div>
              ))}
              <div className="pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">₹{totalPrice}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl">
                 <p className="text-xs text-primary font-bold">DELIVERING TO: {hallName || "Not Selected"}</p>
              </div>
              <input type="text" placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-primary outline-none" />
              <input type="text" placeholder="Room Number" value={roomNumber} onChange={e => setRoomNumber(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-primary outline-none" />
              <input type="tel" placeholder="Phone Number" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-primary outline-none" />
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h3 className="font-bold text-xl mb-4">Scan to Pay</h3>
              <div className="bg-white p-2 rounded-xl inline-block mb-4">
                <QrCode size={180} className="text-black" />
              </div>
              <p className="text-lg">Total Amount: <span className="text-primary font-bold">₹{totalPrice}</span></p>
            </div>

            <div className="space-y-4">
               <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/20 rounded-2xl cursor-pointer hover:bg-white/5 transition-all">
                  {isUploading ? <Loader2 className="animate-spin text-primary" /> : screenshotUrl ? <CheckCircle2 className="text-primary" /> : <Upload className="text-muted-foreground" />}
                  <span className="text-sm mt-2">{isUploading ? "Uploading..." : screenshotUrl ? "Screenshot Saved" : "Upload Payment Screenshot"}</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
               </label>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-white/10">
        <button 
          onClick={step === "details" ? handleProceedToPayment : handleConfirmOrder}
          disabled={createOrder.isPending || isUploading}
          className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg"
        >
          {step === "details" ? `Proceed to Pay ₹${totalPrice}` : (createOrder.isPending ? "Confirming..." : "Confirm Order")}
        </button>
      </div>
    </div>
  );
}