import os
import sys
import sqlite3
import json
import webview
import zipfile
import shutil
import re
from datetime import datetime, timezone
from pathlib import Path

# --- RUTAS DEL SISTEMA ---
APPDATA_DIR = os.path.join(os.environ.get('LOCALAPPDATA', ''), 'JuanConApp')
DB_PATH = os.path.join(APPDATA_DIR, 'cain_database.sqlite')

# NUEVA RUTA: Aquí se extraerán los parches modulares
PATCH_DIR = os.path.join(APPDATA_DIR, 'frontend_patch')

# NUEVA RUTA: Aquí se guardará la memoria del navegador (localStorage, cookies, etc.)
WEB_DATA_DIR = os.path.join(APPDATA_DIR, 'web_cache')

os.makedirs(APPDATA_DIR, exist_ok=True)
os.makedirs(WEB_DATA_DIR, exist_ok=True)

def obtener_ruta_frontend():
    # 1. Primero, verifica si hay un parche instalado en AppData
    ruta_parche = os.path.join(PATCH_DIR, 'index.html')
    if os.path.exists(ruta_parche):
        print("[CASTLE OS] Iniciando versión parcheada desde memoria local...")
        return ruta_parche
    
    # 2. Si no hay parche, busca la interfaz compilada por defecto (PyInstaller)
    if hasattr(sys, '_MEIPASS'):
        print("[CASTLE OS] Iniciando versión de fábrica...")
        return os.path.join(sys._MEIPASS, 'dist', 'index.html')
    
    # 3. Modo desarrollo (cuando lo corres en tu PC sin compilar)
    print("[CASTLE OS] Iniciando entorno de desarrollo...")
    return os.path.join(os.path.abspath('.'), 'dist', 'index.html')

