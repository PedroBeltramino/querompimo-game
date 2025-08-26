"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import ReceiptUpload from "@/components/receipt-upload"
import GameRoom from "@/components/game-room"
import Leaderboard from "@/components/leaderboard"

type GameMode = "lobby" | "join" | "create" | "playing" | "leaderboard"

interface RoomData {
  image: string
  hint: string
  roomCode: string
  maskPosition?: { x: number; y: number; width: number; height: number }
}

export default function QueRompimoLobby() {
  const [gameMode, setGameMode] = useState<GameMode>("lobby")
  const [roomCode, setRoomCode] = useState("")
  const [playerName, setPlayerName] = useState("")
  const [currentRoom, setCurrentRoom] = useState<RoomData | null>(null)
  const [isHost, setIsHost] = useState(false)

  const handleCreateRoom = (roomData: RoomData) => {
    setCurrentRoom(roomData)
    setIsHost(true)
    setGameMode("playing")
  }

  const handleJoinRoom = () => {
    if (roomCode.length >= 3 && playerName.trim().length >= 2) {
      // Simulate joining a room with mock data
      const mockRoomData: RoomData = {
        image: "/restaurant-receipt.png",
        hint: "Fuimos 4 personas, pedimos entrada y postre 🍰",
        roomCode: roomCode,
        maskPosition: { x: 30, y: 70, width: 20, height: 10 },
      }
      setCurrentRoom(mockRoomData)
      setIsHost(false)
      setGameMode("playing")
    }
  }

  const handleLeaveRoom = () => {
    setCurrentRoom(null)
    setIsHost(false)
    setGameMode("lobby")
    setRoomCode("")
    setPlayerName("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card flex flex-col">
      {gameMode === "create" ? (
        <ReceiptUpload onBack={() => setGameMode("lobby")} onCreateRoom={handleCreateRoom} />
      ) : gameMode === "playing" && currentRoom ? (
        <GameRoom
          roomData={currentRoom}
          playerName={playerName || "Jugador"}
          isHost={isHost}
          onLeaveRoom={handleLeaveRoom}
        />
      ) : gameMode === "leaderboard" ? (
        <Leaderboard onBack={() => setGameMode("lobby")} currentPlayerName={playerName || "Jugador"} />
      ) : (
        <>
          {/* Header with Logo */}
          <header className="flex justify-center pt-8 pb-4">
            <div className="relative w-64 h-20">
              <Image src="/images/querompimo-logo.jpg" alt="QueRompimo Logo" fill className="object-contain" priority />
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 flex flex-col items-center justify-center px-4 pb-8">
            <div className="w-full max-w-md space-y-6">
              {gameMode === "lobby" ? (
                <>
                  {/* Welcome Message */}
                  <div className="text-center space-y-3">
                    <h1 className="font-heading text-3xl font-bold text-foreground">¡Bienvenido a QueRompimo!</h1>
                    <p className="text-muted-foreground text-lg">
                      El juego donde adivinas el total de la cuenta con tus amigos
                    </p>
                  </div>

                  {/* Game Mode Cards */}
                  <div className="space-y-4">
                    <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors cursor-pointer">
                      <CardContent className="p-6">
                        <Button
                          className="w-full h-16 text-lg font-heading font-semibold bg-primary hover:bg-primary/90"
                          size="lg"
                          onClick={() => setGameMode("create")}
                        >
                          🎯 Crear Partida
                        </Button>
                        <p className="text-sm text-muted-foreground mt-3 text-center">
                          Sube tu ticket y desafía a tus amigos
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-accent/20 hover:border-accent/40 transition-colors cursor-pointer">
                      <CardContent className="p-6">
                        <Button
                          className="w-full h-16 text-lg font-heading font-semibold bg-accent hover:bg-accent/90"
                          size="lg"
                          onClick={() => setGameMode("join")}
                        >
                          🎮 Unirse a Partida
                        </Button>
                        <p className="text-sm text-muted-foreground mt-3 text-center">
                          Ingresa el código de sala para jugar
                        </p>
                      </CardContent>
                    </Card>

                    {/* Leaderboard Access Button */}
                    <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors cursor-pointer">
                      <CardContent className="p-6">
                        <Button
                          className="w-full h-16 text-lg font-heading font-semibold bg-secondary hover:bg-secondary/90"
                          size="lg"
                          onClick={() => setGameMode("leaderboard")}
                        >
                          🏆 Clasificación
                        </Button>
                        <p className="text-sm text-muted-foreground mt-3 text-center">Ve tu ranking y estadísticas</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Fun Stats */}
                  <Card className="bg-muted/50 border-muted">
                    <CardContent className="p-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="font-heading text-2xl font-bold text-primary">3min</div>
                          <div className="text-xs text-muted-foreground">Duración promedio</div>
                        </div>
                        <div>
                          <div className="font-heading text-2xl font-bold text-accent">50</div>
                          <div className="text-xs text-muted-foreground">Jugadores máx</div>
                        </div>
                        <div>
                          <div className="font-heading text-2xl font-bold text-secondary">∞</div>
                          <div className="text-xs text-muted-foreground">Diversión</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <>
                  {/* Join Game Form */}
                  <div className="text-center space-y-3">
                    <h2 className="font-heading text-2xl font-bold text-foreground">Unirse a Partida</h2>
                    <p className="text-muted-foreground">Ingresa el código de sala que te compartieron</p>
                  </div>

                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Código de Sala</label>
                        <Input
                          placeholder="Ej: ABC123"
                          value={roomCode}
                          onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                          className="text-center text-lg font-mono tracking-wider"
                          maxLength={6}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Tu Nombre</label>
                        <Input
                          placeholder="Ingresa tu nombre"
                          className="text-lg"
                          value={playerName}
                          onChange={(e) => setPlayerName(e.target.value)}
                        />
                      </div>

                      <Button
                        className="w-full h-12 text-lg font-heading font-semibold bg-accent hover:bg-accent/90"
                        disabled={roomCode.length < 3 || playerName.trim().length < 2}
                        onClick={handleJoinRoom}
                      >
                        🚀 ¡Entrar al Juego!
                      </Button>
                    </CardContent>
                  </Card>

                  <Button
                    variant="ghost"
                    onClick={() => setGameMode("lobby")}
                    className="w-full text-muted-foreground hover:text-foreground"
                  >
                    ← Volver al inicio
                  </Button>
                </>
              )}
            </div>
          </main>

          {/* Footer */}
          <footer className="pb-6 px-4">
            <div className="flex flex-col items-center space-y-3">
              <div className="relative w-16 h-16">
                <Image src="/images/trs-logo.jpg" alt="TRS LLC Logo" fill className="object-contain" />
              </div>
              <div className="text-center text-xs text-muted-foreground max-w-sm">
                <p className="font-medium">QueRompimo fue creado por TRS Investments LLC.</p>
                <p className="mt-1">
                  TRS Investments LLC es una firma independiente de innovación y desarrollo de productos digitales con
                  foco en experiencias sociales y de entretenimiento interactivo.
                </p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  )
}
