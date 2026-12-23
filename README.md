# Project's Foundation
This project was originally built by following the Youtube Tutorial below:
[YouTube Tutorial](https://www.youtube.com/watch?v=XCifkDC0yXA)

## My own Contributions
For learning purposes, I decided to expand the original project in order too put in practice what I have learned.
### Customizable Goals
<img width="976" height="154" alt="image" src="https://github.com/user-attachments/assets/55fe190f-bc38-440a-bc44-004405fec236" />
Originally, these values were hardcoded into the app. To make it more interactive, I created a settings tab so the users could personalize their goals.
Doing this I had to utilize the **`AsyncStorage`** functionality to save the data for the goals:

```jsx
import AsyncStorage from '@react-native-async-storage/async-storage';

const GOALS_KEY = 'goals'

export const getGoals = async () => {
    const data = await AsyncStorage.getItem(GOALS_KEY);
    return data ? JSON.parse(data) : [];
}

export const setGoals = async (goals) => {
    console.log(goals)
    await AsyncStorage.setItem(GOALS_KEY, JSON.stringify(goals))
}
```
