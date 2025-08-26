"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Share2, RotateCcw, Trophy, Sparkles } from "lucide-react"

interface Player {
  id: string
  name: string
  guess: number | null
  hasGuessed: boolean
}

interface WinnerCelebrationProps {
  players: Player[]
  actualTotal: number
  roomCode: string
  onPlayAgain: () => void
  onShareResults: () => void
  currentPlayerName: string
}

export default function WinnerCelebration({
  players,
  actualTotal,
  roomCode,
  onPlayAgain,
  onShareResults,
  currentPlayerName,
}: WinnerCelebrationProps) {
  const [showConfetti, setShowConfetti] = useState(true)
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    // Animation sequence
    const timer1 = setTimeout(() => setAnimationPhase(1), 500)
    const timer2 = setTimeout(() => setAnimationPhase(2), 1500)
    const timer3 = setTimeout(() => setShowConfetti(false), 4000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getPlayerInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const sortedPlayers = players
    .filter((p) => p.hasGuessed && p.guess)
    .sort((a, b) => Math.abs((a.guess || 0) - actualTotal) - Math.abs((b.guess || 0) - actualTotal))

  const winner = sortedPlayers[0]
  const isCurrentPlayerWinner = winner?.name === currentPlayerName

  return (
    <div className="space-y-6">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                transform: `translateY(${100 + Math.random() * 100}vh)`,
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: ["#15803d", "#84cc16", "#ef4444", "#6366f1", "#f59e0b"][
                    Math.floor(Math.random() * 5)
                  ],
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Winner Announcement */}
      <Card className="border-accent/40 bg-gradient-to-br from-accent/10 to-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-primary/5 animate-pulse" />
        <CardHeader className="text-center relative z-10">
          <div
            className={`transition-all duration-1000 ${animationPhase >= 1 ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
          >
            <Trophy className="w-16 h-16 mx-auto mb-4 text-accent animate-bounce" />
            <CardTitle className="font-heading text-2xl font-bold text-foreground mb-2">
              {isCurrentPlayerWinner ? "¡FELICITACIONES!" : "¡TENEMOS GANADOR!"}
            </CardTitle>
            <div className="flex items-center justify-center gap-3 mb-4">
              <Avatar className="w-12 h-12 border-2 border-accent">
                <AvatarFallback className="text-lg font-bold bg-accent/20">
                  {getPlayerInitials(winner?.name || "")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-heading text-xl font-bold text-primary">{winner?.name}</p>
                <p className="text-sm text-muted-foreground">
                  {isCurrentPlayerWinner ? "¡Eres el campeón!" : "Es el campeón de esta ronda"}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10">
          <div
            className={`transition-all duration-1000 delay-500 ${animationPhase >= 2 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            <div className="text-center space-y-3">
              <div className="bg-background/80 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-sm text-muted-foreground mb-1">Total real del ticket</p>
                <p className="text-3xl font-bold font-mono text-foreground">{formatCurrency(actualTotal)}</p>
              </div>

              <div className="bg-background/80 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-sm text-muted-foreground mb-1">Predicción ganadora</p>
                <p className="text-xl font-bold font-mono text-primary">{formatCurrency(winner?.guess || 0)}</p>
                <p className="text-xs text-muted-foreground">
                  Diferencia:{" "}
                  {Math.abs((winner?.guess || 0) - actualTotal) === 0
                    ? "¡Exacto!"
                    : `±${formatCurrency(Math.abs((winner?.guess || 0) - actualTotal))}`}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Results */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            Resultados Finales
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {sortedPlayers.map((player, index) => {
            const difference = Math.abs((player.guess || 0) - actualTotal)
            const isWinner = index === 0
            const isCurrentPlayer = player.name === currentPlayerName

            return (
              <div
                key={player.id}
                className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 ${
                  isWinner
                    ? "bg-gradient-to-r from-accent/20 to-primary/20 border-2 border-accent/40 scale-105"
                    : isCurrentPlayer
                      ? "bg-muted/50 border border-primary/20"
                      : "bg-muted/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={isWinner ? "default" : "secondary"}
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        isWinner ? "bg-accent text-accent-foreground" : ""
                      }`}
                    >
                      {index + 1}
                    </Badge>
                    {isWinner && <Trophy className="w-5 h-5 text-accent" />}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="text-sm font-semibold">{getPlayerInitials(player.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">
                      {player.name}
                      {isCurrentPlayer && " (Tú)"}
                    </p>
                    {isWinner && <p className="text-xs text-accent font-semibold">¡Ganador!</p>}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-lg font-semibold">{formatCurrency(player.guess || 0)}</div>
                  <div className="text-xs text-muted-foreground">
                    {difference === 0 ? (
                      <span className="text-accent font-semibold">¡Exacto!</span>
                    ) : (
                      `±${formatCurrency(difference)}`
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={onShareResults}
          variant="outline"
          className="h-12 flex items-center gap-2 font-heading font-semibold bg-transparent"
        >
          <Share2 className="w-4 h-4" />
          Compartir
        </Button>
        <Button
          onClick={onPlayAgain}
          className="h-12 flex items-center gap-2 font-heading font-semibold bg-primary hover:bg-primary/90"
        >
          <RotateCcw className="w-4 h-4" />
          Jugar de Nuevo
        </Button>
      </div>

      {/* Game Stats */}
      <Card className="bg-muted/30">
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="font-heading text-lg font-bold text-primary">{sortedPlayers.length}</div>
              <div className="text-xs text-muted-foreground">Jugadores</div>
            </div>
            <div>
              <div className="font-heading text-lg font-bold text-accent">{roomCode}</div>
              <div className="text-xs text-muted-foreground">Código de sala</div>
            </div>
            <div>
              <div className="font-heading text-lg font-bold text-secondary">
                {Math.round(
                  sortedPlayers.reduce((acc, p) => acc + Math.abs((p.guess || 0) - actualTotal), 0) /
                    sortedPlayers.length,
                )}
              </div>
              <div className="text-xs text-muted-foreground">Diferencia promedio</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
