from django.test import TestCase
from django.urls import reverse
from .models import ContactMessage


class PortfolioViewsTest(TestCase):
    def test_home_page_renders_with_owner_details(self):
        response = self.client.get(reverse("home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "April Joy R. Coming")
        self.assertContains(response, "UI/UX DESIGN ENTHUSIAST")
        self.assertContains(response, "Palawan State University - Rizal Campus")
        self.assertContains(response, "comingapriljoy97@gmail.com")
        self.assertContains(response, "09517370384")

    def test_contact_form_valid_post_saves_message(self):
        data = {
            "full_name": "Alex Rivera",
            "email": "alex@example.com",
            "subject": "UI Design Collaboration",
            "message": "Hi April! I loved your portfolio and would like to collaborate.",
        }
        response = self.client.post(reverse("home"), data)
        self.assertEqual(response.status_code, 302)
        self.assertEqual(ContactMessage.objects.count(), 1)
        saved = ContactMessage.objects.first()
        self.assertEqual(saved.full_name, "Alex Rivera")
        self.assertEqual(saved.email, "alex@example.com")

    def test_contact_form_ajax_valid_post_returns_json(self):
        data = {
            "full_name": "Clara Mendoza",
            "email": "clara@example.com",
            "subject": "Portfolio Inquiry",
            "message": "Would love to chat about a mobile app UI concept!",
        }
        response = self.client.post(
            reverse("home"),
            data,
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["success"])
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_form_invalid_post_returns_errors(self):
        data = {
            "full_name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "Short",
        }
        response = self.client.post(
            reverse("home"),
            data,
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 400)
        payload = response.json()
        self.assertFalse(payload["success"])
        self.assertIn("full_name", payload["errors"])
        self.assertIn("email", payload["errors"])
        self.assertIn("subject", payload["errors"])
        self.assertIn("message", payload["errors"])
        self.assertEqual(ContactMessage.objects.count(), 0)
