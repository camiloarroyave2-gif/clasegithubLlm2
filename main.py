from fastapi import FastAPI
from dotenv import load_dotenv

app = FastAPI()

load_dotenv()

@app.get("/{prompt}")
def read_root(prompt):
#crear una logica



    from google import genai

    # The client gets the API key from the environment variable `GEMINI_API_KEY`.
    client = genai.Client

    response = client.models.generate_content(
        model="gemini-3-flash-preview", contents=prompt
    )
    print(response.text)
    
    return {"response": response.text}