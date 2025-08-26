"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { Upload, Eye, EyeOff, Share2, ArrowLeft, Instagram, MessageCircle } from "lucide-react"

interface ReceiptUploadProps {
  onBack: () => void
  onCreateRoom: (roomData: { image: string; hint: string; roomCode: string; realTotal: number }) => void
}

export default function ReceiptUpload({ onBack, onCreateRoom }: ReceiptUploadProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [maskPosition, setMaskPosition] = useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [hint, setHint] = useState("")
  const [realTotal, setRealTotal] = useState("")
  const [isSelecting, setIsSelecting] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null)
  const [roomCode, setRoomCode] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        setMaskPosition(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isSelecting || !imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    setDragStart({ x, y })
    setIsDragging(true)
    setMaskPosition(null)
  }

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStart || !imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    const currentX = ((event.clientX - rect.left) / rect.width) * 100
    const currentY = ((event.clientY - rect.top) / rect.height) * 100

    const x = Math.min(dragStart.x, currentX)
    const y = Math.min(dragStart.y, currentY)
    const width = Math.abs(currentX - dragStart.x)
    const height = Math.abs(currentY - dragStart.y)

    setMaskPosition({ x, y, width, height })
  }

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false)
      setDragStart(null)
      setIsSelecting(false)
    }
  }

  const generateRoomCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    setRoomCode(code)
    return code
  }

  const handleCreateRoom = () => {
    if (!uploadedImage || !realTotal) return

    const code = generateRoomCode()
    onCreateRoom({
      image: uploadedImage,
      hint,
      roomCode: code,
      realTotal: Number.parseFloat(realTotal),
    })
  }

  const shareToInstagram = () => {
    const text = `🎮 ¡Únete a mi partida de QueRompimo! Código: ${roomCode}\n¿Puedes adivinar el total del ticket? 🧾💰`
    const url = `https://www.instagram.com/`
    window.open(url, "_blank")
    navigator.clipboard.writeText(text)
  }

  const shareToTikTok = () => {
    const text = `🎮 ¡Únete a mi partida de QueRompimo! Código: ${roomCode}\n¿Puedes adivinar el total del ticket? 🧾💰`
    navigator.clipboard.writeText(text)
    window.open("https://www.tiktok.com/", "_blank")
  }

  const shareToDiscord = () => {
    const text = `🎮 ¡Únete a mi partida de QueRompimo! Código: ${roomCode}\n¿Puedes adivinar el total del ticket? 🧾💰`
    navigator.clipboard.writeText(text)
    window.open("https://discord.com/", "_blank")
  }

  const shareToWhatsApp = () => {
    const text = `🎮 ¡Únete a mi partida de QueRompimo! Código: ${roomCode}\n¿Puedes adivinar el total del ticket? 🧾💰`
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(url, "_blank")
  }

  const copyRoomCode = () => {
    if (roomCode) {
      const text = `🎮 ¡Únete a mi partida de QueRompimo! Código: ${roomCode}\n¿Puedes adivinar el total del ticket? 🧾💰`
      navigator.clipboard.writeText(text)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Button>
        <h1 className="font-heading text-xl font-bold">Crear Partida</h1>
        <div className="w-20" />
      </header>

      <main className="flex-1 px-4 pb-8 space-y-6">
        {/* Step 1: Upload Receipt */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading text-lg flex items-center gap-2">📸 Paso 1: Sube tu ticket</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!uploadedImage ? (
              <div
                className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">Toca para subir tu ticket</p>
                <p className="text-sm text-muted-foreground">JPG, PNG o PDF hasta 10MB</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  ref={imageRef}
                  className={`relative rounded-lg overflow-hidden ${isSelecting ? "cursor-crosshair" : "cursor-default"}`}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                >
                  <Image
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded receipt"
                    width={400}
                    height={600}
                    className="w-full h-auto max-h-96 object-contain bg-muted"
                  />
                  {maskPosition && (
                    <div
                      className="absolute bg-black/80 backdrop-blur-sm rounded flex items-center justify-center border-2 border-primary/50"
                      style={{
                        left: `${maskPosition.x}%`,
                        top: `${maskPosition.y}%`,
                        width: `${maskPosition.width}%`,
                        height: `${maskPosition.height}%`,
                      }}
                    >
                      <span className="text-white text-xs font-bold">OCULTO</span>
                    </div>
                  )}
                </div>
                <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                  Cambiar imagen
                </Button>
              </div>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </CardContent>
        </Card>

        {/* Step 2: Hide Amount */}
        {uploadedImage && (
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">🎭 Paso 2: Oculta el monto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Activa el modo selección y arrastra para crear un rectángulo que oculte el total
              </p>
              <div className="flex gap-2">
                <Button
                  variant={isSelecting ? "default" : "outline"}
                  onClick={() => setIsSelecting(!isSelecting)}
                  className="flex items-center gap-2"
                >
                  {isSelecting ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {isSelecting ? "Seleccionando..." : "Ocultar monto"}
                </Button>
                {maskPosition && (
                  <Button variant="ghost" onClick={() => setMaskPosition(null)} className="text-destructive">
                    Quitar máscara
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Real Total Input */}
        {uploadedImage && (
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                💰 Paso 3: Total real del ticket
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="realTotal">Ingresa el monto real del ticket</Label>
                <Input
                  id="realTotal"
                  type="number"
                  step="0.01"
                  placeholder="Ej: 45.50"
                  value={realTotal}
                  onChange={(e) => setRealTotal(e.target.value)}
                  className="text-lg font-mono"
                />
                <p className="text-xs text-muted-foreground">
                  Este será el valor objetivo que los jugadores deben adivinar
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Add Hint */}
        {uploadedImage && realTotal && (
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                💡 Paso 4: Pista (opcional)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hint">Dale una pista a tus amigos</Label>
                <Textarea
                  id="hint"
                  placeholder="Ej: Fuimos 4 personas, pedimos entrada y postre 🍰"
                  value={hint}
                  onChange={(e) => setHint(e.target.value)}
                  className="resize-none"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Create Room */}
        {uploadedImage && realTotal && (
          <Card className="border-primary/20">
            <CardContent className="p-6">
              {!roomCode ? (
                <Button
                  onClick={handleCreateRoom}
                  className="w-full h-14 text-lg font-heading font-semibold bg-primary hover:bg-primary/90"
                  disabled={!maskPosition || !realTotal}
                >
                  🚀 ¡Crear Sala de Juego!
                </Button>
              ) : (
                <div className="space-y-4 text-center">
                  <div className="space-y-2">
                    <h3 className="font-heading text-lg font-bold text-primary">¡Sala Creada!</h3>
                    <p className="text-sm text-muted-foreground">Comparte este código con tus amigos:</p>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <div className="text-3xl font-mono font-bold tracking-wider text-primary mb-2">{roomCode}</div>
                    <Button variant="outline" onClick={copyRoomCode} className="flex items-center gap-2 bg-transparent">
                      <Share2 className="w-4 h-4" />
                      Copiar código
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">¡Comparte en tus redes! 🔥</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        onClick={shareToInstagram}
                        className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 hover:from-purple-600 hover:to-pink-600"
                      >
                        <Instagram className="w-4 h-4" />
                        Instagram
                      </Button>
                      <Button
                        variant="outline"
                        onClick={shareToTikTok}
                        className="flex items-center gap-2 bg-black text-white border-0 hover:bg-gray-800"
                      >
                        🎵 TikTok
                      </Button>
                      <Button
                        variant="outline"
                        onClick={shareToDiscord}
                        className="flex items-center gap-2 bg-indigo-600 text-white border-0 hover:bg-indigo-700"
                      >
                        💬 Discord
                      </Button>
                      <Button
                        variant="outline"
                        onClick={shareToWhatsApp}
                        className="flex items-center gap-2 bg-green-500 text-white border-0 hover:bg-green-600"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </Button>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Los jugadores pueden unirse usando este código en la pantalla principal
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
