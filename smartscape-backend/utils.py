import numpy as np

def calculate_sustainability(traffic, pollution, infra):
    score = 100 - (
        (traffic * 0.4) +
        (pollution * 0.3) +
        (infra * 0.3)
    )
    return float(np.clip(score, 0, 100))


def generate_recommendations(traffic, pollution, infra):
    suggestions = []

    if traffic > 70:
        suggestions.append("Increase public transport capacity or restrict private vehicles.")

    if pollution > 70:
        suggestions.append("Increase green cover and regulate industrial emissions.")

    if infra > 70:
        suggestions.append("Upgrade water, sewage and power infrastructure.")

    if traffic < 40 and pollution < 40:
        suggestions.append("Zone appears sustainable. Maintain balanced development.")

    return suggestions