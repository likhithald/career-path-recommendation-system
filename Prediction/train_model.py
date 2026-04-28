import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Load dataset
data_path = os.path.join(os.path.dirname(__file__), 'datasets', 'prediction-data.csv')
df = pd.read_csv(data_path)

# Separate features and target
X = df.drop(columns=['Suggested Job Role'])
y = df['Suggested Job Role']

# Encoding categorical columns
label_encoders = {}
for col in X.columns:
    if X[col].dtype == 'object':
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col])
        label_encoders[col] = le
        print(f"Encoding mapping for {col}:")
        for cls, mapped in zip(le.classes_, le.transform(le.classes_)):
            print(f"  '{cls}': {mapped}")

# Target encoding (we don't strictly need to encode y for DecisionTreeClassifier, but it's good practice)
target_encoder = LabelEncoder()
y_encoded = target_encoder.fit_transform(y)
print("Target mapping:")
for cls, mapped in zip(target_encoder.classes_, target_encoder.transform(target_encoder.classes_)):
    print(f"  '{cls}': {mapped}")

# Split the dataset
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)

# Train Decision Tree Model
clf = DecisionTreeClassifier(random_state=42)
clf.fit(X_train, y_train)

# Evaluate
accuracy = clf.score(X_test, y_test)
print(f"Model Accuracy on Test Set: {accuracy * 100:.2f}%")

# Save model
model_dir = os.path.join(os.path.dirname(__file__), 'ml_models')
if not os.path.exists(model_dir):
    os.makedirs(model_dir)
model_path = os.path.join(model_dir, 'dtmodel.pkl')
joblib.dump(clf, model_path)
print(f"Model saved to {model_path}")

# Save the target encoder classes so the backend knows what class 0, 1, 2... means
encoder_path = os.path.join(model_dir, 'target_encoder.pkl')
joblib.dump(target_encoder, encoder_path)
print(f"Target encoder saved to {encoder_path}")
