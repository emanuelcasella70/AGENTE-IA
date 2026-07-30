import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// import { ChatPromptTemplate } from "@langchain/core/prompts";
// import { ChatGoogle } from "@langchain/google";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"; 
import { HumanMessage, AIMessage } from "@langchain/core/messages"; 
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import path from 'path';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public"))); 

async function testAPI() {          
  try {
    const testModel = new ChatGoogleGenerativeAI({ 
      apiKey: process.env.GOOGLE_API_KEY2,
      model: "gemini-2.5-flash"
    });
    const result = await testModel.invoke("test");
    console.log('API OK:', result.content);
  } catch (e) {
    console.error('API FAIL:', e.message);
  }
}
// testAPI();


const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY2, 
  temperature: 0.1,
  model: "gemini-2.5-flash",
  safetySettings: [ 
    { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
    { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
    { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
    { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
  ]
  
});

const imagePath = path.join(process.cwd(), 'data', 'cvEmanuelCasella.jpeg'); 
const cvImageBase64 = fs.readFileSync(imagePath).toString("base64");


// Añadimos AIMessage a tus imports de LangChain arriba de todo:

// Creamos la memoria del chat fuera de la ruta (Guarda el hilo de la sesión local)
let historialConversacion = [];

app.post("/", async (req, res) => {
  console.log('📥 req.body:', req.body); 
  const { cuestion } = req.body;
 
  try {
    // 1. Si el historial está vacío, es el primer mensaje: le metemos las reglas y la imagen del CV
    if (historialConversacion.length === 0) {
      historialConversacion.push(
        new HumanMessage({
          content: [
            {
              type: "text",
              text: `Soy Emanuel Casella, 23 años. Analiza mi CV y responde las preguntas del reclutador.
              Reglas estrictas para toda la conversación:
              1. Sé amable, fluido y profesional.
              2. Solo usa info del CV. Si no está: "No tengo esa info exacta, contacta a Emanuel en LinkedIn".
              3. Responde en el mismo idioma de la pregunta.
              4. Mantén la continuidad del hilo si te hacen preguntas de seguimiento.`
            },
            {
              type: "image_url",
              image_url: { url: `data:image/jpeg;base64,${cvImageBase64}` }
            }
          ]
        })
      );
    }

    // 2. Agregamos la nueva pregunta del reclutador al hilo histórico como un mensaje de texto simple
    historialConversacion.push(
      new HumanMessage({ content: cuestion })
    );

    // 3. Le pasamos TODO el historial acumulado a Gemini para que recuerde el pasado
    const result = await model.invoke(historialConversacion); 
    console.log("Respuesta:", result.content);

    // 4. Guardamos la respuesta de la IA en el historial para la próxima pregunta de seguimiento
    historialConversacion.push(
      new AIMessage({ content: result.content })
    );

    res.json({ respuesta: result.content });

  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: error.message });  
  }
});

// app.post("/", async (req, res) =>{
//   console.log('📥 req.body:', req.body); 
//    const { cuestion } = req.body;
 
//    try{
//     const messages = [
//       new HumanMessage ({
//         content:[
//           {
//             type:"text",
//             text: `Soy Emanuel Casella, 23 años. Analiza mi CV y responde esta pregunta de reclutador: "${cuestion}"Reglas:
//             1. Sé amable y profesional
//             2. Solo usa info del CV. Si no está: "No tengo esa info exacta, contacta a Emanuel en LinkedIn"
//             3. Responde en el mismo idioma`
//           },{
//             type: "image_url",
//             image_url: { url: `data:image/jpeg;base64,${cvImageBase64}` }
//           }
//         ]
//       })
//     ];
//     const result = await model.invoke(messages); 
//     console.log("Respuesta:", result.content);
//     res.json({ respuesta: result.content });
//    }catch(error){
//     console.error("Error:", error.message);
//     res.status(500).json({ error: error.message });  
//    }

// });





app.listen(3000)
