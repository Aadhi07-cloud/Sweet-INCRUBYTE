import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { SweetCard } from "@/components/sweets/SweetCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Plus, Settings, BarChart3, Package, TrendingUp } from "lucide-react";
import { Navigate } from "react-router-dom";

const Admin = () => {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSweet, setEditingSweet] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    
    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();
      setProfile(profile);
    }
    setLoading(false);
  };

  const { data: sweets } = useQuery({
    queryKey: ["sweets"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sweets")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const { data: purchases } = useQuery({
    queryKey: ["purchases"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("purchases")
        .select("*, sweets(name)")
        .order("purchased_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const categories = ["Chocolate", "Gummy", "Hard Candy", "Macarons", "Fudge", "Lollipops", "Spun Sugar", "Other"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const sweetData = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
        description: formData.description,
      };

      if (editingSweet) {
        const { error } = await supabase
          .from("sweets")
          .update(sweetData)
          .eq("id", editingSweet.id);
        
        if (error) throw error;
        
        toast({
          title: "Sweet updated successfully!",
          description: `${formData.name} has been updated.`,
        });
      } else {
        const { error } = await supabase
          .from("sweets")
          .insert(sweetData);
        
        if (error) throw error;
        
        toast({
          title: "Sweet added successfully!",
          description: `${formData.name} has been added to the inventory.`,
        });
      }

      queryClient.invalidateQueries({ queryKey: ["sweets"] });
      setDialogOpen(false);
      setEditingSweet(null);
      setFormData({ name: "", category: "", price: "", quantity: "", description: "" });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (sweet: any) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString(),
      description: sweet.description || "",
    });
    setDialogOpen(true);
  };

  const handleDelete = async (sweetId: string) => {
    try {
      const { error } = await supabase
        .from("sweets")
        .delete()
        .eq("id", sweetId);
      
      if (error) throw error;
      
      toast({
        title: "Sweet deleted successfully!",
        description: "The sweet has been removed from inventory.",
      });
      
      queryClient.invalidateQueries({ queryKey: ["sweets"] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleRestock = async (sweetId: string, currentQuantity: number) => {
    const restockAmount = prompt("Enter restock quantity:", "10");
    if (!restockAmount) return;

    try {
      const { error } = await supabase
        .from("sweets")
        .update({ quantity: currentQuantity + parseInt(restockAmount) })
        .eq("id", sweetId);
      
      if (error) throw error;
      
      toast({
        title: "Restocked successfully!",
        description: `Added ${restockAmount} units to inventory.`,
      });
      
      queryClient.invalidateQueries({ queryKey: ["sweets"] });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user || !profile?.is_admin) {
    return <Navigate to="/" replace />;
  }

  const totalRevenue = purchases?.reduce((sum, purchase) => sum + parseFloat(purchase.total_price.toString()), 0) || 0;
  const totalSales = purchases?.length || 0;
  const lowStockCount = sweets?.filter(sweet => sweet.quantity <= 5).length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/10">
      <Header />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Settings className="h-8 w-8 text-primary" />
              Admin Panel
            </h1>
            <p className="text-muted-foreground mt-2">Manage your sweet shop inventory and sales</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="sweet" size="lg">
                <Plus className="h-5 w-5" />
                Add New Sweet
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>
                  {editingSweet ? "Edit Sweet" : "Add New Sweet"}
                </DialogTitle>
                <DialogDescription>
                  {editingSweet ? "Update the sweet details" : "Add a new sweet to your inventory"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <Button type="submit" variant="sweet" className="w-full">
                  {editingSweet ? "Update Sweet" : "Add Sweet"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">${totalRevenue.toFixed(2)}</div>
            </CardContent>
          </Card>
          <Card className="border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <BarChart3 className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{totalSales}</div>
            </CardContent>
          </Card>
          <Card className="border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <Package className="h-4 w-4 text-candy-orange" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-candy-orange">{lowStockCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Sweets Management */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Inventory Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sweets?.map((sweet) => (
              <div key={sweet.id} className="relative group">
                <SweetCard
                  sweet={sweet}
                  isAdmin={true}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
                {sweet.quantity <= 5 && (
                  <Button
                    onClick={() => handleRestock(sweet.id, sweet.quantity)}
                    variant="candy"
                    size="sm"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Package className="h-3 w-3" />
                    Restock
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;