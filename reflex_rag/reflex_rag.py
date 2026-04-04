from dotenv import load_dotenv
load_dotenv()

import reflex as rx
from pages.home import home_page
from pages.upload import upload_page
from pages.chat import chat_page
from pages.history import history_page
from pages.about import about_page

app = rx.App()
app.add_page(home_page, route="/")
app.add_page(upload_page, route="/upload")
app.add_page(chat_page, route="/chat")
app.add_page(history_page, route="/history")
app.add_page(about_page, route="/about")