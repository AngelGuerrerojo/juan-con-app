import webview
import sqlite3
import os
import json
import sys
import re
from datetime import datetime, timezone

# --- AÑADE ESTA FUNCIÓN AQUÍ, ANTES DE USARLA ---
def resource_path(relative_path):
    """ Obtiene la ruta absoluta al recurso, funciona para dev y para PyInstaller """
    try:
        # PyInstaller crea una carpeta temporal y almacena la ruta en _MEIPASS
        base_path = sys._MEIPASS
    except Exception:
        base_path = os.path.abspath(".")
    return os.path.join(base_path, relative_path)

class CainApi:
    EXPORT_FORMAT = 'JUAN-CON_CHARACTER_EXPORT'

    def __init__(self):
        self.db_path = os.path.join(
            os.getenv('LOCALAPPDATA') or os.path.expanduser('~'),
            'Juan-Con-App',
            'cain_database.db'
        )
        os.makedirs(os.path.dirname(self.db_path), exist_ok=True)
        self._crear_tablas()

    def _nombre_archivo_seguro(self, nombre):
        nombre = re.sub(r'[<>:"/\\|?*]+', '_', nombre or 'personaje')
        nombre = re.sub(r'\s+', '_', nombre).strip('._ ')
        return (nombre or 'personaje')[:80]

    def _seleccionar_archivo_guardar(self, nombre_sugerido):
        from tkinter import Tk, filedialog

        root = Tk()
        root.withdraw()
        root.attributes('-topmost', True)
        ruta = filedialog.asksaveasfilename(
            title='Exportar personaje',
            initialfile=nombre_sugerido,
            defaultextension='.json',
            filetypes=[
                ('Personaje JUAN-CON', '*.json'),
                ('Todos los archivos', '*.*')
            ]
        )
        root.destroy()
        return ruta

    def _seleccionar_archivo_abrir(self):
        from tkinter import Tk, filedialog

        root = Tk()
        root.withdraw()
        root.attributes('-topmost', True)
        ruta = filedialog.askopenfilename(
            title='Importar personaje',
            filetypes=[
                ('Personaje JUAN-CON', '*.json'),
                ('Todos los archivos', '*.*')
            ]
        )
        root.destroy()
        return ruta

    def _extraer_personaje_importado(self, payload):
        if isinstance(payload, dict) and payload.get('formato') == self.EXPORT_FORMAT:
            datos = payload.get('personaje')
        elif isinstance(payload, dict) and isinstance(payload.get('personaje'), dict):
            datos = payload.get('personaje')
        else:
            datos = payload

        if not isinstance(datos, dict):
            raise ValueError('El archivo no contiene un personaje valido.')

        datos = json.loads(json.dumps(datos))
        datos.pop('id', None)

        if not isinstance(datos.get('basic'), dict):
            raise ValueError('El personaje importado no tiene datos basicos.')

        datos['basic']['nombre'] = datos['basic'].get('nombre') or 'Agente Importado'
        datos['basic']['faccion'] = datos['basic'].get('faccion') or 'CASTLE'
        datos['equipo'] = datos.get('equipo') or { 'scrip': 0, 'kitPoints': 0, 'inventario': '' }
        return datos

    def _crear_tablas(self):
        os.makedirs(os.path.dirname(self.db_path), exist_ok=True)
        conexion = sqlite3.connect(self.db_path)
        cursor = conexion.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS personajes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre TEXT,
                faccion TEXT,
                datos_json TEXT
            )
        ''')
        conexion.commit()
        conexion.close()

    def obtener_personajes(self):
        try:
            conexion = sqlite3.connect(self.db_path)
            cursor = conexion.cursor()
            cursor.execute('SELECT id, nombre, faccion, datos_json FROM personajes')
            filas = cursor.fetchall()
            conexion.close()
            lista = []
            for f in filas:
                foto = ''
                try:
                    if f[3]:
                        datos = json.loads(f[3])
                        foto = (datos.get('basic') or {}).get('foto', '')
                except Exception:
                    foto = ''
                lista.append({"id": f[0], "nombre": f[1], "faccion": f[2], "foto": foto})
            return {"status": "success", "data": lista}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    def cargar_personaje(self, id_personaje):
        try:
            conexion = sqlite3.connect(self.db_path)
            cursor = conexion.cursor()
            cursor.execute('SELECT datos_json FROM personajes WHERE id = ?', (id_personaje,))
            fila = cursor.fetchone()
            conexion.close()
            
            if fila:
                return {"status": "success", "data": json.loads(fila[0])}
            return {"status": "error", "mensaje": "Personaje no encontrado"}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    def guardar_personaje(self, datos):
        try:
            conexion = sqlite3.connect(self.db_path)
            cursor = conexion.cursor()
            
            id_personaje = datos.get('id', None)
            nombre = datos['basic']['nombre']
            faccion = datos['basic']['faccion']

            if id_personaje:
                # Actualizamos
                datos['id'] = id_personaje
                datos_completos = json.dumps(datos, ensure_ascii=False)
                cursor.execute('''
                    UPDATE personajes 
                    SET nombre = ?, faccion = ?, datos_json = ?
                    WHERE id = ?
                ''', (nombre, faccion, datos_completos, id_personaje))
                mensaje = f"Personaje '{nombre}' actualizado correctamente."

            else:
                # Creamos nuevo
                cursor.execute('''
                    INSERT INTO personajes (nombre, faccion, datos_json)
                    VALUES (?, ?, ?)
                ''', (nombre, faccion, ''))
                id_personaje = cursor.lastrowid
                datos['id'] = id_personaje
                datos_completos = json.dumps(datos, ensure_ascii=False)
                cursor.execute(
                    'UPDATE personajes SET datos_json = ? WHERE id = ?',
                    (datos_completos, id_personaje)
                )
                mensaje = f"Personaje '{nombre}' creado en SQLite."
            
            conexion.commit()
            conexion.close()
            
            return {"status": "success", "mensaje": mensaje, "id": id_personaje}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    def exportar_personaje(self, datos):
        try:
            if not isinstance(datos, dict) or not isinstance(datos.get('basic'), dict):
                return {"status": "error", "mensaje": "No hay un personaje valido para exportar."}

            nombre = datos['basic'].get('nombre') or 'personaje'
            nombre_archivo = f"{self._nombre_archivo_seguro(nombre)}.json"
            ruta = self._seleccionar_archivo_guardar(nombre_archivo)
            if not ruta:
                return {"status": "cancelled", "mensaje": "Exportacion cancelada."}

            paquete = {
                "formato": self.EXPORT_FORMAT,
                "version": 1,
                "exportadoEn": datetime.now(timezone.utc).isoformat(),
                "personaje": datos
            }

            with open(ruta, 'w', encoding='utf-8') as archivo:
                json.dump(paquete, archivo, ensure_ascii=False, indent=2)

            return {
                "status": "success",
                "mensaje": f"Personaje '{nombre}' exportado correctamente.",
                "ruta": ruta
            }
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    def importar_personaje(self):
        try:
            ruta = self._seleccionar_archivo_abrir()
            if not ruta:
                return {"status": "cancelled", "mensaje": "Importacion cancelada."}

            with open(ruta, 'r', encoding='utf-8') as archivo:
                payload = json.load(archivo)

            datos = self._extraer_personaje_importado(payload)
            respuesta = self.guardar_personaje(datos)

            if respuesta.get('status') != 'success':
                return respuesta

            datos['id'] = respuesta['id']
            return {
                "status": "success",
                "mensaje": f"Personaje '{datos['basic']['nombre']}' importado correctamente.",
                "id": respuesta['id'],
                "data": datos,
                "ruta": ruta
            }
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}
    
    def eliminar_personaje(self, id_personaje):
        try:
            conexion = sqlite3.connect(self.db_path)
            cursor = conexion.cursor()
            cursor.execute('DELETE FROM personajes WHERE id = ?', (id_personaje,))
            conexion.commit()
            conexion.close()
            return {"status": "success", "mensaje": "Expediente purgado del sistema."}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}   

# ESTA ES LA PARTE QUE FALTABA PARA ABRIR LA VENTANA
if __name__ == '__main__':
    api = CainApi()
    
    # --- TRUCO PARA EL .EXE ---
    if hasattr(sys, '_MEIPASS'):
        base_path = sys._MEIPASS
    else:
        base_path = os.getcwd()
        
    html_path = os.path.join(base_path, 'dist', 'index.html')
    icon_path = resource_path('Juan-Con_icon.ico')
    
    webview.create_window(
        'JUAN-CON (PRIVATE CASTLE NETWORK)',
        url=html_path,
        js_api=api,
        width=1280,
        height=800,
        min_size=(900, 600)
    )
    
    # IMPORTANTE: debug=False quita las DevTools
    webview.start(debug=False, icon=icon_path)
