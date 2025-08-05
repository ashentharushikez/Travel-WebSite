"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Upload, X, Loader2, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"

interface ImageUploadProps {
  value: string
  onChange: (url: string, publicId?: string) => void
  onRemove: () => void
  disabled?: boolean
}

export default function ImageUpload({ value, onChange, onRemove, disabled }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [urlInput, setUrlInput] = useState("")

  const handleFileUpload = useCallback(
    async (file: File) => {
      if (!file) return

      setIsUploading(true)
      try {
        const formData = new FormData()
        formData.append("file", file)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) throw new Error("Upload failed")

        const data = await response.json()
        if (data.success) {
          onChange(data.url, data.publicId)
        } else {
          throw new Error(data.error || "Upload failed")
        }
      } catch (error) {
        console.error("Upload error:", error)
        alert("Failed to upload image. Please try again.")
      } finally {
        setIsUploading(false)
      }
    },
    [onChange],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      if (disabled) return

      const files = Array.from(e.dataTransfer.files)
      const imageFile = files.find((file) => file.type.startsWith("image/"))

      if (imageFile) {
        handleFileUpload(imageFile)
      }
    },
    [handleFileUpload, disabled],
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        handleFileUpload(file)
      }
    },
    [handleFileUpload],
  )

  const handleUrlSubmit = useCallback(() => {
    if (urlInput.trim()) {
      onChange(urlInput.trim())
      setUrlInput("")
    }
  }, [urlInput, onChange])

  if (value) {
    return (
      <div className="relative">
        <div className="relative w-full h-48 rounded-lg overflow-hidden border">
          <Image src={value || "/placeholder.svg"} alt="Uploaded image" fill className="object-cover" />
          {!disabled && (
            <Button type="button" onClick={onRemove} size="sm" variant="destructive" className="absolute top-2 right-2">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* File Upload */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          disabled ? "border-gray-200 bg-gray-50" : "border-gray-300 hover:border-gray-400"
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {isUploading ? (
          <div className="flex flex-col items-center">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Uploading...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <Upload className="w-8 h-8 text-gray-400 mb-2" />
            <p className="text-sm text-gray-600 mb-2">Drag and drop an image here, or click to select</p>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              disabled={disabled || isUploading}
              className="hidden"
              id="file-upload"
            />
            <Button type="button" variant="outline" size="sm" disabled={disabled || isUploading} asChild>
              <label htmlFor="file-upload" className="cursor-pointer">
                <ImageIcon className="w-4 h-4 mr-2" />
                Select Image
              </label>
            </Button>
          </div>
        )}
      </div>

      {/* URL Input */}
      <div className="space-y-2">
        <Label htmlFor="image-url">Or enter image URL</Label>
        <div className="flex gap-2">
          <Input
            id="image-url"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            disabled={disabled || isUploading}
          />
          <Button
            type="button"
            onClick={handleUrlSubmit}
            disabled={!urlInput.trim() || disabled || isUploading}
            variant="outline"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
