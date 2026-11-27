"""
WSGI config for config project.

Exposes the WSGI callable as both `application` (Django standard) and `app` (Vercel Python).
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()
app = application
