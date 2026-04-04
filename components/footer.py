import reflex as rx

def footer() -> rx.Component:
    return rx.box(
        rx.vstack(
          
            rx.hstack(
               
                rx.vstack(
                    rx.text(
                        "🤖 RAG Copilot",
                        font_weight="bold",
                        font_size="1.2em",
                        color="white",
                    ),
                    rx.text(
                        "AI-powered document search and knowledge retrieval chatbot.",
                        color="gray",
                        font_size="0.9em",
                    ),
                    align_items="start",
                    spacing="2",
                ),
                rx.spacer(),
             
                rx.vstack(
                    rx.text(
                        "Quick Links",
                        font_weight="bold",
                        color="white",
                    ),
                    rx.link("Home", href="/", color="gray"),
                    rx.link("Upload", href="/upload", color="gray"),
                    rx.link("Chat", href="/chat", color="gray"),
                    rx.link("History", href="/history", color="gray"),
                    align_items="start",
                    spacing="2",
                ),
                rx.spacer(),
                
                rx.vstack(
                    rx.text(
                        "Contact",
                        font_weight="bold",
                        color="white",
                    ),
                    rx.text("📧 latheeshroy1@gmail.com", color="gray"),
                    rx.text("🐙 ", color="gray"),
                    align_items="start",
                    spacing="2",
                ),
                width="100%",
                align_items="start",
            ),
            rx.divider(border_color="gray"),
           
            rx.text(
                "© 2026 RAG Copilot. All rights reserved.",
                color="gray",
                font_size="0.85em",
                text_align="center",
            ),
            width="100%",
            spacing="6",
        ),
        width="100%",
        padding="3em 4em",
        background="#1a1a2e",
    )