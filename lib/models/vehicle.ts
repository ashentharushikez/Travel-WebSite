import type { ObjectId } from "mongodb"

export interface Vehicle {
  _id?: string | ObjectId
  name: string
  type: "private-car" | "airport-transfer" | "train"
  price: number
  image: string
  imagePublicId?: string
  description: string
  features: string[]
  capacity: string
  isTransfer?: boolean
  category: string
  status: "active" | "inactive"
  createdAt: Date | string
  updatedAt: Date | string
}

export interface VehicleFormData {
  name: string
  type: "private-car" | "airport-transfer" | "train"
  price: string
  image: string
  description: string
  features: string
  capacity: string
  category: string
  status: "active" | "inactive"
}
