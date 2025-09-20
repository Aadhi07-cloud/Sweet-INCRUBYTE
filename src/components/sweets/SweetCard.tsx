import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, Package, Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

interface Sweet {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description: string | null;
  image_url: string | null;
}

interface SweetCardProps {
  sweet: Sweet;
  isAdmin?: boolean;
  onEdit?: (sweet: Sweet) => void;
  onDelete?: (sweetId: string) => void;
}

export const SweetCard = ({ sweet, isAdmin, onEdit, onDelete }: SweetCardProps) => {
  const [purchasing, setPurchasing] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handlePurchase = async () => {
    setPurchasing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to purchase sweets.",
          variant: "destructive",
        });
        return;
      }

      // Check if sweet is in stock
      if (sweet.quantity <= 0) {
        toast({
          title: "Out of Stock",
          description: "This sweet is currently out of stock.",
          variant: "destructive",
        });
        return;
      }

      // Create purchase record
      const { error: purchaseError } = await supabase
        .from("purchases")
        .insert({
          user_id: user.id,
          sweet_id: sweet.id,
          quantity: 1,
          unit_price: sweet.price,
          total_price: sweet.price,
        });

      if (purchaseError) throw purchaseError;

      // Update sweet quantity
      const { error: updateError } = await supabase
        .from("sweets")
        .update({ quantity: sweet.quantity - 1 })
        .eq("id", sweet.id);

      if (updateError) throw updateError;

      toast({
        title: "Purchase Successful!",
        description: `You've successfully purchased ${sweet.name} for $${sweet.price.toFixed(2)}`,
      });

      // Refresh the sweets data
      queryClient.invalidateQueries({ queryKey: ["sweets"] });
    } catch (error: any) {
      toast({
        title: "Purchase Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setPurchasing(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Chocolate': 'bg-chocolate text-white',
      'Gummy': 'bg-candy-green text-white',
      'Hard Candy': 'bg-candy-blue text-white',
      'Macarons': 'bg-primary text-primary-foreground',
      'Fudge': 'bg-caramel text-white',
      'Lollipops': 'bg-candy-yellow text-chocolate',
      'Spun Sugar': 'bg-candy-orange text-white',
    };
    return colors[category] || 'bg-secondary text-secondary-foreground';
  };

  return (
    <Card className="group hover:shadow-candy transition-all duration-300 transform hover:scale-[1.02] border-primary/10">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <Badge className={`${getCategoryColor(sweet.category)} text-xs font-medium`}>
            {sweet.category}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Package className="h-3 w-3" />
            <span>{sweet.quantity}</span>
          </div>
        </div>
        <CardTitle className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
          {sweet.name}
        </CardTitle>
        <CardDescription className="text-sm line-clamp-2">
          {sweet.description || "Delicious sweet treat"}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            ${sweet.price.toFixed(2)}
          </span>
          {sweet.quantity <= 0 && (
            <Badge variant="destructive" className="text-xs">
              Out of Stock
            </Badge>
          )}
          {sweet.quantity > 0 && sweet.quantity <= 5 && (
            <Badge variant="outline" className="text-xs text-candy-orange border-candy-orange">
              Low Stock
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        {!isAdmin ? (
          <Button
            onClick={handlePurchase}
            disabled={sweet.quantity <= 0 || purchasing}
            className="w-full"
            variant="purchase"
          >
            {purchasing && <Loader2 className="h-4 w-4 animate-spin" />}
            <ShoppingCart className="h-4 w-4" />
            {sweet.quantity <= 0 ? "Out of Stock" : "Purchase"}
          </Button>
        ) : (
          <div className="flex gap-2 w-full">
            <Button
              onClick={() => onEdit?.(sweet)}
              variant="pastel"
              size="sm"
              className="flex-1"
            >
              Edit
            </Button>
            <Button
              onClick={() => onDelete?.(sweet.id)}
              variant="destructive"
              size="sm"
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};