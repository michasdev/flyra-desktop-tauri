export default function DroneLiveVideoThermal() {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
      <div className="absolute inset-0 flex items-center justify-center bg-muted dark:bg-background text-white">
        <div className="text-center p-4 bg-black/50 dark:bg-muted/50 rounded-lg">
          <span className="block">Câmera Térmica não Instalada</span>
          <span className="block text-sm mt-1">Visualização Indisponível</span>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 rounded bg-black/50 px-2 py-1 text-xs text-white">
        Drone 1 • Jaraguá
      </div>
    </div>
  );
}
