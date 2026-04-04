import reflex as rx
from components.navbar import nav_bar
from components.footer import footer

def hero() -> rx.Component:
    return rx.vstack(
        nav_bar(),
        # Hero Section
        rx.hstack(
            # Left side - Text Content
            rx.vstack(
                rx.heading(
                    "AI-Powered Document Search",
                    size="9",
                    color="#1a1a2e",
                    font_weight="bold",
                ),
                rx.text(
                    "Upload your documents and ask questions. Get instant, accurate answers powered by RAG pipeline and Groq LLM.",
                    color="gray",
                    font_size="1.1em",
                    max_width="500px",
                ),
                rx.hstack(
                    rx.link(
                        rx.button(
                            "🚀 Get Started",
                            background="#6C63FF",
                            color="white",
                            padding="0.8em 2em",
                            border_radius="8px",
                            font_size="1em",
                        ),
                        href="/upload",
                    ),
                    rx.link(
                        rx.button(
                            "💬 Try Chat",
                            background="white",
                            color="#6C63FF",
                            border="2px solid #6C63FF",
                            padding="0.8em 2em",
                            border_radius="8px",
                            font_size="1em",
                        ),
                        href="/chat",
                    ),
                    spacing="4",
                ),
                align_items="start",
                spacing="6",
            ),
            rx.spacer(),
            # Right side - Image
            rx.image(
                src="/hero.png",
                width="400px",
                height="400px",
                border_radius="16px",
            ),
            width="100%",
            padding="4em",
            align_items="center",
        ),
        footer(),
        width="100%",
        spacing="0",
        background="#f8f9ff",
        min_height="100vh",
    )