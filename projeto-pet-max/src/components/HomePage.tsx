import { ArrowRight, Heart, Truck, Shield, HeadphonesIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const categories = [
    {
      name: "Alimentos",
      image: "https://images.unsplash.com/photo-1598134493179-51332e56807f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBmb29kJTIwYm93bHxlbnwxfHx8fDE3NjM5NjYwMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Rações e petiscos",
    },
    {
      name: "Brinquedos",
      image: "https://images.unsplash.com/photo-1676572901324-9cfacb1b8f15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjB0b3klMjBwbGF5aW5nfGVufDF8fHx8MTc2NDAzMTAyOHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Diversão garantida",
    },
    {
      name: "Higiene",
      image: "https://images.unsplash.com/photo-1759310386260-30f650eff921?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBncm9vbWluZyUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2NDAzMTAyOXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Cuidados essenciais",
    },
    {
      name: "Saúde",
      image: "https://images.unsplash.com/photo-1761203430562-36ea791aaf53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBtZWRpY2luZSUyMHZldGVyaW5hcnl8ZW58MXx8fHwxNzY0MDMxMDI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Medicamentos e vitaminas",
    },
  ];

  const benefits = [
    {
      icon: Truck,
      title: "Frete Grátis",
      description: "Em compras acima de R$ 150",
    },
    {
      icon: Shield,
      title: "Compra Segura",
      description: "Proteção em todas as compras",
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte 24/7",
      description: "Atendimento sempre disponível",
    },
    {
      icon: Heart,
      title: "Cashback",
      description: "Ganhe pontos em cada compra",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-white">
                Tudo para o seu Pet em um só lugar!
              </h1>
              <p className="text-white/90">
                Alimentos, brinquedos, acessórios e muito mais para cães, gatos
                e outros pets. Qualidade e carinho em cada produto.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  onClick={() => onNavigate("catalog")}
                >
                  Ver Produtos
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Saiba Mais
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1728661631084-5f44797184e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRvZyUyMGNhdCUyMHBldHN8ZW58MXx8fHwxNzY0MDI3OTc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Happy pets"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2>Categorias Populares</h2>
            <p className="text-muted-foreground mt-2">
              Navegue pelas nossas categorias de produtos
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card
                key={category.name}
                className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                onClick={() => onNavigate("catalog")}
              >
                <div className="aspect-square relative overflow-hidden">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3>{category.name}</h3>
                  <p className="text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex flex-col items-center text-center space-y-3"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3>{benefit.title}</h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-secondary to-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-white mb-4">
            Cadastre-se e ganhe 10% OFF na primeira compra!
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Receba ofertas exclusivas, novidades e dicas para cuidar melhor do
            seu pet.
          </p>
          <Button
            size="lg"
            className="bg-white text-secondary hover:bg-white/90"
            onClick={() => onNavigate("login")}
          >
            Criar Conta Grátis
          </Button>
        </div>
      </section>
    </div>
  );
}
