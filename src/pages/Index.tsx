import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/layout/Header";
import { SweetCard } from "@/components/sweets/SweetCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Sparkles, TrendingUp } from "lucide-react";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");

  const { data: sweets, isLoading } = useQuery({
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

  // Get unique categories for filter
  const categories = Array.from(new Set(sweets?.map(sweet => sweet.category) || []));

  // Filter sweets based on search and filters
  const filteredSweets = sweets?.filter(sweet => {
    const matchesSearch = sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sweet.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !categoryFilter || categoryFilter === "all" || sweet.category === categoryFilter;
    
    const matchesPrice = !priceFilter || priceFilter === "all" ||
      (priceFilter === "under-5" && sweet.price < 5) ||
      (priceFilter === "5-10" && sweet.price >= 5 && sweet.price <= 10) ||
      (priceFilter === "10-15" && sweet.price >= 10 && sweet.price <= 15) ||
      (priceFilter === "over-15" && sweet.price > 15);
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/10">
      <Header />
      <main className="container py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-sweet rounded-full shadow-glow animate-pulse">
              <Sparkles className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Welcome to <span className="text-primary">Sweet Shop</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover our delightful collection of premium sweets, candies, and treats. 
            From artisanal chocolates to colorful gummies, we have something sweet for everyone!
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <TrendingUp className="h-3 w-3" />
                {sweets?.length || 0} Sweets Available
              </Badge>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for sweets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-primary/20 focus:border-primary"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-48 border-primary/20">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger className="w-full md:w-48 border-primary/20">
              <SelectValue placeholder="All Prices" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="under-5">Under $5</SelectItem>
              <SelectItem value="5-10">$5 - $10</SelectItem>
              <SelectItem value="10-15">$10 - $15</SelectItem>
              <SelectItem value="over-15">Over $15</SelectItem>
            </SelectContent>
          </Select>
          {(searchQuery || (categoryFilter && categoryFilter !== "all") || (priceFilter && priceFilter !== "all")) && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("all");
                setPriceFilter("all");
              }}
              className="border-primary/20"
            >
              Clear Filters
            </Button>
          )}
        </div>

        {/* Sweets Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : filteredSweets?.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🍭</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No sweets found</h3>
            <p className="text-muted-foreground">
              {searchQuery || (categoryFilter && categoryFilter !== "all") || (priceFilter && priceFilter !== "all")
                ? "Try adjusting your search or filters"
                : "Check back soon for new treats!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSweets?.map((sweet) => (
              <SweetCard key={sweet.id} sweet={sweet} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;