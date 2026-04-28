import csv
import random

# Question schema and options
streams = ["Science", "Engineering", "Commerce", "Arts", "General"]
environments = ["Indoors", "Outdoors"]
focuses = ["People", "Machines/Data"]
personalities = ["Introvert", "Extrovert"]
yes_no = ["Yes", "No"]
schedules = ["Structured", "Flexible"]
perspectives = ["Detail-oriented", "Big-picture"]
motivations = ["Money", "Helping Others", "Creativity", "Stability"]

# Target roles mapping based on logical constraints
def generate_sample():
    stream = random.choice(streams)
    logical = random.randint(1, 9)
    communication = random.randint(1, 9)
    math = random.randint(1, 9)
    creativity = random.randint(1, 9)
    environment = random.choice(environments)
    focus = random.choice(focuses)
    personality = random.choice(personalities)
    public_speaking = random.randint(1, 9)
    complex_problems = random.choice(yes_no)
    schedule = random.choice(schedules)
    risk = random.choice(yes_no)
    stamina = random.randint(1, 9)
    lead_team = random.choice(yes_no)
    memory = random.randint(1, 9)
    perspective = random.choice(perspectives)
    motivation = random.choice(motivations)
    stress = random.choice(yes_no)
    continuous_learning = random.choice(yes_no)
    
    # Logic to assign role
    role = "Unknown"
    
    if stream == "Science":
        if motivation == "Helping Others" and memory >= 6 and stress == "Yes":
            role = "Doctor"
        elif focus == "Machines/Data" and logical >= 6:
            role = "Research Scientist"
        elif motivation == "Helping Others" and communication >= 6:
            role = "Psychologist"
        elif environment == "Outdoors":
            role = "Environmental Scientist"
        else:
            role = "Pharmacist"
            
    elif stream == "Engineering":
        if focus == "Machines/Data" and logical >= 7 and math >= 6:
            role = "Software Engineer"
        elif environment == "Outdoors" and math >= 6:
            role = "Civil Engineer"
        elif creativity >= 7 and perspective == "Big-picture":
            role = "Product Manager"
        elif focus == "Machines/Data" and math >= 7:
            role = "Mechanical Engineer"
        else:
            role = "Data Analyst"
            
    elif stream == "Commerce":
        if motivation == "Money" and risk == "Yes":
            role = "Investment Banker"
        elif math >= 7 and detail_oriented(perspective):
            role = "Accountant"
        elif focus == "People" and communication >= 7:
            role = "Marketing Manager"
        elif lead_team == "Yes":
            role = "Business Consultant"
        else:
            role = "Financial Analyst"
            
    elif stream == "Arts":
        if creativity >= 7 and motivation == "Creativity":
            if public_speaking >= 6 and personality == "Extrovert":
                role = "Actor"
            else:
                role = "Writer/Author"
        elif communication >= 7 and focus == "People":
            role = "Journalist"
        elif creativity >= 6 and detail_oriented(perspective):
            role = "Graphic Designer"
        else:
            role = "Teacher"
            
    elif stream == "General":
        if risk == "Yes" and perspective == "Big-picture" and motivation in ["Money", "Creativity"]:
            role = "Entrepreneur"
        elif focus == "People" and communication >= 6:
            role = "Sales Representative"
        elif creativity >= 6 and environment == "Indoors":
            role = "Chef"
        elif stamina >= 7 and environment == "Outdoors":
            role = "Mechanic"
        else:
            role = "Human Resources Specialist"

    # Edge cases / Overrides for flexible roles across streams
    if creativity >= 8 and motivation == "Creativity" and random.random() > 0.6:
        role = random.choice(["Musician", "Artist", "Actor"])
    if risk == "Yes" and lead_team == "Yes" and perspective == "Big-picture" and random.random() > 0.8:
        role = "Entrepreneur"
    if communication >= 8 and motivation == "Helping Others" and random.random() > 0.7:
        role = "Teacher"

    return [
        stream, logical, communication, math, creativity, environment, focus, personality,
        public_speaking, complex_problems, schedule, risk, stamina, lead_team, memory,
        perspective, motivation, stress, continuous_learning, role
    ]

def detail_oriented(perspective):
    return perspective == "Detail-oriented"

columns = [
    "Educational Stream", "Logical Reasoning", "Communication Skills", "Math Skills",
    "Creativity", "Environment Preference", "Focus Preference", "Personality",
    "Public Speaking", "Complex Problems", "Schedule Preference", "Risk Tolerance",
    "Physical Stamina", "Lead Team", "Memory Capability", "Perspective",
    "Motivation", "Stress Management", "Continuous Learning", "Suggested Job Role"
]

dataset = []
for _ in range(20000):
    dataset.append(generate_sample())

file_path = "datasets/prediction-data.csv"
with open(file_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(columns)
    writer.writerows(dataset)

print(f"Generated 20,000 rows of synthetic dataset at {file_path}")
