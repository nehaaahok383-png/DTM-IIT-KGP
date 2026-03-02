import { useState } from "react";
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
  
  // Form State
  const [fullName, setFullName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  
  // Payment State
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const totalPrice = getTotalPrice();

  if (items.length === 0 && !createOrder.isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <QrCode className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2">Cart is empty</h2>
        <p className="text-muted-foreground mb-8">Add some late-night snacks to proceed.</p>
        <button 
          onClick={() => setLocation("/")}
          className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold w-full max-w-xs shadow-lg shadow-primary/20"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const handleProceedToPayment = () => {
    if (!fullName || !roomNumber || !phoneNumber) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all mandatory details.",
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
        description: "Payment proof attached successfully.",
      });
    } catch (err: any) {
      toast({
        title: "Upload failed",
        description: err.message || "Failed to upload screenshot",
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
      await createOrder.mutateAsync({
        fullName,
        roomNumber,
        phoneNumber,
        totalPrice,
        screenshotUrl,
        items: items.map(i => ({
          productId: i.product.id,
          quantity: i.quantity,
          priceAtTime: i.product.price,
        }))
      });
      
      clearCart();
    } catch (err: any) {
      toast({
        title: "Order Failed",
        description: err.message || "Could not confirm your order.",
        variant: "destructive"
      });
    }
  };

  if (createOrder.isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6 box-glow">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-3 text-glow">Order Confirmed!</h2>
        <p className="text-muted-foreground mb-8 max-w-sm">
          Your late-night cravings are being prepared. We'll deliver to {roomNumber} shortly!
        </p>
        <button 
          onClick={() => setLocation("/")}
          className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold w-full max-w-xs transition-colors"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10 p-4 flex items-center gap-4">
        <button 
          onClick={() => step === "payment" ? setStep("details") : setLocation("/")}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-display font-bold">Checkout</h1>
      </header>

      <div className="p-4 flex-1">
        {step === "details" ? (
          <div className="space-y-8 animate-in slide-in-from-left-4 fade-in duration-300">
            {/* Order Summary */}
            <section>
              <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Order Summary</h2>
              <div className="glass-panel rounded-2xl p-4 space-y-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">₹{item.product.price} × {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-3 glass-panel rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors text-primary"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
                
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-muted-foreground font-medium">Total Amount</span>
                  <span className="text-2xl font-display font-bold text-glow">₹{totalPrice}</span>
                </div>
              </div>
            </section>

            {/* Delivery Details */}
            <section>
              <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Delivery Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2 ml-1">Room Number / Hostel Wing</label>
                  <input 
                    type="text" 
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="B-Wing, Room 402"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/50"
                  />
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-right-4 fade-in duration-300">
            {/* Payment Section */}
            <div className="glass-panel rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50"></div>
              
              <h2 className="text-xl font-display font-bold mb-2">Scan & Pay</h2>
              <p className="text-muted-foreground mb-6">Send exactly <strong className="text-foreground">₹{totalPrice}</strong> via UPI</p>
              
              <div className="bg-white p-4 rounded-2xl mx-auto w-48 h-48 mb-6 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                {/* Placeholder for Static UPI QR */}
                <div className="w-full h-full border-4 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400">
                  <QrCode size={48} className="mb-2" />
                  <span className="text-xs font-bold uppercase tracking-widest">DTM UPI</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-primary mb-2">
                <ShieldCheck size={16} />
                <span>100% Secure Payment</span>
              </div>
            </div>

            {/* Upload Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider ml-1">Payment Proof</h3>
              
              <label className={`
                flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-200
                ${screenshotUrl ? 'border-primary bg-primary/5' : 'border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30'}
                ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
              `}>
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {isUploading ? (
                    <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
                  ) : screenshotUrl ? (
                    <CheckCircle2 className="w-8 h-8 text-primary mb-2" />
                  ) : (
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                  )}
                  <p className="text-sm font-medium">
                    {isUploading ? "Uploading..." : screenshotUrl ? "Screenshot Uploaded" : "Upload UPI Screenshot"}
                  </p>
                  {!screenshotUrl && !isUploading && (
                    <p className="text-xs text-muted-foreground mt-1">Tap to browse files</p>
                  )}
                </div>
                <input 
                  type="file" 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileUpload}
                  disabled={isUploading}
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-white/10 md:max-w-md mx-auto">
        {step === "details" ? (
          <button 
            onClick={handleProceedToPayment}
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-95"
          >
            Pay Now (₹{totalPrice})
          </button>
        ) : (
          <button 
            onClick={handleConfirmOrder}
            disabled={!screenshotUrl || createOrder.isPending}
            className={`
              w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2
              ${screenshotUrl && !createOrder.isPending
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-95' 
                : 'bg-white/10 text-white/50 cursor-not-allowed'}
            `}
          >
            {createOrder.isPending && <Loader2 className="w-5 h-5 animate-spin" />}
            {createOrder.isPending ? "Confirming..." : "Confirm Order"}
          </button>
        )}
      </div>
    </div>
  );
}