def resource_path(relative_path):
    """ Obtiene la ruta absoluta al recurso, funciona para dev y para PyInstaller """
    try:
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

    # --- NUEVAS FUNCIONES DE CONTROL DE VENTANA (ESTÉTICA CAIN) ---
    def alternar_pantalla_completa(self):
        """Alterna entre modo ventana y pantalla completa ocupando todo el monitor."""
        try:
            ventana = webview.windows[0]
            ventana.toggle_fullscreen()
            return {"status": "success"}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    def cerrar_aplicacion(self):
        """Cierra el programa de forma segura desde el frontend."""
        try:
            ventana = webview.windows[0]
            ventana.destroy()
            return {"status": "success"}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    # --- FUNCIONES DE ACTUALIZACIÓN MODULAR ---
    def instalar_parche(self):
        tipos_archivo = ('Parches del Sistema CAIN (*.cain)', 'Archivos ZIP (*.zip)', 'Todos los archivos (*.*)')
        
        ventana = webview.windows[0] 
        archivos_seleccionados = ventana.create_file_dialog(
            webview.OPEN_DIALOG, 
            allow_multiple=False, 
            file_types=tipos_archivo
        )
        
        if not archivos_seleccionados:
            return {'status': 'cancelled'}
            
        archivo_parche = archivos_seleccionados[0]
        
        try:
            if os.path.exists(PATCH_DIR):
                shutil.rmtree(PATCH_DIR)
            os.makedirs(PATCH_DIR, exist_ok=True)
            
            with zipfile.ZipFile(archivo_parche, 'r') as zip_ref:
                zip_ref.extractall(PATCH_DIR)
                
            return {
                'status': 'success', 
                'mensaje': 'Paquete de datos instalado correctamente. El sistema se reiniciará.'
            }
        except Exception as e:
            return {'status': 'error', 'mensaje': f'Fallo crítico en la extracción: {str(e)}'}

    def reiniciar_sistema(self):
        nueva_ruta = obtener_ruta_frontend()
        webview.windows[0].load_url(f'file://{nueva_ruta}')

    # --- FUNCIONES DE BASE DE DATOS EXISTENTES ---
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
            title='Exportar expediente',
            initialfile=nombre_sugerido,
            defaultextension='.json',
            filetypes=[('Expediente JUAN-CON', '*.json'), ('Todos los archivos', '*.*')]
        )
        root.destroy()
        return ruta

    def _seleccionar_archivo_abrir(self):
        from tkinter import Tk, filedialog
        root = Tk()
        root.withdraw()
        root.attributes('-topmost', True)
        ruta = filedialog.askopenfilename(
            title='Importar expediente',
            filetypes=[('Expediente JUAN-CON', '*.json'), ('Todos los archivos', '*.*')]
        )
        root.destroy()
        return ruta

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
            return {"status": "error", "mensaje": "Expediente no encontrado"}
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
                datos['id'] = id_personaje
                datos_completos = json.dumps(datos, ensure_ascii=False)
                cursor.execute('''
                    UPDATE personajes 
                    SET nombre = ?, faccion = ?, datos_json = ?
                    WHERE id = ?
                ''', (nombre, faccion, datos_completos, id_personaje))
                mensaje = f"Expediente '{nombre}' actualizado correctamente."
            else:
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
                mensaje = f"Expediente '{nombre}' vulnerado y guardado en la red."
            
            conexion.commit()
            conexion.close()
            return {"status": "success", "mensaje": mensaje, "id": id_personaje}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    def _extraer_personaje_importado(self, payload):
        if isinstance(payload, dict) and payload.get('type') == 'character' and 'system' in payload:
            sys_data = payload.get('system', {})
            skills = sys_data.get('skills', {})
            items = payload.get('items', [])
            
            habilidades_blasfemia = []
            for item in items:
                if item.get('type') == 'blasphemyPower':
                    nombre = item.get('name', 'Poder')
                    desc = item.get('system', {}).get('powerDescription', '')
                    habilidades_blasfemia.append(f"{nombre}: {desc}")

            biografia_cruda = sys_data.get('biography', '')
            biografia_limpia = biografia_cruda.replace('<p>', '').replace('</p>', '\n').replace('<strong>', '').replace('</strong>', '').replace('<ul>', '').replace('</ul>', '').replace('<li>', '- ').replace('</li>', '')

            datos = {
                "basic": {
                    "nombre": payload.get('name') or 'Sujeto Desconocido',
                    "faccion": 'CASTLE',
                    "categoria": str(sys_data.get('CATLEVEL', {}).get('value', 1)), 
                    "descripcion": biografia_limpia.strip(),
                    "foto": payload.get('img', ''),
                    "edad": sys_data.get('age', ''),
                    "sexo": sys_data.get('sex', ''),
                    "altura": sys_data.get('height', ''),
                    "peso": sys_data.get('weight', ''),
                    "cabello": sys_data.get('hair', ''),
                    "ojos": sys_data.get('eyes', '')
                },
                "atributos": {
                    "force": skills.get('force', {}).get('value', 0),
                    "conditioning": skills.get('conditioning', {}).get('value', 0),
                    "coordination": skills.get('coordination', {}).get('value', 0),
                    "covert": skills.get('covert', {}).get('value', 0),
                    "interfacing": skills.get('interfacing', {}).get('value', 0),
                    "investigation": skills.get('investigation', {}).get('value', 0),
                    "surveillance": skills.get('surveillance', {}).get('value', 0),
                    "negotiation": skills.get('negotiation', {}).get('value', 0),
                    "authority": skills.get('authority', {}).get('value', 0),
                    "connection": skills.get('connection', {}).get('value', 0)
                },
                "blasfemias": {
                    "blasfemia1": sys_data.get('blasphemy', ''),
                    "blasfemia2": "",
                    "habilidades": habilidades_blasfemia
                },
                "agenda": {
                    "seleccionada": sys_data.get('agenda', ''),
                    "habilidades": []
                },
                "equipo": {
                    "kitPoints": sys_data.get('kitPoints', {}).get('value', 5),
                    "scrip": sys_data.get('scrip', 0),
                    "psycheBursts": sys_data.get('psycheBurst', {}).get('value', 3),
                    "inventario": ""
                },
                "sinSystem": {
                    "puntosSin": [str(i) for i in range(sys_data.get('sinOverflow', {}).get('value', 0))],
                    "marcas": []
                }
            }
            return datos

        if isinstance(payload, dict) and payload.get('formato') == self.EXPORT_FORMAT:
            datos = payload.get('personaje')
        elif isinstance(payload, dict) and isinstance(payload.get('personaje'), dict):
            datos = payload.get('personaje')
        else:
            datos = payload

        if not isinstance(datos, dict):
            raise ValueError('El archivo no contiene un expediente válido.')

        datos = json.loads(json.dumps(datos))
        datos.pop('id', None)

        if not isinstance(datos.get('basic'), dict):
            raise ValueError('El expediente importado está corrupto.')

        datos['basic']['nombre'] = datos['basic'].get('nombre') or 'Sujeto Desconocido'
        datos['basic']['faccion'] = datos['basic'].get('faccion') or 'CASTLE'
        datos['equipo'] = datos.get('equipo') or { 'scrip': 0, 'kitPoints': 0, 'inventario': '' }
        return datos

    def exportar_personaje(self, datos):
        try:
            if not isinstance(datos, dict) or not isinstance(datos.get('basic'), dict):
                return {"status": "error", "mensaje": "No hay un expediente válido para desencriptar."}

            nombre = datos['basic'].get('nombre') or 'expediente'
            nombre_archivo = f"{self._nombre_archivo_seguro(nombre)}.json"
            ruta = self._seleccionar_archivo_guardar(nombre_archivo)
            if not ruta:
                return {"status": "cancelled", "mensaje": "Extracción cancelada."}

            atributos = datos.get('atributos', {})
            equipo = datos.get('equipo', {})
            basic = datos.get('basic', {})
            blasfemias = datos.get('blasfemias', {})
            agenda = datos.get('agenda', {})
            sin_sys = datos.get('sinSystem', {})

            items_foundry = []
            for hab in blasfemias.get('habilidades', []):
                partes = hab.split(':', 1)
                nombre_hab = partes[0].strip() if len(partes) > 0 else "Habilidad"
                desc_hab = partes[1].strip() if len(partes) > 1 else hab
                
                items_foundry.append({
                    "name": nombre_hab,
                    "type": "blasphemyPower",
                    "img": "systems/cain/assets/Blasphemies/vector.png",
                    "system": {
                        "powerDescription": desc_hab
                    }
                })

            puntos_sin_count = len(sin_sys.get('puntosSin', []))

            def get_attr(nombre):
                return int(atributos.get(nombre.lower(), atributos.get(nombre.capitalize(), 0)) or 0)

            paquete = {
                "name": basic.get('nombre', 'Agente CAIN'),
                "type": "character",
                "img": basic.get('foto') or "systems/cain/assets/exorcist/generic_exo.png",
                "system": {
                    "health": {"value": 10, "max": 10},
                    "power": {"value": 5, "max": 5},
                    "biography": f"<p>{basic.get('descripcion', '')}</p>",
                    "age": basic.get('edad', ''),
                    "sex": basic.get('sexo', ''),
                    "height": basic.get('altura', ''),
                    "weight": basic.get('peso', ''),
                    "hair": basic.get('cabello', ''),
                    "eyes": basic.get('ojos', ''),
                    "attributes": {
                        "level": {"value": 1}
                    },
                    "skills": {
                        "force": {"value": get_attr('force'), "max": 4},
                        "conditioning": {"value": get_attr('conditioning'), "max": 4},
                        "coordination": {"value": get_attr('coordination'), "max": 4},
                        "covert": {"value": get_attr('covert'), "max": 4},
                        "interfacing": {"value": get_attr('interfacing'), "max": 4},
                        "investigation": {"value": get_attr('investigation'), "max": 4},
                        "surveillance": {"value": get_attr('surveillance'), "max": 4},
                        "negotiation": {"value": get_attr('negotiation'), "max": 4},
                        "authority": {"value": get_attr('authority'), "max": 4},
                        "connection": {"value": get_attr('connection'), "max": 4}
                    },
                    "agenda": agenda.get('seleccionada', ''),
                    "blasphemy": blasfemias.get('blasfemia1', ''),
                    "scrip": int(equipo.get('scrip', 0) or 0),
                    "CATLEVEL": {"value": int(basic.get('categoria', 1) or 1)},
                    "sinOverflow": {"value": puntos_sin_count, "max": 10, "min": 0},
                    "kitPoints": {"value": int(equipo.get('kitPoints', 5) or 5), "max": 5},
                    "psycheBurst": {"value": int(equipo.get('psycheBursts', 3) or 3), "max": 3},
                    "talismans": []
                },
                "items": items_foundry
            }

            with open(ruta, 'w', encoding='utf-8') as archivo:
                json.dump(paquete, archivo, ensure_ascii=False, indent=2)

            return {
                "status": "success",
                "mensaje": f"Expediente '{nombre}' desencriptado y exportado correctamente.",
                "ruta": ruta
            }
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}
        
    def importar_personaje(self):
        try:
            ruta = self._seleccionar_archivo_abrir()
            if not ruta:
                return {"status": "cancelled", "mensaje": "Infiltración cancelada."}

            with open(ruta, 'r', encoding='utf-8') as archivo:
                payload = json.load(archivo)

            datos = self._extraer_personaje_importado(payload)
            respuesta = self.guardar_personaje(datos)

            if respuesta.get('status') != 'success':
                return respuesta

            datos['id'] = respuesta['id']
            return {
                "status": "success",
                "mensaje": f"Expediente '{datos['basic']['nombre']}' inyectado en el sistema CAIN.",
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
            return {"status": "success", "mensaje": "Expediente incinerado de la base de datos."}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}   

if __name__ == '__main__':
    # --- FIX MÁGICO PARA LA BARRA DE TAREAS EN WINDOWS ---
    if sys.platform == 'win32':
        import ctypes
        try:
            app_id = 'castle.juancon.vanilla.1'
            ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID(app_id)
        except Exception:
            pass

    api = CainApi()
    
    html_path = obtener_ruta_frontend()
    icon_path = resource_path('Juan-Con_icon.ico')
    
    webview.create_window(
        'CAIN TERMINAL // UNAUTHORIZED ACCESS',
        url=f"file://{html_path}",
        js_api=api,
        width=1280,
        height=800,
        min_size=(900, 600)
    )
    
    webview.start(
        debug=False, 
        icon=icon_path,
        private_mode=False, 
        storage_path=WEB_DATA_DIR
    )