from django.shortcuts import render
import os
import requests

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from dotenv import load_dotenv
from PyPDF2 import PdfReader


# LOAD ENV
load_dotenv()

API_KEY = os.environ.get("GOOGLE_API_KEY")


class ChatbotView(APIView):

    def post(self, request):
        user_message = request.data.get('message')

        if not user_message:
            return Response(
                {'error': 'Message not provided'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            reply = ChatbotResponse.get_chatbot_response(user_message)

            return Response({
                'response': {
                    'output_text': reply
                }
            })

        except Exception as e:
            print("ERROR:", str(e))
            return Response({'error': str(e)}, status=500)


class ChatbotResponse():

    def get_text_from_file():
        file_path = os.path.join(
            os.path.dirname(__file__),
            "../datasets/docs/Job_Roles.txt"
        )

        text = ""

        if os.path.exists(file_path):
            with open(file_path, 'r', encoding='utf-8') as f:
                text = f.read()

        return text


    def get_chatbot_response(user_message):

        context = ChatbotResponse.get_text_from_file()

        # ✅ CORRECT MODEL (works with your Gemini access)
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={API_KEY}"

        payload = {
            "contents": [
                {
                    "parts": [
                        {
                            "text": f"""
You are a career assistant AI.

Use the following context:

{context[:3000]}

Question:
{user_message}

Answer clearly and intelligently:
"""
                        }
                    ]
                }
            ]
        }

        headers = {
            "Content-Type": "application/json"
        }

        response = requests.post(url, json=payload, headers=headers)

        data = response.json()

        try:
            return data["candidates"][0]["content"]["parts"][0]["text"]
        except:
            print("ERROR RESPONSE:", data)
            return "Error generating response"