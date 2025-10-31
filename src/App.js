import './App.css';
import { useState, useEffect, useMemo, useRef, Suspense, lazy } from 'react';
import Header from './components/Header';
import he from 'he';
import Loader from './components/Loader';
import { ErrorBoundary } from 'react-error-boundary';


function Fallback({ error, resetErrorBoundary }) {
  return (
    <div>
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

const Visualizer = lazy(() => import('./components/Visualizer'));
function App() {
  // states
  const [category, setCategory] = useState('any');
  const [categories, setCategories] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [byDifficulty, setByDifficulty] = useState(false);
  const [pieVisualization, setPieVisualization] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const hasFetched = useRef(false);

  // memoized data from chartData
  const distributedData = useMemo(() => {
    if (chartData.length === 0) return [];
    const map = byDifficulty === true ? {easy: 0, medium: 0, hard: 0} : {};
    chartData.forEach(item => {
      const key = byDifficulty ? (item.difficulty || "Unknown") : he.decode(item.category);
      if (!map[key]) {
        map[key] = 0;
      }
      map[key] += 1;
    });
    return Object.entries(map).map(([key, value]) => ({ name: key, value }));
  }, [chartData, byDifficulty]);

  const specificCategoryData = useMemo(() => {
    if (chartData.length === 0) return [];
    const specificMap = {};
    chartData.forEach(item => {
      if (item.category === categories.find(cat => cat.id.toString() === category)?.name) {
        const diff = item.difficulty || "Unknown";
        if (!specificMap[diff]) {
          specificMap[diff] = 0;
        }
        specificMap[diff] += 1;
      }
    });
    return Object.entries(specificMap).map(([key, value]) => ({ name: key, value }));
  }, [category, chartData, categories]);


  // fetching categories and questions from Open Trivia DB API
  useEffect(() => {
    if (hasFetched.current) {
      return;
    }
    hasFetched.current = true;

    const fetchData = async () => {
      setIsLoading(true);
      try {

        const resCategories = await fetch('https://opentdb.com/api_category.php');
        const data1 = await resCategories.json();

        const resToken = await fetch("https://opentdb.com/api_token.php?command=request");
        const tokenData = await resToken.json();
        const token = tokenData.token;

        const resQuestions = await fetch(`https://opentdb.com/api.php?amount=50&token=${token}`);
        const data2 = await resQuestions.json();

        setCategories(data1.trivia_categories);
        setChartData(data2.results);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChangeCategory = (e) => {
    setCategory(e.target.value);
  };

  const changePieVisualization = (e) => {
    setPieVisualization(e.target.checked);
  }

  const handleToggleDifficulty = (e) => {
    setByDifficulty(e.target.checked);
  };

  const activeData = category !== "any" ? specificCategoryData : distributedData;
  return (
    <div className="App">
      <Header
        categories={categories}
        handleChangeCategory={handleChangeCategory}
        handleToggleDifficulty={handleToggleDifficulty}
        changePieVisualization={changePieVisualization} />
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "20px"
      }}>
        <ErrorBoundary FallbackComponent={Fallback}>
          <Suspense fallback={<Loader />}>
            {isLoading ? (
              <Loader />
            ) : (
              <Visualizer
                activeData={activeData}
                pieVisualization={pieVisualization}
              />
            )}
          </Suspense>
        </ErrorBoundary>
      </div>

    </div>
  );
}

export default App;
