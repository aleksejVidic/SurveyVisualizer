# OpenTriviaVisualizer

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

Visualizeer designed to show distribution of 50 random question from Open Trivia DB API.

> **Project Mentors**: Maxim Vasilev, Artyom Prikhodko

## 📌 Features  
✅ User can see list of all categories of question from Open Trivia DB  
✅ Visualize distribution of all questions user get from API by category  
✅ Visualize distribution of questions by their difficulty  
✅ Filter the data to see a single category, data is distributed by difficulty  
✅ User can switch between pie and bar charts  

## 🎥 Video Guide  

Watch the step-by-step guide:  

[![Watch the tutorial](https://img.youtube.com/vi/KO6OcASHpjY/sddefault.jpg)](https://www.youtube.com/watch?v=KO6OcASHpjY)  

👉 **Click the image to watch on YouTube!**

## 🚀 Installation & Usage  

### 1️⃣ Install libraries 
Ensure that all libraries are successfully installed. To install all libraries call:

```
npm install
```

### 2️⃣ Create `.env` file 
In project folder you will create `.env` file for Open Trivia DB API token, and you will name variable like this:

```
REACT_APP_OPEN_TRIVIA_TOKEN
```

### 3️⃣ Getting an API token
To get the API token go to web browser or Postman and type paste this link: https://opentdb.com/api_token.php?command=request. After that as a response you will get an object which contains *token* attribute. You will copy value of token key and assign it to `REACT_APP_OPEN_TRIVIA_TOKEN` env variable.

### 4️⃣ Run the app
To run the server you will call:

```
npm start
```