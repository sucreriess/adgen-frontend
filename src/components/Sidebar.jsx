import * as fabric from "fabric"
import { Canvas } from "fabric";

import { Image, Type } from 'lucide-react'

/*
const Sidebar = ({ canvas }) => {
  const addText = () => {
    if (!canvas) return

    const text = new fabric.IText('Double click to edit', {
      left: 100,
      top: 100,
      fontSize: 24,
      fill: '#111827',
    })

    canvas.add(text)
    canvas.setActiveObject(text)
  }

  const uploadImage = (e) => {
    if (!canvas) return

    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      fabric.Image.fromURL(reader.result, (img) => {
        img.scaleToWidth(200)
        canvas.add(img)
        canvas.centerObject(img)
        canvas.setActiveObject(img)
      })
    }
    reader.readAsDataURL(file)
  }

  return (
    <aside className="w-64 border-r border-slate-700 bg-slate-800 p-4">
      <h1 className="mb-6 text-xl font-bold text-blue-400">AdGen AI</h1>

      <div className="space-y-4">
        <button
          onClick={addText}
          className="flex w-full items-center gap-3 rounded bg-slate-700 p-3 hover:bg-slate-600"
        >
          <Type size={20} /> Add Text
        </button>

        <label className="flex w-full cursor-pointer items-center gap-3 rounded bg-slate-700 p-3 hover:bg-slate-600">
          <Image size={20} /> Upload Image
          <input type="file" hidden onChange={uploadImage} />
        </label>
      </div>
    </aside>
  )
}
*/
export default function Sidebar() {
  return (
    <aside className="w-24 bg-blue-700 flex flex-col items-center py-6 space-y-6">
      {["Home", "Create", "Files", "Tools", "Profile"].map(item => (
        <button key={item} className="bg-white p-4 rounded-xl text-sm">
          {item}
        </button>
      ))}
    </aside>
  );
}

