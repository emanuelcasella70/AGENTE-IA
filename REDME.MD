GOOGLE IA STUDIO 
Es el cerebro de la app (MODELO / MOTOR) llamado desde su API key de google ia studio usando el modelo gemini-1.5-flash. Procesa la informacion y te devuelve una respuesta.

LANGCHAIN 
Es una librería (framework) te ayuda a conectar la IA con otras cosas, facilita el trabajo con modelos de lenguaje, use ChatPromptTemplate para pasarle informacion sobre mi y use pdf-parse para extraer la informacion de mi Curriculum .pdf se guado como un buffer y la ia lo interpreto.

METODO .invoke()
Toma el Prompt que le pase con mi informacion se lo pasa al modelo ya asignado y ejecuta la accion 

curl "https://generativelanguage.googleapis.com/v1beta/models?key=estosirveparaverificarlaapi"