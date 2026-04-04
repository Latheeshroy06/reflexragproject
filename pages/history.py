import reflex as rx
from components.navbar import nav_bar
from components.footer import footer
from state.chat_state import ChatState

def history_page() -> rx.Component:
    return rx.vstack(
        nav_bar(),
        rx.vstack(
            rx.heading(
                "📜 Chat History",
                size="8",
                color="#1a1a2e",
            ),
            rx.text(
                "All your previous questions and answers.",
                color="gray",
            ),
            # History List
            rx.vstack(
                rx.foreach(
                    ChatState.history,
                    lambda item: rx.box(
                        rx.vstack(
                            rx.hstack(
                                rx.icon("user", size=16, color="#6C63FF"),
                                rx.text(
                                    item[0],
                                    font_weight="bold",
                                    color="#1a1a2e",
                                ),
                            ),
                            rx.text(
                                item[1],
                                color="gray",
                                font_size="0.95em",
                            ),
                            align_items="start",
                            spacing="2",
                        ),
                        background="white",
                        padding="1.5em",
                        border_radius="12px",
                        border="1px solid #eee",
                        width="100%",
                    )
                ),
                width="100%",
                max_width="800px",
                spacing="4",
            ),
            spacing="6",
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