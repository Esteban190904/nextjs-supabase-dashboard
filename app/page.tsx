import { supabase } from "@/lib/supabase";
import AddTaskForm from "@/src/components/AddTaskForm";
import TaskItem from "@/src/components/TaskItem";
import { LayoutDashboard, CheckCircle2, ListTodo, Settings, User } from 'lucide-react'; // Iconos nuevos


// 1. Convertimos el componente en async para poder hacer peticiones a la BD
export default async function Home() {
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });

  const total = tasks?.length || 0;
  const completed = tasks?.filter(t => t.is_completed).length || 0;
  const pending = total - completed;

  return (
    <div className="flex min-h-screen bg-slate-50">
      
      {/* 1. SIDEBAR (Barra Lateral) - Le da el aspecto de "App Profesional" */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <LayoutDashboard /> TaskOS
          </h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-medium cursor-pointer">
            <ListTodo size={20} /> Mis Tareas
          </div>
          <div className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium cursor-pointer transition-colors">
            <CheckCircle2 size={20} /> Completadas
          </div>
          <div className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium cursor-pointer transition-colors">
            <Settings size={20} /> Configuración
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <User size={16} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">Esteban W.</p>
              <p className="text-xs text-slate-400">Ingeniero Jr.</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. CONTENIDO PRINCIPAL (Main) */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          
          {/* Header Superior */}
          <header className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Hola, Esteban </h1>
              <p className="text-slate-500 mt-1">Aquí tienes tu agenda de hoy.</p>
            </div>
            
            {/* Tarjetas de Estadísticas Rápidas */}
            <div className="flex gap-4">
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-center min-w-[100px]">
                <p className="text-xs text-slate-400 uppercase font-bold">Pendientes</p>
                <p className="text-2xl font-bold text-slate-800">{pending}</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-center min-w-[100px]">
                <p className="text-xs text-slate-400 uppercase font-bold">Hechas</p>
                <p className="text-2xl font-bold text-green-600">{completed}</p>
              </div>
            </div>
          </header>

          {/* Formulario Integrado mejor visualmente */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
            <AddTaskForm />
          </div>

          {/* Lista de Tareas con Título de Sección */}
          <div>
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-blue-500 rounded-full inline-block"></span>
              Lista de Actividades
            </h3>
            
            <div className="space-y-3">
              {tasks?.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}

              {total === 0 && (
                <div className="text-center py-20 bg-slate-100 rounded-xl border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">No hay tareas pendientes</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}