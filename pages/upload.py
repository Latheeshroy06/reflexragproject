import reflex as rx
from components.navbar import nav_bar
from components.footer import footer
from state.chat_state import ChatState


def upload_page() -> rx.Component:
    return rx.vstack(
        nav_bar(),

        rx.vstack(
            rx.heading(
                "📁 Upload Documents",
                size="8",
                color="#1a1a2e",
            ),

            rx.text(
                "Upload your PDF or TXT files to build your knowledge base.",
                color="gray",
            ),

            rx.upload(
                rx.vstack(
                    rx.icon("upload", size=40, color="#6C63FF"),
                    rx.text(
                        "Drag and drop files here",
                        font_weight="bold",
                        color="#1a1a2e",
                    ),
                    rx.text(
                        "Supports PDF, TXT, DOCX",
                        color="gray",
                        font_size="0.9em",
                    ),
                    align="center",
                    spacing="2",
                ),
                id="upload_files",
                border="2px dashed #6C63FF",
                border_radius="12px",
                padding="3em",
                width="100%",
                max_width="600px",
                cursor="pointer",
                multiple=True,
            ),

            # Show selected files
            rx.foreach(
                rx.selected_files("upload_files"),
                lambda f: rx.text(f"📄 {f}", color="#6C63FF", font_size="0.9em"),
            ),

            rx.hstack(
                rx.button(
                    "📥 Process Documents",
                    on_click=ChatState.handle_upload(
                        rx.upload_files(upload_id="upload_files")
                    ),
                    background="#6C63FF",
                    color="white",
                    padding="0.8em 2em",
                    border_radius="8px",
                    font_size="1em",
                ),

                rx.button(
                    "🗑️ Clear",
                    on_click=rx.clear_selected_files("upload_files"),
                    background="white",
                    color="#6C63FF",
                    border="2px solid #6C63FF",
                    padding="0.8em 2em",
                    border_radius="8px",
                    font_size="1em",
                ),

                spacing="3",
            ),

            rx.cond(
                ChatState.is_loading,
                rx.text("⚙️ Processing...", color="#6C63FF"),
            ),

            rx.cond(
                ChatState.upload_status != "",
                rx.text(ChatState.upload_status, color="green"),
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