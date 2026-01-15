'use client' // Fundamental para usar hooks como useState

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function AddTaskForm(){
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim()) return

        setLoading(true)
        // En SQL: INSERT INTO tasks (title) VALUES('...')
        const {error} = await supabase
        .from('tasks')
        .insert([{ title: title.trim() }])

        if (!error){
            setTitle('')
            router.refresh() // Avisa a Next.js que los datos cambiaron y debe refrescar la lista
        }

        setLoading(false)

    }


    return(
        <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Escribe una nueva tarea"
                className="flex-1 p-3 rounded-lg border border-slate-300 text-black focus:outline-blue-500"
                disabled={loading} />
            <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
                >
            {loading ? 'Añadiendo....' : 'Añadir'}
            </button>
        </form>
    )

}