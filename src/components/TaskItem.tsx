'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

import { Trash2, Edit2, Check, X, Save } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

interface Task {
  id: number
  title: string
  is_completed: boolean
}

export default function TaskItem({ task }: { task: Task }) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [newTitle, setNewTitle] = useState(task.title)
  const [isLoading, setIsLoading] = useState(false)

  
  const toggleStatus = async () => {
    setIsLoading(true)
    const { error } = await supabase
      .from('tasks')
      .update({ is_completed: !task.is_completed })
      .eq('id', task.id)

    if (!error) {
      
      router.refresh()
    } else {
      toast.error('Error al actualizar')
    }
    setIsLoading(false)
  }

  
  const handleSave = async () => {
    if (!newTitle.trim()) return

    const { error } = await supabase
      .from('tasks')
      .update({ title: newTitle })
      .eq('id', task.id)

    if (!error) {
      setIsEditing(false)
      toast.success('Tarea actualizada correctamente') 
      router.refresh()
    } else {
      toast.error('Error al guardar')
    }
  }


  const deleteTask = async () => {
    
    if (!confirm('¿Estás seguro de borrar esta tarea?')) return;

    const { error } = await supabase.from('tasks').delete().eq('id', task.id)

    if (!error) {
      toast.success('Tarea eliminada')
      router.refresh()
    } else {
      toast.error('Error al borrar')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setIsEditing(false)
      setNewTitle(task.title)
    }
  }

  return (
    <motion.div 
      layout 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className={`group bg-white p-4 rounded-xl shadow-sm border transition-all duration-300 hover:shadow-md flex items-center justify-between gap-4 ${
        task.is_completed ? 'border-green-100 bg-green-50/30' : 'border-slate-200 hover:border-blue-300'
      }`}
    >
      <div className="flex items-center gap-4 flex-1">
       
        <button 
          onClick={toggleStatus}
          disabled={isLoading}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            task.is_completed 
              ? 'bg-green-500 border-green-500 scale-105' 
              : 'border-slate-300 hover:border-blue-400'
          }`}
        >
          {task.is_completed && <Check size={14} className="text-white" strokeWidth={4} />}
        </button>
        
      
        {isEditing ? (
          <input 
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="flex-1 bg-transparent border-b-2 border-blue-500 focus:outline-none text-slate-700 px-1 py-0.5"
          />
        ) : (
          <span 
            onDoubleClick={() => setIsEditing(true)}
            className={`flex-1 font-medium cursor-pointer select-none transition-colors ${
              task.is_completed ? 'text-slate-400 line-through' : 'text-slate-700'
            }`}
          >
            {task.title}
          </span>
        )}
      </div>

    
      <div className="flex items-center gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Guardar">
              <Save size={18} />
            </button>
            <button onClick={() => setIsEditing(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors" title="Cancelar">
              <X size={18} />
            </button>git init
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
              <Edit2 size={18} />
            </button>
            <button onClick={deleteTask} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Borrar">
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}