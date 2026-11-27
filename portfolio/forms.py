from django import forms
from .models import ContactMessage


class ContactForm(forms.ModelForm):
    """Validated contact form styled for the Liquid Glass interface."""

    class Meta:
        model = ContactMessage
        fields = ["full_name", "email", "subject", "message"]
        widgets = {
            "full_name": forms.TextInput(
                attrs={
                    "class": "glass-input",
                    "placeholder": "e.g., Maria Clara Santos",
                    "autocomplete": "name",
                    "id": "id_full_name",
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "class": "glass-input",
                    "placeholder": "you@example.com",
                    "autocomplete": "email",
                    "id": "id_email",
                }
            ),
            "subject": forms.TextInput(
                attrs={
                    "class": "glass-input",
                    "placeholder": "UI Design Collaboration, Project Inquiry...",
                    "id": "id_subject",
                }
            ),
            "message": forms.Textarea(
                attrs={
                    "class": "glass-input glass-textarea",
                    "placeholder": "Tell me about your idea, project, or just say hello...",
                    "rows": 5,
                    "id": "id_message",
                }
            ),
        }

    def clean_full_name(self):
        value = self.cleaned_data.get("full_name", "").strip()
        if len(value) < 2:
            raise forms.ValidationError("Please enter your full name (at least 2 characters).")
        return value

    def clean_subject(self):
        value = self.cleaned_data.get("subject", "").strip()
        if len(value) < 3:
            raise forms.ValidationError("Please provide a short subject (at least 3 characters).")
        return value

    def clean_message(self):
        value = self.cleaned_data.get("message", "").strip()
        if len(value) < 10:
            raise forms.ValidationError("Please write a message of at least 10 characters.")
        return value
