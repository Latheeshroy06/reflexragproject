import reflex as rx

def nav_bar() -> rx.Component:
    return rx.hstack(
        # Left side - Logo + Title
        rx.hstack(
            rx.icon("brain", size=28, color="#6C63FF"),
            rx.text(
                "RAG Copilot",
                font_size="1.4em",
                font_weight="bold",
                color="#6C63FF",
            ),
            align="center",
            spacing="2",
        ),
        rx.spacer(),
        # Right side - Navigation Links
        rx.hstack(
            rx.link("Home", href="/", color="gray"),
            rx.link("Upload", href="/upload", color="gray"),
            rx.link("Chat", href="/chat", color="gray"),
            rx.link("History", href="/history", color="gray"),
            rx.link("About", href="/about", color="gray"),
            spacing="6",
        ),
        width="100%",
        padding="1em 2em",
        background="white",
        border_bottom="1px solid #eee",
        position="sticky",
        top="0",
        z_index="100",
    )