import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
  discount?: number;
  rating?: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.discount && (
          <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground">
            -{product.discount}%
          </Badge>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="secondary">Indisponível</Badge>
          </div>
        )}
        <button className="absolute top-2 left-2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50">
          <Heart className="w-5 h-5 text-red-500" />
        </button>
      </div>
      <div className="p-4 space-y-3">
        <div>
          <Badge variant="outline" className="mb-2">
            {product.category}
          </Badge>
          <h3 className="line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>
        </div>
        <div className="flex items-baseline gap-2">
          {product.discount && (
            <span className="text-muted-foreground line-through">
              R$ {product.price.toFixed(2)}
            </span>
          )}
          <span className="text-primary">
            R$ {finalPrice.toFixed(2)}
          </span>
        </div>
        <Button
          className="w-full"
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {product.inStock ? "Adicionar" : "Indisponível"}
        </Button>
      </div>
    </Card>
  );
}
