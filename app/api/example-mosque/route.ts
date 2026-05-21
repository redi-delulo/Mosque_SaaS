import { getLocalMosqueData } from "@/services/LocalMosqueDataService"

export async function GET() {
  return Response.json(getLocalMosqueData())
}
