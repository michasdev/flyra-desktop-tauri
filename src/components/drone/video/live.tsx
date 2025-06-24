import { useVideoStream } from '@/hooks/drone/useVideoStream';

export default function DroneLiveVideo({ show = true }: { show?: boolean }) {
  const { imgRef, isOnline, handleError } = useVideoStream(
    'http://localhost:6969/video_stream'
  );

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
      {show && (
        <img
          ref={imgRef}
          src="http://localhost:6969/video_stream"
          className={`absolute inset-0 h-full w-full object-cover ${
            !isOnline ? 'opacity-0' : 'opacity-100'
          }`}
          onError={handleError}
          alt="Drone live stream"
        />
      )}

      {show && !isOnline && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white">
          <div className="text-center p-4 bg-black/50 rounded-lg">
            <span className="block">Conexão com a câmera perdida</span>
            <span className="block text-sm mt-1">Reconectando...</span>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 rounded bg-black/50 px-2 py-1 text-xs text-white">
        Drone 1 • Jaraguá
      </div>
      
      {isOnline && show && (
        <div className="absolute right-4 top-4 rounded bg-red-500/80 px-2 py-1 text-xs font-medium text-white">
          LIVE
        </div>
      )}
    </div>
  );
}