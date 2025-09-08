'use client'
import { useRouter } from "next/navigation"
import { useState } from "react"
import axios from 'axios';

function LoginForm() {
    const [ user, setUser] = useState({
        username: '',
        email: '',
    })
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const router = useRouter()

    const handdleChange = (e: any) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const response = await axios.post('/api/user', {
                username: user.username,
                email: user.email
            })

            if (response.data.success) {
                router.push('/panel/ventas')
            } else {
                setError(response.data.message || 'Error de inicio de sesion')
            }
        } catch (error: any) {
            console.error('Error:', error)
            setError(error.response.data.message || 'Error interno del servidor')
        } finally {
            setIsLoading(false)
        }
    }

  return (
    <form onSubmit={handleSubmit} className="w-96 flex flex-col items-center text-sm text-slate-800">
        <h1 className="text-4xl font-bold py-4 text-center">Login</h1>
        
        <div className="max-w-96 w-full px-4">
            <label htmlFor="name" className="font-medium">Nombre de usuario</label>
            <div className="flex items-center mt-2 mb-4 h-10 pl-3 border border-slate-300 rounded-full focus-within:ring-2 focus-within:ring-indigo-400 transition-all overflow-hidden">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.311 16.406a9.64 9.64 0 0 0-4.748-4.158 5.938 5.938 0 1 0-7.125 0 9.64 9.64 0 0 0-4.749 4.158.937.937 0 1 0 1.623.938c1.416-2.447 3.916-3.906 6.688-3.906 2.773 0 5.273 1.46 6.689 3.906a.938.938 0 0 0 1.622-.938M5.938 7.5a4.063 4.063 0 1 1 8.125 0 4.063 4.063 0 0 1-8.125 0" fill="#475569"/>
                </svg>
                <input 
                    type="text" 
                    id='username'
                    name='username'
                    className="h-full px-2 w-full outline-none bg-transparent" 
                    placeholder="Ingrese su nombre de usuario" 
                    onChange={handdleChange}
                    required />
            </div>

            <label htmlFor="email-address" className="font-medium mt-4">Correo electrónico</label>
            <div className="flex items-center mt-2 mb-4 h-10 pl-3 border border-slate-300 rounded-full focus-within:ring-2 focus-within:ring-indigo-400 transition-all overflow-hidden">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5 3.438h-15a.937.937 0 0 0-.937.937V15a1.563 1.563 0 0 0 1.562 1.563h13.75A1.563 1.563 0 0 0 18.438 15V4.375a.94.94 0 0 0-.938-.937m-2.41 1.874L10 9.979 4.91 5.313zM3.438 14.688v-8.18l5.928 5.434a.937.937 0 0 0 1.268 0l5.929-5.435v8.182z" fill="#475569"/>
                </svg>
                <input 
                    type="email"
                    id='email'
                    name='email'
                    className="h-full px-2 w-full outline-none bg-transparent" 
                    placeholder="Ingrese su correo electrónico" 
                    onChange={handdleChange}
                    required />
            </div>
            
            {error && (
                <div className="text-red-500 px-4 rounded mb-4 w-full max-w-96">
                    {error}
                </div>
            )}

            <button 
                type="submit" 
                disabled={isLoading} 
                className="flex items-center justify-center gap-1 mt-5 bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 w-full rounded-full transition">
                {isLoading ? 'Ingresando...' : 'Ingresar'}
            </button>
        </div>
    </form>
  )
}

export default LoginForm