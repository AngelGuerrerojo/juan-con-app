import webview
import sqlite3
import os
import json
import sys

class CainApi:
    def __init__(self):
        self.db_path = 'cain_database.db'
        self._crear_tablas()

    def _crear_tablas(self):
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
            cursor.execute('SELECT id, nombre, faccion FROM personajes')
            filas = cursor.fetchall()
            conexion.close()
            # Devolvemos una lista de diccionarios
            lista = [{"id": f[0], "nombre": f[1], "faccion": f[2]} for f in filas]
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
            datos_completos = json.dumps(datos)

            if id_personaje:
                # Actualizamos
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
                ''', (nombre, faccion, datos_completos))
                id_personaje = cursor.lastrowid 
                mensaje = f"Personaje '{nombre}' creado en SQLite."
            
            conexion.commit()
            conexion.close()
            
            return {"status": "success", "mensaje": mensaje, "id": id_personaje}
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
    icon_path = os.path.join(base_path, 'src', 'assets', 'Juan-Con_icon.ico')
    
    webview.create_window(
        'JUAN-CON (CAIN Management System)', 
        url=html_path, 
        js_api=api,
        width=1280, 
        height=800,
        min_size=(900, 600)
        # Quitamos el icon de aquí
    )
    
    # Inicia la interfaz nativa y le pasamos el ícono aquí
    webview.start(debug=True, icon=icon_path)