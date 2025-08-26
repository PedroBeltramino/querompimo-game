"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Medal, Award, TrendingUp, Users, Target, ArrowLeft } from "lucide-react"

interface PlayerStats {
  id: string
  name: string
  totalGames: number
  wins: number
  totalPoints: number
  averageAccuracy: number
  bestGuess: number
  lastPlayed: Date
}

interface LeaderboardProps {
  onBack: () => void
  currentPlayerName: string
}

export default function Leaderboard({ onBack, currentPlayerName }: LeaderboardProps) {
  const [playerStats, setPlayerStats] = useState<PlayerStats[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<"all" | "week" | "month">("all")

  useEffect(() => {
    // Simulate loading leaderboard data
    const mockStats: PlayerStats[] = [
      {
        id: "1",
        name: currentPlayerName,
        totalGames: 12,
        wins: 4,
        totalPoints: 2850,
        averageAccuracy: 87.5,
        bestGuess: 0, // Exact guess
        lastPlayed: new Date(),
      },
      {
        id: "2",
        name: "María González",
        totalGames: 28,
        wins: 12,
        totalPoints: 4200,
        averageAccuracy: 92.1,
        bestGuess: 5,
        lastPlayed: new Date(Date.now() - 86400000), // 1 day ago
      },
      {
        id: "3",
        name: "Carlos Rodríguez",
        totalGames: 35,
        wins: 8,
        totalPoints: 3750,
        averageAccuracy: 85.3,
        bestGuess: 12,
        lastPlayed: new Date(Date.now() - 172800000), // 2 days ago
      },
      {
        id: "4",
        name: "Ana Martínez",
        totalGames: 22,
        wins: 9,
        totalPoints: 3100,
        averageAccuracy: 89.7,
        bestGuess: 3,
        lastPlayed: new Date(Date.now() - 259200000), // 3 days ago
      },
      {
        id: "5",
        name: "Luis Fernández",
        totalGames: 18,
        wins: 5,
        totalPoints: 2400,
        averageAccuracy: 78.9,
        bestGuess: 25,
        lastPlayed: new Date(Date.now() - 345600000), // 4 days ago
      },
      {
        id: "6",
        name: "Sofia López",
        totalGames: 31,
        wins: 11,
        totalPoints: 3900,
        averageAccuracy: 91.2,
        bestGuess: 8,
        lastPlayed: new Date(Date.now() - 432000000), // 5 days ago
      },
    ]

    setPlayerStats(mockStats.sort((a, b) => b.totalPoints - a.totalPoints))
  }, [currentPlayerName])

  const getPlayerInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return (
          <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
            {position}
          </div>
        )
    }
  }

  const getRankBadgeColor = (position: number) => {
    switch (position) {
      case 1:
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30"
      case 2:
        return "bg-gray-400/20 text-gray-700 border-gray-400/30"
      case 3:
        return "bg-amber-600/20 text-amber-700 border-amber-600/30"
      default:
        return "bg-muted text-muted-foreground border-muted"
    }
  }

  const formatAccuracy = (accuracy: number) => {
    return `${accuracy.toFixed(1)}%`
  }

  const formatBestGuess = (difference: number) => {
    if (difference === 0) return "¡Exacto!"
    return `±$${difference}`
  }

  const currentPlayerStats = playerStats.find((p) => p.name === currentPlayerName)
  const currentPlayerRank = playerStats.findIndex((p) => p.name === currentPlayerName) + 1

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-border">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Button>
        <h1 className="font-heading text-xl font-bold">Clasificación</h1>
        <div className="w-20" /> {/* Spacer for centering */}
      </header>

      <main className="flex-1 p-4 space-y-6">
        {/* Current Player Stats */}
        {currentPlayerStats && (
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Tu Rendimiento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="w-12 h-12 border-2 border-primary">
                  <AvatarFallback className="text-lg font-bold bg-primary/20">
                    {getPlayerInitials(currentPlayerStats.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-bold">{currentPlayerStats.name}</h3>
                  <div className="flex items-center gap-2">
                    <Badge className={`${getRankBadgeColor(currentPlayerRank)} text-xs`}>
                      Puesto #{currentPlayerRank}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {currentPlayerStats.totalPoints.toLocaleString()} puntos
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-background/50 rounded-lg">
                  <div className="font-heading text-2xl font-bold text-accent">{currentPlayerStats.wins}</div>
                  <div className="text-xs text-muted-foreground">Victorias</div>
                </div>
                <div className="text-center p-3 bg-background/50 rounded-lg">
                  <div className="font-heading text-2xl font-bold text-primary">
                    {formatAccuracy(currentPlayerStats.averageAccuracy)}
                  </div>
                  <div className="text-xs text-muted-foreground">Precisión</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Leaderboard Tabs */}
        <Tabs value={selectedPeriod} onValueChange={(value) => setSelectedPeriod(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">Todo el tiempo</TabsTrigger>
            <TabsTrigger value="month">Este mes</TabsTrigger>
            <TabsTrigger value="week">Esta semana</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedPeriod} className="space-y-4">
            {/* Top 3 Podium */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  Top 3 Jugadores
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center items-end gap-4 mb-6">
                  {/* Second Place */}
                  {playerStats[1] && (
                    <div className="text-center">
                      <Avatar className="w-12 h-12 mx-auto mb-2 border-2 border-gray-400">
                        <AvatarFallback className="bg-gray-400/20">
                          {getPlayerInitials(playerStats[1].name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-gray-400/20 rounded-lg p-3 h-16 flex flex-col justify-center">
                        <Medal className="w-6 h-6 mx-auto mb-1 text-gray-400" />
                        <div className="text-xs font-bold">{playerStats[1].name.split(" ")[0]}</div>
                      </div>
                    </div>
                  )}

                  {/* First Place */}
                  {playerStats[0] && (
                    <div className="text-center">
                      <Avatar className="w-16 h-16 mx-auto mb-2 border-2 border-yellow-500">
                        <AvatarFallback className="bg-yellow-500/20 text-lg">
                          {getPlayerInitials(playerStats[0].name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-yellow-500/20 rounded-lg p-4 h-20 flex flex-col justify-center">
                        <Trophy className="w-8 h-8 mx-auto mb-1 text-yellow-500" />
                        <div className="text-sm font-bold">{playerStats[0].name.split(" ")[0]}</div>
                      </div>
                    </div>
                  )}

                  {/* Third Place */}
                  {playerStats[2] && (
                    <div className="text-center">
                      <Avatar className="w-12 h-12 mx-auto mb-2 border-2 border-amber-600">
                        <AvatarFallback className="bg-amber-600/20">
                          {getPlayerInitials(playerStats[2].name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-amber-600/20 rounded-lg p-3 h-16 flex flex-col justify-center">
                        <Award className="w-6 h-6 mx-auto mb-1 text-amber-600" />
                        <div className="text-xs font-bold">{playerStats[2].name.split(" ")[0]}</div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Full Rankings */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Clasificación Completa
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {playerStats.map((player, index) => {
                  const position = index + 1
                  const isCurrentPlayer = player.name === currentPlayerName

                  return (
                    <div
                      key={player.id}
                      className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                        isCurrentPlayer
                          ? "bg-primary/10 border border-primary/20 scale-[1.02]"
                          : "bg-muted/30 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {getRankIcon(position)}
                          <Badge variant="outline" className={`${getRankBadgeColor(position)} text-xs font-bold`}>
                            #{position}
                          </Badge>
                        </div>
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="text-sm font-semibold">
                            {getPlayerInitials(player.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">
                            {player.name}
                            {isCurrentPlayer && " (Tú)"}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>{player.totalGames} partidas</span>
                            <span>{player.wins} victorias</span>
                            <span>{formatAccuracy(player.averageAccuracy)} precisión</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-mono text-lg font-bold text-primary">
                          {player.totalPoints.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">puntos</div>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" />
                  Estadísticas Generales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="font-heading text-2xl font-bold text-primary">
                      {playerStats.reduce((acc, p) => acc + p.totalGames, 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">Partidas totales</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="font-heading text-2xl font-bold text-accent">{playerStats.length}</div>
                    <div className="text-sm text-muted-foreground">Jugadores activos</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="font-heading text-2xl font-bold text-secondary">
                      {formatAccuracy(playerStats.reduce((acc, p) => acc + p.averageAccuracy, 0) / playerStats.length)}
                    </div>
                    <div className="text-sm text-muted-foreground">Precisión promedio</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="font-heading text-2xl font-bold text-primary">
                      {Math.min(...playerStats.map((p) => p.bestGuess)) === 0
                        ? "¡Exacto!"
                        : `±$${Math.min(...playerStats.map((p) => p.bestGuess))}`}
                    </div>
                    <div className="text-sm text-muted-foreground">Mejor predicción</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
