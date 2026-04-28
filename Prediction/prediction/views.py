#from django.shortcuts import render

# Create your views here.
import joblib
import os
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from .serializers import PredictionSerializer, SignInSerializer, SignUpSerializer, UserSerializer
from django.contrib.auth import authenticate

from utils.utility import predict_sentiment

class PredictionView(APIView):
    def post(self, request, *args, **kwargs):
        serializer = PredictionSerializer(data=request.data)
        if serializer.is_valid():
            # Load the model
            model_dir = os.path.join(os.path.dirname(__file__), '../ml_models')
            model_path = os.path.join(model_dir, 'dtmodel.pkl')
            encoder_path = os.path.join(model_dir, 'target_encoder.pkl')
            model = joblib.load(model_path)
            target_encoder = joblib.load(encoder_path)

            data = serializer.validated_data

            encoding_map = {
                'question1': {'Arts': 0, 'Commerce': 1, 'Engineering': 2, 'General': 3, 'Science': 4},
                'question6': {'Indoors': 0, 'Outdoors': 1},
                'question7': {'Machines/Data': 0, 'People': 1},
                'question8': {'Extrovert': 0, 'Introvert': 1},
                'question10': {'No': 0, 'Yes': 1},
                'question11': {'Flexible': 0, 'Structured': 1},
                'question12': {'No': 0, 'Yes': 1},
                'question14': {'No': 0, 'Yes': 1},
                'question16': {'Big-picture': 0, 'Detail-oriented': 1},
                'question17': {'Creativity': 0, 'Helping Others': 1, 'Money': 2, 'Stability': 3},
                'question18': {'No': 0, 'Yes': 1},
                'question19': {'No': 0, 'Yes': 1},
            }

            try:
                encoded_data = [
                    encoding_map['question1'][data['question1']],
                    int(data['question2']),
                    int(data['question3']),
                    int(data['question4']),
                    int(data['question5']),
                    encoding_map['question6'][data['question6']],
                    encoding_map['question7'][data['question7']],
                    encoding_map['question8'][data['question8']],
                    int(data['question9']),
                    encoding_map['question10'][data['question10']],
                    encoding_map['question11'][data['question11']],
                    encoding_map['question12'][data['question12']],
                    int(data['question13']),
                    encoding_map['question14'][data['question14']],
                    int(data['question15']),
                    encoding_map['question16'][data['question16']],
                    encoding_map['question17'][data['question17']],
                    encoding_map['question18'][data['question18']],
                    encoding_map['question19'][data['question19']],
                ]
            except KeyError as e:
                return Response({'error': f"Invalid selection for field {e}"}, status=status.HTTP_400_BAD_REQUEST)

            # Make prediction
            prediction = model.predict([encoded_data])
            prediction_probability = model.predict_proba([encoded_data])

            predicted_class = prediction[0]
            predicted_proba = prediction_probability[0][predicted_class]

            # Decode the predicted class back to string
            predicted_role = target_encoder.inverse_transform([predicted_class])[0]

            return Response({
                'prediction': predicted_role,
                'probability': predicted_proba
                }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    


class SignUpView(APIView):
    def post(self, request, *args, **kwargs):
         serializer = SignUpSerializer(data=request.data)
         if(serializer.is_valid()):
             serializer.save()
             return Response({'success': True}, status=status.HTTP_201_CREATED)
         else:
             return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SignInView(APIView):
    def post(self, request, *args, **kwargs):
        serializer = SignInSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']
            user = authenticate(request, username=email, password=password)
            
            if user is not None:
                return Response({'success': True, 'message': 'Login successful'}, status=status.HTTP_200_OK)
            else:
                return Response({'success': False, 'message': 'Invalid credentials'}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserDetailsView(APIView) :
    def get(self, request, *args, **kwargs):
        user = request.user
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)

class SentimentAnalysisView(APIView):
    def post(self, request, *args, **kwargs):
        try:

            if "text" in request.data:
                 
                  # Get the text input
                 text_input = request.data["text"]

                 predicted_sentiment = predict_sentiment(text_input)

                 return Response({"prediction": predicted_sentiment}, status=status.HTTP_200_OK)
            
            else:
                return Response({"error": "No text provided"}, status=status.HTTP_400_BAD_REQUEST)
            
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)