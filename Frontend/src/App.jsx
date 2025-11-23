import './App.css'
import { useAuth } from './components/context/AuthContext'
import YouTubeHomePage from './components/home/Home'
import Welcome from './components/welcome/Welcome'


function App() {
  const { user } = useAuth();

  // useEffect(() => {

  //   const loadData = async () => {
  //     const response = await fetch("http://localhost:4000/dd", {
  //       method: 'GET',
  //     });
  //     if (response.ok) {
  //       setData(await response.json())
  //     } else {
  //       console.log("error")
  //     }
  //   }
  //   loadData();
  // },[])

  if (!user) {
    return <Welcome />
  }

  return (
    <>
      <YouTubeHomePage />
    
    </>
  )
}

export default App
