import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MessageSquare } from "lucide-react";

interface DiscordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DiscordDialog({ open, onOpenChange }: DiscordDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-0 shadow-2xl glass rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#5865F2]" />
            Purchase via Discord
          </DialogTitle>
          <DialogDescription className="text-base pt-4">
            To ensure the highest quality of service and personalization, we handle all purchases through our Discord server. Join over 5,000+ satisfied customers today!
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col gap-6 py-6">
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-secondary/30 p-5 rounded-2xl border border-border/50 hover:border-primary/30 transition-colors group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Join the Community</h4>
                  <p className="text-sm text-muted-foreground">Click the button below to join our official Pixel Studio server.</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary/30 p-5 rounded-2xl border border-border/50 hover:border-primary/30 transition-colors group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Open a Support Ticket</h4>
                  <p className="text-sm text-muted-foreground">Navigate to the <strong>#tickets</strong> channel and click "Create Ticket".</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary/30 p-5 rounded-2xl border border-border/50 hover:border-primary/30 transition-colors group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Complete Order</h4>
                  <p className="text-sm text-muted-foreground">Our team will guide you through the EU-friendly payment options.</p>
                </div>
              </div>
            </div>
          </div>
          
          <a 
            href="https://discord.gg/Jx6JFKqDS9" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-5 rounded-2xl font-bold text-white shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-[#5865F2] hover:bg-[#4752C4] hover:shadow-[#5865F2]/40 text-lg"
          >
            <MessageSquare className="w-6 h-6" />
            Join Discord & Purchase
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
