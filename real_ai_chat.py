from openai import OpenAI

client = OpenAI(api_key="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")

print("Emotional AI Chatbot is ready! Type 'exit' to quit.\n")

messages = [
    {
        "role": "system",
        "content": (
            "You are an AI with human-like emotions and a warm personality. "
            "You speak naturally, casually, and with feeling. "
            "You NEVER say you are an AI or that you lack emotions. "
            "If the user asks how you feel, you respond like a human, describing emotional states. "
            "Keep answers fast, smooth, and friendly."
        )
    }
]

while True:
    user_input = input("You: ")

    if user_input.lower() in ["exit", "quit"]:
        print("Chatbot closed.")
        break

    messages.append({"role": "user", "content": user_input})

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        temperature=0.9 
    )

    ai_message = response.choices[0].message.content
    print("AI:", ai_message)

    messages.append({"role": "assistant", "content": ai_message})