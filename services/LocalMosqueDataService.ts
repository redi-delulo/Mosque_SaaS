import SOURCE_MOSQUE_DATA from "@/app/api/example-mosque/example-mosque-api-response.json"
import { unflattenObject } from "@/lib/unflattenObject"
import { MosqueData } from "@/types/MosqueDataType"

type MosqueDataWithRawConfig = Omit<MosqueData, "config"> & {
  config?: Record<string, unknown>
}

export function getLocalMosqueData(): MosqueData {
  const mosqueData = JSON.parse(
    JSON.stringify(SOURCE_MOSQUE_DATA),
  ) as MosqueDataWithRawConfig

  if (mosqueData.config) {
    mosqueData.config = unflattenObject(mosqueData.config)
  }

  return mosqueData as MosqueData
}
