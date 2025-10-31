import './App.css';
import { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function App() {

  const [category, setCategory] = useState('any');
  const [categories, setCategories] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [byDifficulty, setByDifficulty] = useState(false);

  const byCategory = useMemo(() => {
    if (!Array.isArray(chartData)) return [];
    const categoryMap = {}
    chartData?.forEach(item => {
      if(!categoryMap[item.category]) {
        categoryMap[item.category] = 0;
      }
      categoryMap[item.category] += 1;
    });
    console.log(categoryMap);
    return Object.entries(categoryMap).map(([key, value]) => ({name: key, value}));

  }, [chartData])


  const difficultyData = useMemo(() => {
    if (!Array.isArray(chartData)) return [];
    const difficultyMap = {}
    chartData?.forEach(item => {
      if(!difficultyMap[item.difficulty]) {
        difficultyMap[item.difficulty] = 0;
      }
      difficultyMap[item.difficulty] += 1;
    });
    console.log(difficultyMap);
    return Object.entries(difficultyMap).map(([key, value]) => ({name: key, value}));
  }, [chartData])


  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await fetch('https://opentdb.com/api_category.php');
        const data1 = await response.json();
        setCategories(data1.trivia_categories);
        //const categoryNames = data1.trivia_categories.map(cat => cat.name);
        const request = await fetch(`https://opentdb.com/api.php?amount=50&token=${process.env.REACT_APP_OPEN_TRIVIA_TOKEN}`);
        const data2 = await request.json();
        setChartData(data2.results)
        
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    
    fetchData()
  }, [])
  const handelChangeCategory = (e) => {
    setCategory(e.target.value);
  }
  
  const getQuestions = async () => {
    
  }

  const changeByDifficulty = (e) => {
    setByDifficulty(e.target.checked);
    console.log(byDifficulty);
  }

  const activeData = byDifficulty ? difficultyData : byCategory;

  return (
    <div className="App" onChange={handelChangeCategory}>
      <select name="categories" id="categories"> 
        <option value="any">Any Category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
      <input type="checkbox" onChange={changeByDifficulty}/> Group by difficulty
      <button onClick={getQuestions}>Get Questions</button>
      <p>Selected category: {category}</p>
    {  activeData.length > 0 ? (<BarChart
        width={1600}
        height={800}
        data={activeData}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#8884d8" />
    </BarChart>)  : (
        <p>Loading chart data...</p>
      )}
    </div>
  );
}

export default App;
