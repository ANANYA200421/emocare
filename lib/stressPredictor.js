export function predictStressLevel(heartrate, gsr, temperature) {
    if (heartrate > 100 || gsr > 0.8 || temperature > 37.5) {
      return 'High Stress 😣'
    } else if (heartrate > 85 || gsr > 0.6 || temperature > 37.0) {
      return 'Moderate Stress 😐'
    } else {
      return 'Calm 😊'
    }
  }
  