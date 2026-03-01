// Import CSS file for styling the App
import './App.css'

// Import Calendar component
import Calendar from './components/Calendar'

// This is our main root component
const App = () => {
  return (
    <div className="App">
      
      {/* Main Title of the project */}
      <h1>My Weekly Schedule</h1>

      {/* Subtitle explaining whose schedule this is */}
      <h2>A Week in the Life of WEB-DEV-102</h2>
      
      {/* Render the Calendar component */}
<Calendar />
    </div>
  )
}

// Export so other files can use this component
export default App