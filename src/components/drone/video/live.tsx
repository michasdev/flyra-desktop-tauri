import videoPreview from '@/assets/images/preview-video.mp4'

export default function DroneLiveVideo({ show = true }: { show?: boolean }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
      {show ? (
        <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop>
          <source src={videoPreview} type="video/mp4" />
          Seu dispositivo não suporta a exibição de vídeo.
        </video>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-muted-foreground">Câmera principal indisponivel no momento</div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 rounded bg-black/50 px-2 py-1 text-xs text-white">
        DroneX • LIVE
      </div>
      <div className="absolute right-4 top-4 rounded bg-red-500/80 px-2 py-1 text-xs font-medium text-white">
        REC
      </div>
    </div>
  )
}
