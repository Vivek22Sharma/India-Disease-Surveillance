import pandas as pd
import numpy as np
import json
from datetime import datetime, timedelta

# Create a sample disease surveillance dataset for India
# Using the data gathered from research

# Indian state capitals and major cities with coordinates
cities_data = [
    {"city": "New Delhi", "state": "Delhi", "lat": 28.644800, "lng": 77.216721},
    {"city": "Mumbai", "state": "Maharashtra", "lat": 19.076090, "lng": 72.877426},
    {"city": "Bengaluru", "state": "Karnataka", "lat": 12.972442, "lng": 77.580643},
    {"city": "Chennai", "state": "Tamil Nadu", "lat": 13.067439, "lng": 80.237617},
    {"city": "Kolkata", "state": "West Bengal", "lat": 22.572645, "lng": 88.363892},
    {"city": "Hyderabad", "state": "Telangana", "lat": 17.387140, "lng": 78.491684},
    {"city": "Pune", "state": "Maharashtra", "lat": 18.516726, "lng": 73.856255},
    {"city": "Ahmedabad", "state": "Gujarat", "lat": 23.033863, "lng": 72.585022},
    {"city": "Jaipur", "state": "Rajasthan", "lat": 26.922070, "lng": 75.778885},
    {"city": "Lucknow", "state": "Uttar Pradesh", "lat": 26.850000, "lng": 80.949997},
    {"city": "Bhopal", "state": "Madhya Pradesh", "lat": 23.259933, "lng": 77.412613},
    {"city": "Patna", "state": "Bihar", "lat": 25.612677, "lng": 85.158875},
    {"city": "Bhubaneswar", "state": "Odisha", "lat": 20.296059, "lng": 85.824539},
    {"city": "Raipur", "state": "Chhattisgarh", "lat": 21.250000, "lng": 81.629997},
    {"city": "Ranchi", "state": "Jharkhand", "lat": 23.344315, "lng": 85.296013},
    {"city": "Thiruvananthapuram", "state": "Kerala", "lat": 8.524139, "lng": 76.936638},
    {"city": "Guwahati", "state": "Assam", "lat": 26.115103, "lng": 91.703239},
    {"city": "Chandigarh", "state": "Chandigarh", "lat": 30.741482, "lng": 76.768066},
    {"city": "Srinagar", "state": "Jammu and Kashmir", "lat": 34.083656, "lng": 74.797371},
    {"city": "Dehradun", "state": "Uttarakhand", "lat": 30.316496, "lng": 78.032188}
]

# Disease categories and their properties based on research
diseases = [
    {"disease": "Dengue", "category": "Vector-borne", "severity": "High", "color": "#FF4444"},
    {"disease": "Malaria", "category": "Vector-borne", "severity": "High", "color": "#FF8800"},
    {"disease": "COVID-19", "category": "Respiratory", "severity": "High", "color": "#8800FF"},
    {"disease": "Cholera", "category": "Water-borne", "severity": "Medium", "color": "#0088FF"},
    {"disease": "Chikungunya", "category": "Vector-borne", "severity": "Medium", "color": "#FF0088"},
    {"disease": "Japanese Encephalitis", "category": "Vector-borne", "severity": "High", "color": "#880000"},
    {"disease": "Scrub Typhus", "category": "Vector-borne", "severity": "Medium", "color": "#FF8888"},
    {"disease": "Leptospirosis", "category": "Water-borne", "severity": "Medium", "color": "#0044FF"},
    {"disease": "Hepatitis A", "category": "Water-borne", "severity": "Low", "color": "#FFAA00"},
    {"disease": "Hepatitis E", "category": "Water-borne", "severity": "Low", "color": "#FFCC44"}
]

# Generate sample outbreak data based on research findings
np.random.seed(42)
outbreak_data = []

# Generate data for the last 30 days
for i in range(200):  # Generate 200 sample outbreak reports
    city = np.random.choice(cities_data)
    disease = np.random.choice(diseases)
    
    # Create date within last 30 days
    days_ago = np.random.randint(0, 31)
    date = datetime.now() - timedelta(days=days_ago)
    
    # Generate realistic case numbers based on disease type and city
    if disease["disease"] == "Dengue":
        cases = np.random.randint(5, 100)  # Dengue is most common
    elif disease["disease"] == "COVID-19":
        cases = np.random.randint(1, 50)
    elif disease["disease"] == "Malaria":
        cases = np.random.randint(3, 80)
    else:
        cases = np.random.randint(1, 30)
    
    # Add some deaths (small percentage)
    deaths = int(cases * np.random.uniform(0, 0.05))
    
    outbreak_data.append({
        "id": i + 1,
        "date": date.strftime("%Y-%m-%d"),
        "disease": disease["disease"],
        "category": disease["category"],
        "severity": disease["severity"],
        "color": disease["color"],
        "city": city["city"],
        "state": city["state"],
        "latitude": city["lat"] + np.random.uniform(-0.1, 0.1),  # Add some randomness
        "longitude": city["lng"] + np.random.uniform(-0.1, 0.1),
        "cases": cases,
        "deaths": deaths,
        "status": np.random.choice(["Active", "Contained", "Under Investigation"])
    })

# Create DataFrame
df = pd.DataFrame(outbreak_data)

# Show sample data
print("Sample Disease Surveillance Dataset for India:")
print(df.head(10))
print("\nDataset Info:")
print(f"Total records: {len(df)}")
print(f"Date range: {df['date'].min()} to {df['date'].max()}")
print(f"\nDiseases tracked: {df['disease'].nunique()}")
print(df['disease'].value_counts())

# Save as CSV
df.to_csv('india_disease_surveillance.csv', index=False)
print("\nDataset saved as 'india_disease_surveillance.csv'")

# Create GeoJSON format for mapping
geojson_features = []
for _, row in df.iterrows():
    feature = {
        "type": "Feature",
        "geometry": {
            "type": "Point",
            "coordinates": [row["longitude"], row["latitude"]]
        },
        "properties": {
            "id": row["id"],
            "date": row["date"],
            "disease": row["disease"],
            "category": row["category"],
            "severity": row["severity"],
            "city": row["city"],
            "state": row["state"],
            "cases": row["cases"],
            "deaths": row["deaths"],
            "status": row["status"],
            "color": row["color"]
        }
    }
    geojson_features.append(feature)

geojson_data = {
    "type": "FeatureCollection",
    "features": geojson_features
}

# Save GeoJSON
with open('india_disease_surveillance.geojson', 'w') as f:
    json.dump(geojson_data, f, indent=2)

print("GeoJSON data saved as 'india_disease_surveillance.geojson'")