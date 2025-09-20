import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Calendar, DollarSign } from "lucide-react";
import { format } from "date-fns";

const Purchases = () => {
  const { data: purchases, isLoading } = useQuery({
    queryKey: ["user-purchases"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("purchases")
        .select("*, sweets(name, category)")
        .eq("user_id", user.id)
        .order("purchased_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const totalSpent = purchases?.reduce((sum, purchase) => sum + parseFloat(purchase.total_price.toString()), 0) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/10">
      <Header />
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3 mb-4">
            <ShoppingBag className="h-8 w-8 text-primary" />
            My Purchases
          </h1>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <DollarSign className="h-3 w-3" />
                Total: ${totalSpent.toFixed(2)}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/20">
                {purchases?.length || 0} Purchases
              </Badge>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : purchases?.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛍️</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No purchases yet</h3>
            <p className="text-muted-foreground">
              Start shopping to see your purchase history here!
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {purchases?.map((purchase) => (
              <Card key={purchase.id} className="border-primary/10 hover:shadow-sweet transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg font-semibold text-foreground">
                        {purchase.sweets?.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {purchase.sweets?.category}
                        </Badge>
                        <span className="text-muted-foreground">
                          Quantity: {purchase.quantity}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">
                        ${parseFloat(purchase.total_price.toString()).toFixed(2)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        ${parseFloat(purchase.unit_price.toString()).toFixed(2)} each
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Purchased on {format(new Date(purchase.purchased_at), "PPP 'at' p")}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Purchases;