import webview
import sqlite3
import os
import json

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

    # 1. Función para listar todos los personajes en el menú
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

    # 2. Función para cargar TODA la hoja de un personaje específico
    def cargar_personaje(self, id_personaje):
        try:
            conexion = sqlite3.connect(self.db_path)
            cursor = conexion.cursor()
            cursor.execute('SELECT datos_json FROM personajes WHERE id = ?', (id_personaje,))
            fila = cursor.fetchone()
            conexion.close()
            
            if fila:
                # Retornamos el JSON parseado a un diccionario de Python
                return {"status": "success", "data": json.loads(fila[0])}
            return {"status": "error", "mensaje": "Personaje no encontrado"}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

    # 3. Guardar o Actualizar
    def guardar_personaje(self, datos):
        try:
            conexion = sqlite3.connect(self.db_path)
            cursor = conexion.cursor()
            
            # Verificamos si el frontend nos envió un ID (modo edición)
            id_personaje = datos.get('id', None)
            nombre = datos['basic']['nombre']
            faccion = datos['basic']['faccion']
            datos_completos = json.dumps(datos)

            if id_personaje:
                # UPDATE: Actualizamos el registro existente
                cursor.execute('''
                    UPDATE personajes 
                    SET nombre = ?, faccion = ?, datos_json = ?
                    WHERE id = ?
                ''', (nombre, faccion, datos_completos, id_personaje))
                mensaje = f"Personaje '{nombre}' actualizado correctamente."
            else:
                # INSERT: Creamos un registro nuevo
                cursor.execute('''
                    INSERT INTO personajes (nombre, faccion, datos_json)
                    VALUES (?, ?, ?)
                ''', (nombre, faccion, datos_completos))
                id_personaje = cursor.lastrowid # Obtenemos el ID recién creado
                mensaje = f"Personaje '{nombre}' creado en SQLite."
            
            conexion.commit()
            conexion.close()
            
            # Devolvemos el ID para que el frontend sepa a quién está editando ahora
            return {"status": "success", "mensaje": mensaje, "id": id_personaje}
        except Exception as e:
            return {"status": "error", "mensaje": str(e)}

# ... (El código del if __name__ == '__main__': queda igual)