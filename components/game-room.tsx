"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import Image from "next/image"
import { Users, Clock, Eye, Send, MessageCircle } from "lucide-react"
import WinnerCelebration from "./winner-celebration"

interface Player {
  id: string
  name: string
  guess: number | null
  hasGuessed: boolean
}

interface ChatMessage {
  id: string
  playerId: string
  playerName: string
  message: string
  timestamp: Date
  type: "message" | "system" | "reaction"
}

interface GameRoomProps {
  roomData: {
    image: string
    hint: string
    roomCode: string
    realTotal?: number // Added optional realTotal from receipt upload
    maskPosition?: { x: number; y: number; width: number; height: number }
  }
  playerName: string
  isHost: boolean
  onLeaveRoom: () => void
}

export default function GameRoom({ roomData, playerName, isHost, onLeaveRoom }: GameRoomProps) {
  const [players, setPlayers] = useState<Player[]>([{ id: "1", name: playerName, guess: null, hasGuessed: false }])
  const [currentGuess, setCurrentGuess] = useState("")
  const [gamePhase, setGamePhase] = useState<"guessing" | "revealed">("guessing")
  const [actualTotal, setActualTotal] = useState<number | null>(roomData.realTotal || null)
  const [timeLeft, setTimeLeft] = useState(180) // 3 minutes in seconds
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      playerId: "system",
      playerName: "Sistema",
      message: `¡Bienvenidos a la sala ${roomData.roomCode}! ¡Que comience la adivinanza!`,
      timestamp: new Date(),
      type: "system",
    },
  ])
  const [currentMessage, setCurrentMessage] = useState("")
  const [showChat, setShowChat] = useState(false)
  const chatScrollRef = useRef<HTMLDivElement>(null)

  const handleShareResults = () => {
    // Placeholder for share results functionality
    console.log("Share results functionality not implemented yet.")
  }

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [chatMessages])

  useEffect(() => {
    const simulatePlayersJoining = () => {
      const mockPlayers = ["María", "Carlos", "Ana", "Luis", "Sofia", "Diego"]

      let playerIndex = 0
      const interval = setInterval(() => {
        if (playerIndex < 3) {
          const newPlayer: Player = {
            id: `mock-${playerIndex + 2}`,
            name: mockPlayers[playerIndex],
            guess: null,
            hasGuessed: false,
          }
          setPlayers((prev) => [...prev, newPlayer])

          setChatMessages((prev) => [
            ...prev,
            {
              id: `join-${playerIndex}`,
              playerId: "system",
              playerName: "Sistema",
              message: `${mockPlayers[playerIndex]} se unió al juego`,
              timestamp: new Date(),
              type: "system",
            },
          ])

          playerIndex++
        } else {
          clearInterval(interval)
        }
      }, 2000)

      return () => clearInterval(interval)
    }

    const cleanup = simulatePlayersJoining()
    return cleanup
  }, [])

  useEffect(() => {
    const simulateGuesses = () => {
      const interval = setInterval(() => {
        setPlayers((prev) =>
          prev.map((player) => {
            if (player.name !== playerName && !player.hasGuessed && Math.random() > 0.7) {
              const randomGuess = Math.floor(Math.random() * 10000) + 500

              setChatMessages((prevMessages) => [
                ...prevMessages,
                {
                  id: `guess-${player.id}-${Date.now()}`,
                  playerId: player.id,
                  playerName: player.name,
                  message: "¡Ya hice mi predicción! 🎯",
                  timestamp: new Date(),
                  type: "message",
                },
              ])

              return { ...player, guess: randomGuess, hasGuessed: true }
            }
            return player
          }),
        )
      }, 3000)

      return () => clearInterval(interval)
    }

    if (gamePhase === "guessing") {
      const cleanup = simulateGuesses()
      return cleanup
    }
  }, [gamePhase, playerName])

  useEffect(() => {
    const simulateChat = () => {
      const randomMessages = [
        "¡Esto está difícil! 🤔",
        "Creo que sé cuánto es... 😏",
        "¿Alguien más ve esa pista? 👀",
        "¡Vamos que se acaba el tiempo! ⏰",
        "Esta cuenta se ve cara 💸",
        "¿Cuántas personas fueron? 🤷‍♀️",
        "¡Buena suerte a todos! 🍀",
        "¿Incluyeron propina? 🤨",
      ]

      const interval = setInterval(() => {
        const otherPlayers = players.filter((p) => p.name !== playerName && p.id !== "system")
        if (otherPlayers.length > 0 && Math.random() > 0.8) {
          const randomPlayer = otherPlayers[Math.floor(Math.random() * otherPlayers.length)]
          const randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)]

          setChatMessages((prev) => [
            ...prev,
            {
              id: `chat-${randomPlayer.id}-${Date.now()}`,
              playerId: randomPlayer.id,
              playerName: randomPlayer.name,
              message: randomMessage,
              timestamp: new Date(),
              type: "message",
            },
          ])
        }
      }, 8000)

      return () => clearInterval(interval)
    }

    if (gamePhase === "guessing" && players.length > 1) {
      const cleanup = simulateChat()
      return cleanup
    }
  }, [gamePhase, players, playerName])

  useEffect(() => {
    if (gamePhase === "guessing" && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gamePhase, timeLeft])

  const handleSubmitGuess = () => {
    const guess = Number.parseFloat(currentGuess)
    if (isNaN(guess) || guess <= 0) return

    setPlayers((prev) =>
      prev.map((player) => (player.name === playerName ? { ...player, guess, hasGuessed: true } : player)),
    )

    setChatMessages((prev) => [
      ...prev,
      {
        id: `my-guess-${Date.now()}`,
        playerId: "1",
        playerName: playerName,
        message: "¡Listo! Ya hice mi predicción 🎯",
        timestamp: new Date(),
        type: "message",
      },
    ])

    setCurrentGuess("")
  }

  const handleRevealTotal = () => {
    const total = roomData.realTotal || Math.floor(Math.random() * 8000) + 1000
    setActualTotal(total)
    setGamePhase("revealed")

    setChatMessages((prev) => [
      ...prev,
      {
        id: `reveal-${Date.now()}`,
        playerId: "system",
        playerName: "Sistema",
        message: `¡Total revelado! El monto era ${formatCurrency(total)} 🎉`,
        timestamp: new Date(),
        type: "system",
      },
    ])
  }

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      playerId: "1",
      playerName: playerName,
      message: currentMessage.trim(),
      timestamp: new Date(),
      type: "message",
    }

    setChatMessages((prev) => [...prev, newMessage])
    setCurrentMessage("")
  }

  const handleQuickReaction = (emoji: string) => {
    const reactionMessage: ChatMessage = {
      id: `reaction-${Date.now()}`,
      playerId: "1",
      playerName: playerName,
      message: emoji,
      timestamp: new Date(),
      type: "reaction",
    }

    setChatMessages((prev) => [...prev, reactionMessage])
  }

  const handlePlayAgain = () => {
    setGamePhase("guessing")
    setActualTotal(roomData.realTotal || null)
    setTimeLeft(180)
    setPlayers((prev) => prev.map((p) => ({ ...p, guess: null, hasGuessed: false })))
    setChatMessages((prev) => [
      ...prev,
      {
        id: `new-round-${Date.now()}`,
        playerId: "system",
        playerName: "Sistema",
        message: "¡Nueva ronda iniciada! ¡Que comience la adivinanza!",
        timestamp: new Date(),
        type: "system",
      },
    ])
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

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

  const currentPlayer = players.find((p) => p.name === playerName)
  const allPlayersGuessed = players.every((p) => p.hasGuessed)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="font-mono text-sm">
            {roomData.roomCode}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            {players.length}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {gamePhase === "guessing" && (
            <div className="flex items-center gap-1 text-sm font-mono">
              <Clock className="w-4 h-4" />
              {formatTime(timeLeft)}
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={() => setShowChat(!showChat)} className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            {chatMessages.filter((m) => m.type !== "system").length}
          </Button>
          <Button variant="ghost" size="sm" onClick={onLeaveRoom}>
            Salir
          </Button>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-4">
        {gamePhase === "revealed" && actualTotal && (
          <WinnerCelebration
            players={players}
            actualTotal={actualTotal}
            roomCode={roomData.roomCode}
            onPlayAgain={handlePlayAgain}
            onShareResults={handleShareResults}
            currentPlayerName={playerName}
          />
        )}

        {gamePhase === "guessing" && (
          <>
            {showChat && (
              <Card className="border-accent/20">
                <CardHeader className="pb-3">
                  <CardTitle className="font-heading text-lg flex items-center justify-between">
                    💬 Chat del Juego
                    <Button variant="ghost" size="sm" onClick={() => setShowChat(false)}>
                      ✕
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ScrollArea className="h-48 w-full rounded border p-3" ref={chatScrollRef}>
                    <div className="space-y-2">
                      {chatMessages.map((msg) => (
                        <div key={msg.id} className="flex gap-2 text-sm">
                          {msg.type === "system" ? (
                            <div className="text-center w-full text-muted-foreground italic text-xs py-1">
                              {msg.message}
                            </div>
                          ) : msg.type === "reaction" ? (
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-xs text-primary">{msg.playerName}:</span>
                              <span className="text-lg">{msg.message}</span>
                            </div>
                          ) : (
                            <div className="flex gap-2 w-full">
                              <Avatar className="w-6 h-6 flex-shrink-0">
                                <AvatarFallback className="text-xs">{getPlayerInitials(msg.playerName)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-xs text-primary">{msg.playerName}</span>
                                  <span className="text-xs text-muted-foreground">
                                    {msg.timestamp.toLocaleTimeString("es-AR", {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </span>
                                </div>
                                <p className="text-sm break-words">{msg.message}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <div className="flex gap-1 justify-center">
                    {["😂", "😮", "🤔", "👏", "🔥", "❤️"].map((emoji) => (
                      <Button
                        key={emoji}
                        variant="ghost"
                        size="sm"
                        className="text-lg p-1 h-8 w-8"
                        onClick={() => handleQuickReaction(emoji)}
                      >
                        {emoji}
                      </Button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      placeholder="Escribe un mensaje..."
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="text-sm"
                    />
                    <Button onClick={handleSendMessage} disabled={!currentMessage.trim()} size="sm" className="px-3">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center gap-2">📸 Ticket a Adivinar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative rounded-lg overflow-hidden">
                  <Image
                    src={roomData.image || "/placeholder.svg"}
                    alt="Receipt to guess"
                    width={400}
                    height={600}
                    className="w-full h-auto max-h-80 object-contain bg-muted"
                  />
                  {roomData.maskPosition && (
                    <div
                      className="absolute bg-black/80 backdrop-blur-sm rounded flex items-center justify-center"
                      style={{
                        left: `${roomData.maskPosition.x}%`,
                        top: `${roomData.maskPosition.y}%`,
                        width: `${roomData.maskPosition.width}%`,
                        height: `${roomData.maskPosition.height}%`,
                      }}
                    >
                      <span className="text-white text-xs font-bold">OCULTO</span>
                    </div>
                  )}
                </div>

                {roomData.hint && (
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-sm font-medium text-muted-foreground mb-1">💡 Pista:</p>
                    <p className="text-sm">{roomData.hint}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {!currentPlayer?.hasGuessed && (
              <Card className="border-primary/20">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <h3 className="font-heading text-lg font-semibold">¿Cuál crees que es el total?</h3>
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          placeholder="0"
                          value={currentGuess}
                          onChange={(e) => setCurrentGuess(e.target.value)}
                          className="pl-8 text-lg font-mono"
                          onKeyPress={(e) => e.key === "Enter" && handleSubmitGuess()}
                        />
                      </div>
                      <Button
                        onClick={handleSubmitGuess}
                        disabled={!currentGuess || Number.parseFloat(currentGuess) <= 0}
                        className="px-6"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-lg flex items-center justify-between">
                  👥 Jugadores ({players.length})
                  {isHost && (
                    <Button
                      onClick={handleRevealTotal}
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2 bg-transparent"
                      disabled={!allPlayersGuessed && timeLeft > 0}
                    >
                      <Eye className="w-4 h-4" />
                      Revelar
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {players.map((player) => (
                  <div key={player.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="text-xs font-semibold">
                          {getPlayerInitials(player.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">
                          {player.name}
                          {player.name === playerName && " (Tú)"}
                          {isHost && player.name === playerName && " (Host)"}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      {player.hasGuessed ? (
                        <div className="font-mono text-sm font-semibold text-primary">✓ Listo</div>
                      ) : (
                        <div className="text-xs text-muted-foreground">Pensando...</div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-accent/10 border-accent/20">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  {allPlayersGuessed
                    ? "¡Todos han adivinado! El host puede revelar el total."
                    : `${players.filter((p) => p.hasGuessed).length} de ${players.length} jugadores han adivinado`}
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}
