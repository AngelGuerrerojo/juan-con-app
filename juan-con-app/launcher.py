import os
import sys
import requests
import subprocess
import threading
import tkinter as tk
from tkinter import ttk

# ==========================================
# CONFIGURACIÓN DEL PCN (Private Castle Network)
# ==========================================
URL_VERSION_NUBE = "https://raw.githubusercontent.com/AngelGuerrerojo/juan-con-app/main/version.json"

NOMBRE_CLIENTE = "Juan-Con-Client.exe"
VERSION_LOCAL_FILE = "version.txt"

def obtener_version_local():
    if os.path.exists(VERSION_LOCAL_FILE):
        with open(VERSION_LOCAL_FILE, 'r') as f:
            return f.read().strip()
    return "1.0.0"

def guardar_version_local(version):
    with open(VERSION_LOCAL_FILE, 'w') as f:
        f.write(version)

class LauncherInstitucional(tk.Tk):
    def __init__(self):
        super().__init__()
        # Configuración de la ventana
        self.title("Utility")
        self.geometry("420x160")
        self.configure(bg="#d4d0c8") # Color gris clásico de Windows 95
        self.resizable(False, False)
        
        # Centrar la ventana en la pantalla
        self.eval('tk::PlaceWindow . center')

        # Fuentes retro
        fuente_retro = ("MS Sans Serif", 9)
        fuente_titulo = ("MS Sans Serif", 10, "bold")

        # Marco principal con borde levantado (estilo 90s)
        marco = tk.Frame(self, bg="#d4d0c8", relief=tk.RAISED, bd=2)
        marco.pack(fill=tk.BOTH, expand=True, padx=8, pady=8)

        # Falsa barra de título institucional
        tk.Label(
            marco, 
            text="PRIVATE CASTLE NETWORK - SYSTEM UPDATE", 
            font=fuente_titulo, 
            bg="#000080", # Azul oscuro 90s
            fg="white", 
            anchor="w", 
            padx=5
        ).pack(fill=tk.X, pady=(0, 15))

        # Texto de estado
        self.status_var = tk.StringVar()
        self.status_var.set("Inicializando conexión con la red...")
        tk.Label(
            marco, 
            textvariable=self.status_var, 
            font=fuente_retro, 
            bg="#d4d0c8", 
            anchor="w"
        ).pack(fill=tk.X, padx=10)

        # Barra de progreso nativa
        self.progress = ttk.Progressbar(marco, orient="horizontal", mode="determinate")
        self.progress.pack(fill=tk.X, padx=10, pady=10)

        # Iniciamos el proceso en un hilo separado para que la ventana no se congele
        threading.Thread(target=self.verificar_actualizacion, daemon=True).start()

    def actualizar_estado(self, mensaje):
        # Permite cambiar el texto de la interfaz desde el proceso de descarga
        self.status_var.set(mensaje)
        self.update_idletasks()

    def verificar_actualizacion(self):
        version_actual = obtener_version_local()
        self.actualizar_estado(f"Verificando credenciales de red... (Versión: {version_actual})")

        try:
            respuesta = requests.get(URL_VERSION_NUBE, timeout=5)
            datos_nube = respuesta.json()
            
            version_nube = datos_nube.get("version")
            url_descarga = datos_nube.get("url_descarga")

            if version_nube > version_actual:
                self.descargar_e_instalar(url_descarga, version_nube)
            else:
                self.actualizar_estado("Sistema operativo actualizado. Iniciando cliente...")
                self.after(1000, self.abrir_aplicacion)

        except Exception:
            self.actualizar_estado("Servidor no disponible. Iniciando en modo offline...")
            self.after(1500, self.abrir_aplicacion)

    def descargar_e_instalar(self, url, nueva_version):
        try:
            self.actualizar_estado("Descargando nuevo paquete de datos...")
            respuesta = requests.get(url, stream=True)
            respuesta.raise_for_status()
            
            peso_total = respuesta.headers.get('content-length')
            nuevo_exe = "Juan-Con-Temp.exe"
            
            with open(nuevo_exe, 'wb') as archivo:
                if peso_total is None:
                    # Descarga sin barra de progreso si GitHub no manda el peso
                    for bloque in respuesta.iter_content(chunk_size=8192):
                        archivo.write(bloque)
                else:
                    peso_total = int(peso_total)
                    descargado = 0
                    self.progress["maximum"] = peso_total
                    
                    for bloque in respuesta.iter_content(chunk_size=8192):
                        if bloque:
                            archivo.write(bloque)
                            descargado += len(bloque)
                            self.progress["value"] = descargado
                            
                            porcentaje = int((descargado / peso_total) * 100)
                            self.actualizar_estado(f"Descargando paquete de datos... {porcentaje}%")

            self.actualizar_estado("Sobrescribiendo archivos del sistema...")
            
            if os.path.exists(NOMBRE_CLIENTE):
                os.remove(NOMBRE_CLIENTE)
                
            os.rename(nuevo_exe, NOMBRE_CLIENTE)
            guardar_version_local(nueva_version)
            
            self.actualizar_estado("Actualización exitosa. Conectando...")
            self.after(1500, self.abrir_aplicacion)
            
        except Exception:
            self.actualizar_estado("Fallo en la descarga. Iniciando versión de respaldo...")
            self.after(2000, self.abrir_aplicacion)

    def abrir_aplicacion(self):
        if os.path.exists(NOMBRE_CLIENTE):
            subprocess.Popen([NOMBRE_CLIENTE])
        else:
            print("No se encontró el cliente offline.")
        
        # Le decimos a Tkinter que cierre la app principal de forma segura
        self.after(0, self.destroy)

if __name__ == "__main__":
    app = LauncherInstitucional()
    app.mainloop()