import reflex as rx
from components.navbar import nav_bar
from components.footer import footer

def about_page() -> rx.Component:
    return rx.vstack(
        nav_bar(),
        rx.vstack(
            rx.heading(
                "About RAG Copilot",
                size="8",
                color="#1a1a2e",
            ),
            rx.text(
                "An AI-powered document search and knowledge retrieval chatbot built with RAG pipeline.",
                color="gray",
                font_size="1.1em",
                max_width="600px",
                text_align="center",
            ),
            # Features
            rx.hstack(
                rx.vstack(
                    rx.icon("file", size=32, color="#6C63FF"),
                    rx.text("Document Upload", font_weight="bold"),
                    rx.text("PDF, TXT, DOCX", color="gray", font_size="0.9em"),
                    align="center",
                    padding="2em",
                    background="white",
                    border_radius="12px",
                    border="1px solid #eee",
                    width="200px",
                ),
                rx.vstack(
                    rx.icon("search", size=32, color="#6C63FF"),
                    rx.text("Semantic Search", font_weight="bold"),
                    rx.text("ChromaDB vectors", color="gray", font_size="0.9em"),
                    align="center",
                    padding="2em",
                    background="white",
                    border_radius="12px",
                    border="1px solid #eee",
                    width="200px",
                ),
                rx.vstack(
                    rx.icon("bot", size=32, color="#6C63FF"),
                    rx.text("Groq LLM", font_weight="bold"),
                    rx.text("Fast AI answers", color="gray", font_size="0.9em"),
                    align="center",
                    padding="2em",
                    background="white",
                    border_radius="12px",
                    border="1px solid #eee",
                    width="200px",
                ),
                rx.vstack(
                    rx.icon("message-circle", size=32, color="#6C63FF"),
                    rx.text("Multi-turn Chat", font_weight="bold"),
                    rx.text("Conversation memory", color="gray", font_size="0.9em"),
                    align="center",
                    padding="2em",
                    background="white",
                    border_radius="12px",
                    border="1px solid #eee",
                    width="200px",
                ),
                spacing="4",
                flex_wrap="wrap",
                justify="center",
            ),
            # Tech Stack
            rx.heading("Tech Stack", size="6", color="#1a1a2e"),
            rx.hstack(
                rx.badge("LangChain", color_scheme="purple"),
                rx.badge("ChromaDB", color_scheme="purple"),
                rx.badge("Groq LLM", color_scheme="purple"),
                rx.badge("HuggingFace", color_scheme="purple"),
                rx.badge("Reflex", color_scheme="purple"),
                spacing="3",
                flex_wrap="wrap",
                justify="center",
            ),
            spacing="8",
            padding="4em",
            align="center",
            width="100%",
        ),
        footer(),
        width="100%",
        min_height="100vh",
        background="#f8f9ff",
        spacing="0",
    )