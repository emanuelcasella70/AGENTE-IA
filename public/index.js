const send = document.getElementById("formulario_");
const textcont = document.getElementById("contenedortext")
const inputt = document.querySelector(".input-")

console.log(inputt);


send.addEventListener("submit", async(e)=>{
    e.preventDefault();
    console.log(e.target.children.query.value)
    
try{
  const  response  = await fetch("http://localhost:3000/",{
    method: "POST",
    headers:{"Content-type":"application/json"},
    body: JSON.stringify({cuestion : e.target.children.query.value})
  });
  
  const data = await response.json();
  console.log("Respuesta de Gemini:", data.respuesta);
  if(response.ok){
      return  textcont.textContent = data.respuesta  
  }
  
  return data;
} catch(error){
  console.error("Error al conectar con el backend:", error);
}   
});

