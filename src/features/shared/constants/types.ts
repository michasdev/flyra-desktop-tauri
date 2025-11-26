/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IApiResponse {
  data: any & { success: boolean; message: string }
  message?: string
  statusCode: number
  statusMessage: string
}
// types.ts
export type TBroadcastTopic = 'bme280' | 'gps' | 'status' | 'alert'

export type TBME280Data = {
  pressure: number
  temperature: number
  humidity: number
}

export type TStatusData = {
  cpuUsage: number
  ramUsage: number
  diskUsage: number
  wifiSignal: number | null
  cpuTemp: number | null
  uptime: number
}

export type TAlertData = {
  time: Date;
  type: 'Fire' | 'Smoke' | 'Fire+Smoke';
  approved: boolean;
  inReview: boolean;
}

export type TTopicDataMap = {
  bme280: TBME280Data
  status: TStatusData
  gps: any // você pode definir isso depois
  alert: TAlertData
}

export type BroadcastMessage<T = any> = {
  topic: TBroadcastTopic
  data: T
  droneId: string
  createdAt: string
}
