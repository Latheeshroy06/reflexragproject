import reflex as rx
from backend.rag import get_rag_answer, build_vectorstore
import os

class ChatState(rx.State):
    question: str = ""
    answer: str = ""
    history: list[list[str]] = []
    is_loading: bool = False
    upload_status: str = ""

    def set_question(self, value: str):
        self.question = value

    async def handle_upload(self, files: list[rx.UploadFile]):
        self.is_loading = True
        self.upload_status = ""

        if not files:
            self.upload_status = "❌ No files received. Try again."
            self.is_loading = False
            return

        os.makedirs("documents", exist_ok=True)

        for file in files:
            upload_data = await file.read()
            file_path = f"./documents/{file.filename}"
            with open(file_path, "wb") as f:
                f.write(upload_data)

        build_vectorstore()
        self.upload_status = f"✅ {len(files)} file(s) processed!"
        self.is_loading = False
        return rx.redirect("/chat")

    async def ask(self):
        if not self.question.strip():
            return

        self.is_loading = True
        user_question = self.question
        self.question = ""

        answer = get_rag_answer(user_question, self.history)
        self.history = self.history + [[user_question, answer]]
        self.is_loading = False

    def clear_history(self):
        self.history = []





GROQ_API_KEY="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"