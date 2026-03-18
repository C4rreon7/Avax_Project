import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sword, Shield, Wand2, ExternalLink } from "lucide-react"

const characters = [
  {
    name: "Avax Warrior",
    class: "Melee Fighter",
    rarity: "Legendary",
    rarityColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    icon: Sword,
    stats: { attack: 85, defense: 70 },
    color: "from-amber-500/20 to-transparent",
    accentColor: "text-amber-400",
  },
  {
    name: "Chain Hunter",
    class: "Ranged Assassin",
    rarity: "Epic",
    rarityColor: "bg-primary/20 text-primary border-primary/30",
    icon: Shield,
    stats: { attack: 92, defense: 45 },
    color: "from-primary/20 to-transparent",
    accentColor: "text-primary",
  },
  {
    name: "Subnet Wizard",
    class: "Magic Caster",
    rarity: "Rare",
    rarityColor: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    icon: Wand2,
    stats: { attack: 95, defense: 35 },
    color: "from-sky-500/20 to-transparent",
    accentColor: "text-sky-400",
  },
]

export function NFTShowcase() {
  return (
    <section id="inventory" className="relative py-24">
      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            NFT Collection
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Meet Your Champions
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Collect unique heroes, each with their own abilities and stats
          </p>
        </div>

        {/* NFT Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {characters.map((character) => {
            const Icon = character.icon
            return (
              <Card 
                key={character.name}
                className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Card Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${character.color} opacity-0 transition-opacity group-hover:opacity-100`} />
                
                <CardHeader className="relative">
                  <Badge variant="outline" className={`w-fit ${character.rarityColor}`}>
                    {character.rarity}
                  </Badge>
                </CardHeader>

                <CardContent className="relative">
                  {/* Character Icon/Placeholder */}
                  <div className="mb-6 flex aspect-square items-center justify-center rounded-xl border border-border/50 bg-muted/50">
                    <Icon className={`h-24 w-24 ${character.accentColor} opacity-80`} />
                  </div>

                  {/* Character Info */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">{character.name}</h3>
                    <p className="text-sm text-muted-foreground">{character.class}</p>
                  </div>

                  {/* Stats */}
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="text-xs text-muted-foreground">Attack</div>
                      <div className={`text-lg font-bold ${character.accentColor}`}>
                        {character.stats.attack}
                      </div>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="text-xs text-muted-foreground">Defense</div>
                      <div className={`text-lg font-bold ${character.accentColor}`}>
                        {character.stats.defense}
                      </div>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="relative">
                  <Button 
                    variant="outline" 
                    className="w-full gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/10"
                  >
                    View in Market
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
