import os
from dotenv import load_dotenv
from groq import Groq

# Load the environment variables from the .env file
load_dotenv()

# Initialize the Groq client
# It automatically picks up the GROQ_API_KEY from your environment variables
client = Groq()

def generate_text_groq():
    prompt = "How likely is the USA to win the World Cup Finals."
    
    print(f"Sending prompt to Groq: '{prompt}'...\n")
    
    # Create the chat completion request
    # 'llama-3.1-8b-instant' is incredibly fast, making it ideal for live class demos
    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        model="llama-3.1-8b-instant",
    )
    
    # Extract and print the response text
    response_text = chat_completion.choices[0].message.content
    print("Groq Response:")
    print(response_text)

if __name__ == "__main__":
    generate_text_groq()