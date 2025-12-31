import { useEffect, useRef } from 'react'
import * as fabric from 'fabric'

/*
const CanvasEditor = ({ onCanvasReady }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 600,
      height: 600,
      backgroundColor: '#ffffff',
    })

    onCanvasReady(canvas)

    return () => canvas.dispose()
  }, [onCanvasReady])

  return (
    <div className="rounded-lg border-4 border-slate-700 shadow-2xl">
      <canvas ref={canvasRef} />
    </div>
  )
}
*/
export default function CanvasEditor() {
  return (
    <div className="mx-auto w-[400px] h-[400px] bg-gray-700 border-4 border-black rounded-lg relative">
      <div className="absolute inset-6 bg-gray-300" />
    </div>
  );
}

