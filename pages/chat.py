import reflex as rx
from components.navbar import nav_bar
from components.footer import footer
from state.chat_state import ChatState

def chat_page() -> rx.Component:
    return rx.vstack(
        nav_bar(),
        rx.hstack(
            # Chat Area
            rx.vstack(
                rx.heading(
                    "💬 Chat with your Documents",
                    size="7",
                    color="#1a1a2e",
                ),
                # Chat History Display
                rx.vstack(
                    rx.foreach(
                        ChatState.history,
                        lambda item: rx.vstack(
                            # Question
                            rx.box(
                                rx.text(
                                    item[0],
                                    color="white",
                                    font_size="0.95em",
                                ),
                                background="#6C63FF",
                                padding="1em",
                                border_radius="12px 12px 0px 12px",
                                max_width="70%",
                                align_self="flex-end",
                            ),
                            # Answer
                            rx.box(
                                rx.text(
                                    item[1],
                                    color="#1a1a2e",
                                    font_size="0.95em",
                                ),
                                background="white",
                                padding="1em",
                                border_radius="12px 12px 12px 0px",
                                max_width="70%",
                                align_self="flex-start",
                                border="1px solid #eee",
                            ),
                            width="100%",
                            spacing="2",
                        )
                    ),
                    width="100%",
                    height="400px",
                    overflow_y="auto",
                    padding="1em",
                    background="white",
                    border_radius="12px",
                    border="1px solid #eee",
                ),
                # Input Area
                rx.hstack(
                    rx.input(
                        placeholder="Ask a question about your documents...",
                        value=ChatState.question,
                        on_change=ChatState.set_question,
                        width="100%",
                        padding="0.8em",
                        border_radius="8px",
                        border="1px solid #6C63FF",
                        font_size="1em",
                    ),
                    rx.button(
                        "Send 🚀",
                        on_click=ChatState.ask,
                        background="#6C63FF",
                        color="white",
                        padding="0.8em 1.5em",
                        border_radius="8px",
                    ),
                    width="100%",
                    spacing="3",
                ),
                width="100%",
                max_width="800px",
                spacing="4",
                padding="2em",
            ),
            justify="center",
            width="100%",
        ),
        footer(),
        width="100%",
        min_height="100vh",
        background="#f8f9ff",
        spacing="0",
    )